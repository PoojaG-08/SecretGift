const crypto = require('crypto');
const Group = require('../models/Group');

const ALPHABET = 'ABCDEFGHJKLMNPQRSTUVWXYZ23456789';

async function generateUniqueInviteCode(length = 8) {
  for (let attempt = 0; attempt < 15; attempt += 1) {
    let code = '';
    for (let i = 0; i < length; i += 1) {
      code += ALPHABET[crypto.randomInt(0, ALPHABET.length)];
    }
    const exists = await Group.exists({ inviteCode: code });
    if (!exists) {
      return code;
    }
  }
  throw new Error('Could not generate a unique invite code. Please try again.');
}

module.exports = generateUniqueInviteCode;
