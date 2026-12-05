const crypto = require('crypto');

/**
 * Generates a random Secret Santa derangement for an array of member IDs.
 * Guarantees:
 *  - Every member gives exactly one gift
 *  - Every member receives exactly one gift
 *  - Nobody is assigned to themselves
 *  - Requires at least 3 unique members
 */
function generateSecretSantaAssignments(memberIds) {
  const uniqueIds = [...new Set(memberIds.map((id) => id.toString()))];

  if (uniqueIds.length < 3) {
    throw new Error('At least 3 unique members are required for Secret Santa');
  }

  const n = uniqueIds.length;
  const givers = [...uniqueIds];
  let recipients = [...uniqueIds];

  const shuffle = (arr) => {
    const copy = [...arr];
    for (let i = copy.length - 1; i > 0; i -= 1) {
      const j = crypto.randomInt(0, i + 1);
      [copy[i], copy[j]] = [copy[j], copy[i]];
    }
    return copy;
  };

  let attempts = 0;
  const maxAttempts = 100;
  let valid = false;

  while (attempts < maxAttempts) {
    recipients = shuffle(givers);
    valid = givers.every((giverId, idx) => giverId !== recipients[idx]);
    if (valid) break;
    attempts += 1;
  }

  // Fallback to a randomly shuffled single cycle (guaranteed derangement for n >= 3)
  if (!valid) {
    const cycle = shuffle(givers);
    return cycle.map((giverId, idx) => ({
      giver: giverId,
      recipient: cycle[(idx + 1) % n],
    }));
  }

  return givers.map((giverId, idx) => ({
    giver: giverId,
    recipient: recipients[idx],
  }));
}

module.exports = { generateSecretSantaAssignments };
