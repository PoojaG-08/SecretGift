const Group = require('../models/Group');
const Assignment = require('../models/Assignment');
const { generateSecretSantaAssignments } = require('../utils/secretSanta');

// @desc    Generate Secret Santa assignments for a group (creator only, once)
// @route   POST /api/assignments/:groupId/assign
// @access  Private
const startGiftExchange = async (req, res, next) => {
  try {
    const { groupId } = req.params;
    const group = await Group.findById(groupId);

    if (!group) {
      return res.status(404).json({ message: 'Group not found' });
    }

    if (group.creator.toString() !== req.user._id.toString()) {
      return res.status(403).json({ message: 'Only the group creator can start the gift exchange' });
    }

    if (group.status === 'assigned') {
      return res.status(400).json({ message: 'Secret Santa assignments have already been generated' });
    }

    const existingCount = await Assignment.countDocuments({ group: group._id });
    if (existingCount > 0) {
      return res.status(400).json({ message: 'Secret Santa assignments have already been generated' });
    }

    if (group.members.length < 3) {
      return res.status(400).json({
        message: 'At least 3 members are required to start the gift exchange',
      });
    }

    const lockedGroup = await Group.findOneAndUpdate(
      { _id: group._id, status: 'open' },
      { status: 'assigned', assignedAt: new Date() },
      { new: true }
    );

    if (!lockedGroup) {
      return res.status(400).json({ message: 'Secret Santa assignments have already been generated' });
    }

    try {
      const pairs = generateSecretSantaAssignments(lockedGroup.members);
      const docs = pairs.map((pair) => ({
        group: lockedGroup._id,
        giver: pair.giver,
        recipient: pair.recipient,
      }));

      await Assignment.insertMany(docs, { ordered: true });
    } catch (assignErr) {
      await Group.findByIdAndUpdate(lockedGroup._id, {
        status: 'open',
        assignedAt: null,
      });
      throw assignErr;
    }

    res.status(201).json({
      message: 'Ho Ho Ho! Secret Santa assignments have been generated!',
      status: 'assigned',
      assignedAt: lockedGroup.assignedAt,
    });
  } catch (error) {
    next(error);
  }
};

// @desc    Get ONLY the logged-in user's assigned recipient for a group
// @route   GET /api/assignments/:groupId/me
// @access  Private
const getMyAssignment = async (req, res, next) => {
  try {
    const { groupId } = req.params;
    const group = await Group.findById(groupId);

    if (!group) {
      return res.status(404).json({ message: 'Group not found' });
    }

    const isMember = group.members.some((m) => m.toString() === req.user._id.toString());
    if (!isMember) {
      return res.status(403).json({ message: 'Access denied. You are not a member of this group.' });
    }

    if (group.status !== 'assigned') {
      return res.status(400).json({ message: 'The gift exchange has not started yet' });
    }

    const assignment = await Assignment.findOne({
      group: group._id,
      giver: req.user._id,
    }).populate('recipient', 'name avatarCharacter');

    if (!assignment) {
      return res.status(404).json({ message: 'No assignment found for you in this group' });
    }

    res.json({
      group: {
        _id: group._id,
        name: group.name,
        description: group.description,
        budget: group.budget,
        revealDate: group.revealDate,
        status: group.status,
        assignedAt: group.assignedAt,
        isRevealed: new Date() >= new Date(group.revealDate),
      },
      assignment: {
        _id: assignment._id,
        recipient: assignment.recipient,
      },
    });
  } catch (error) {
    next(error);
  }
};

// @desc    Get all assignments in a group ONLY AFTER revealDate
// @route   GET /api/assignments/:groupId/reveal
// @access  Private
const getFinalReveal = async (req, res, next) => {
  try {
    const { groupId } = req.params;
    const group = await Group.findById(groupId);

    if (!group) {
      return res.status(404).json({ message: 'Group not found' });
    }

    const isMember = group.members.some((m) => m.toString() === req.user._id.toString());
    if (!isMember) {
      return res.status(403).json({ message: 'Access denied. You are not a member of this group.' });
    }

    if (group.status !== 'assigned') {
      return res.status(400).json({ message: 'The gift exchange has not started yet' });
    }

    const now = new Date();
    const revealDate = new Date(group.revealDate);

    if (now < revealDate) {
      return res.status(403).json({
        message: 'Final reveal is locked until the scheduled reveal date.',
        locked: true,
        revealDate: group.revealDate,
      });
    }

    const assignments = await Assignment.find({ group: group._id })
      .populate('giver', 'name avatarCharacter')
      .populate('recipient', 'name avatarCharacter')
      .sort({ createdAt: 1 });

    res.json({
      revealed: true,
      revealDate: group.revealDate,
      group: {
        _id: group._id,
        name: group.name,
        budget: group.budget,
        revealDate: group.revealDate,
      },
      assignments: assignments.map((a) => ({
        _id: a._id,
        giver: a.giver,
        recipient: a.recipient,
      })),
    });
  } catch (error) {
    next(error);
  }
};

module.exports = {
  startGiftExchange,
  getMyAssignment,
  getFinalReveal,
};
