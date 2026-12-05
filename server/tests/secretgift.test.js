const test = require('node:test');
const assert = require('node:assert/strict');
const http = require('node:http');
const mongoose = require('mongoose');
const { app } = require('../server');
const User = require('../models/User');
const Group = require('../models/Group');
const Assignment = require('../models/Assignment');
const Wishlist = require('../models/Wishlist');
const { generateSecretSantaAssignments } = require('../utils/secretSanta');

const TEST_MONGO_URI = process.env.TEST_MONGO_URI || 'mongodb://127.0.0.1:27017/secretgift_test';

let server;
let baseUrl;

async function apiRequest(path, { method = 'GET', token, body } = {}) {
  const res = await fetch(`${baseUrl}${path}`, {
    method,
    headers: {
      'Content-Type': 'application/json',
      ...(token ? { Authorization: `Bearer ${token}` } : {}),
    },
    ...(body !== undefined ? { body: JSON.stringify(body) } : {}),
  });
  const data = await res.json();
  return { status: res.status, data };
}

test('Secret Santa derangement algorithm invariants', () => {
  assert.throws(() => generateSecretSantaAssignments(['a', 'b']), /At least 3/);

  for (const n of [3, 4, 5, 10]) {
    const ids = Array.from({ length: n }, (_, i) => `user-${i}`);
    for (let run = 0; run < 200; run += 1) {
      const pairs = generateSecretSantaAssignments(ids);
      assert.equal(pairs.length, n);
      const givers = new Set();
      const recipients = new Set();
      for (const pair of pairs) {
        assert.notEqual(pair.giver, pair.recipient, 'Nobody should draw themselves');
        givers.add(pair.giver);
        recipients.add(pair.recipient);
      }
      assert.equal(givers.size, n, 'Each member must give once');
      assert.equal(recipients.size, n, 'Each member must receive once');
    }
  }
});

test('Full-stack API & MongoDB integration flow', async (t) => {
  await mongoose.connect(TEST_MONGO_URI);
  await Promise.all([
    User.deleteMany({}),
    Group.deleteMany({}),
    Assignment.deleteMany({}),
    Wishlist.deleteMany({}),
  ]);

  server = http.createServer(app);
  await new Promise((resolve) => server.listen(0, '127.0.0.1', resolve));
  const { port } = server.address();
  baseUrl = `http://127.0.0.1:${port}/api`;

  t.after(async () => {
    await new Promise((resolve) => server.close(resolve));
    await mongoose.connection.dropDatabase();
    await mongoose.disconnect();
  });

  // 1. Health check & unauthenticated protection
  const health = await apiRequest('/health');
  assert.equal(health.status, 200);
  assert.equal(health.data.status, 'ok');

  const unauthGroups = await apiRequest('/groups');
  assert.equal(unauthGroups.status, 401);

  // 2. Register 3 users + verify bcrypt hashing & duplicate rejection
  const u1 = await apiRequest('/auth/register', {
    method: 'POST',
    body: { name: 'Alice Claus', email: 'alice@example.com', password: 'password123', avatarCharacter: 'santa' },
  });
  assert.equal(u1.status, 201);
  assert.ok(u1.data.token);

  const dup = await apiRequest('/auth/register', {
    method: 'POST',
    body: { name: 'Alice Dup', email: 'alice@example.com', password: 'password123' },
  });
  assert.equal(dup.status, 400);

  const dbAlice = await User.findOne({ email: 'alice@example.com' }).select('+password');
  assert.notEqual(dbAlice.password, 'password123');

  const u2 = await apiRequest('/auth/register', {
    method: 'POST',
    body: { name: 'Bob Reindeer', email: 'bob@example.com', password: 'password123', avatarCharacter: 'reindeer' },
  });
  const u3 = await apiRequest('/auth/register', {
    method: 'POST',
    body: { name: 'Carol Elf', email: 'carol@example.com', password: 'password123', avatarCharacter: 'elf' },
  });
  const u4Outsider = await apiRequest('/auth/register', {
    method: 'POST',
    body: { name: 'Eve Outsider', email: 'eve@example.com', password: 'password123', avatarCharacter: 'penguin' },
  });

  const t1 = u1.data.token;
  const t2 = u2.data.token;
  const t3 = u3.data.token;
  const t4 = u4Outsider.data.token;

  // 3. Create Group (revealDate 1 hour in future)
  const futureReveal = new Date(Date.now() + 3600 * 1000).toISOString();
  const createRes = await apiRequest('/groups', {
    method: 'POST',
    token: t1,
    body: {
      name: 'North Pole Squad',
      description: 'Annual holiday exchange',
      budget: 30,
      revealDate: futureReveal,
    },
  });
  assert.equal(createRes.status, 201);
  const group = createRes.data.group;
  assert.ok(group.inviteCode);
  assert.equal(group.memberCount, 1);

  // 4. Join Group & duplicate prevention
  const join2 = await apiRequest('/groups/join', {
    method: 'POST',
    token: t2,
    body: { inviteCode: group.inviteCode },
  });
  assert.equal(join2.status, 200);

  const dupJoin2 = await apiRequest('/groups/join', {
    method: 'POST',
    token: t2,
    body: { inviteCode: group.inviteCode },
  });
  assert.equal(dupJoin2.status, 400);

  // Cannot start with < 3 members
  const failStart = await apiRequest(`/assignments/${group._id}/assign`, {
    method: 'POST',
    token: t1,
  });
  assert.equal(failStart.status, 400);

  // 3rd member joins
  const join3 = await apiRequest('/groups/join', {
    method: 'POST',
    token: t3,
    body: { inviteCode: group.inviteCode },
  });
  assert.equal(join3.status, 200);
  assert.equal(join3.data.group.memberCount, 3);

  // Non-creator cannot start exchange
  const nonCreatorStart = await apiRequest(`/assignments/${group._id}/assign`, {
    method: 'POST',
    token: t2,
  });
  assert.equal(nonCreatorStart.status, 403);

  // 5. Wishlists CRUD
  const w1 = await apiRequest('/wishlists', {
    method: 'POST',
    token: t1,
    body: { title: 'Red Scarf', description: 'Warm wool', link: 'https://example.com/scarf', priority: 'high' },
  });
  assert.equal(w1.status, 201);

  const w2 = await apiRequest('/wishlists', {
    method: 'POST',
    token: t2,
    body: { title: 'Hot Cocoa Mug', description: 'Snowman design', group: group._id },
  });
  assert.equal(w2.status, 201);

  const w3 = await apiRequest('/wishlists', {
    method: 'POST',
    token: t3,
    body: { title: 'Board Game', description: 'Co-op strategy' },
  });
  assert.equal(w3.status, 201);

  // Update & delete own wishlist item
  const w3Edit = await apiRequest(`/wishlists/${w3.data.item._id}`, {
    method: 'PUT',
    token: t3,
    body: { title: 'Holiday Board Game' },
  });
  assert.equal(w3Edit.status, 200);
  assert.equal(w3Edit.data.item.title, 'Holiday Board Game');

  // Other user cannot edit t3's item
  const w3Hijack = await apiRequest(`/wishlists/${w3.data.item._id}`, {
    method: 'PUT',
    token: t2,
    body: { title: 'Hacked' },
  });
  assert.equal(w3Hijack.status, 403);

  // 6. Start Gift Exchange (once)
  const startRes = await apiRequest(`/assignments/${group._id}/assign`, {
    method: 'POST',
    token: t1,
  });
  assert.equal(startRes.status, 201);
  assert.equal(startRes.data.assignments, undefined, 'Never leak all assignments on start');

  // Cannot start twice
  const secondStart = await apiRequest(`/assignments/${group._id}/assign`, {
    method: 'POST',
    token: t1,
  });
  assert.equal(secondStart.status, 400);

  // Outsider cannot join after start
  const lateJoin = await apiRequest('/groups/join', {
    method: 'POST',
    token: t4,
    body: { inviteCode: group.inviteCode },
  });
  assert.equal(lateJoin.status, 400);

  // 7. Each member fetches ONLY their own match & recipient wishlist
  const matches = [];
  for (const [label, tok, userObj] of [
    ['Alice', t1, u1.data.user],
    ['Bob', t2, u2.data.user],
    ['Carol', t3, u3.data.user],
  ]) {
    const myMatch = await apiRequest(`/assignments/${group._id}/me`, { token: tok });
    assert.equal(myMatch.status, 200);
    assert.notEqual(myMatch.data.assignment.recipient._id, userObj._id, `${label} must not draw self`);
    matches.push({ giverId: userObj._id, recipientId: myMatch.data.assignment.recipient._id });

    const recWish = await apiRequest(`/wishlists/recipient/${group._id}`, { token: tok });
    assert.equal(recWish.status, 200);
    assert.equal(recWish.data.items.length, 1);
  }
  assert.equal(new Set(matches.map((m) => m.recipientId)).size, 3);

  // Outsider blocked from assignment & wishlist
  const outsiderMatch = await apiRequest(`/assignments/${group._id}/me`, { token: t4 });
  assert.equal(outsiderMatch.status, 403);
  const outsiderWish = await apiRequest(`/wishlists/recipient/${group._id}`, { token: t4 });
  assert.equal(outsiderWish.status, 403);

  // 8. Final reveal LOCKED before revealDate
  const lockedReveal = await apiRequest(`/assignments/${group._id}/reveal`, { token: t1 });
  assert.equal(lockedReveal.status, 403);
  assert.equal(lockedReveal.data.locked, true);
  assert.equal(lockedReveal.data.assignments, undefined);

  // 9. Advance revealDate to the past in DB to verify backend unlock
  await Group.findByIdAndUpdate(group._id, { revealDate: new Date(Date.now() - 5000) });

  const unlockedReveal = await apiRequest(`/assignments/${group._id}/reveal`, { token: t2 });
  assert.equal(unlockedReveal.status, 200);
  assert.equal(unlockedReveal.data.revealed, true);
  assert.equal(unlockedReveal.data.assignments.length, 3);
});
