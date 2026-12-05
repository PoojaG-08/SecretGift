const Group = require('../models/Group');
const Assignment = require('../models/Assignment');
const generateUniqueInviteCode = require('../utils/inviteCode');

const formatGroupResponse = (group, userId) => {
  const obj = group.toObject ? group.toObject() : { ...group };
  const creatorId = obj.creator?._id ? obj.creator._id.toString() : obj.creator?.toString();
  return {
    ...obj,
    isCreator: creatorId === userId.toString(),
    isRevealed: new Date() >= new Date(obj.revealDate),
    memberCount: Array.isArray(obj.members) ? obj.members.length : 0,
  };
};

// @desc    Create a new Secret Santa group
// @route   POST /api/groups
// @access  Private
const createGroup = async (req, res, next) => {
  try {
    const { name, description, budget, revealDate } = req.body;

    if (!name || budget === undefined || !revealDate) {
      return res.status(400).json({ message: 'Group name, gift budget, and reveal date are required' });
    }

    const numericBudget = Number(budget);
    if (Number.isNaN(numericBudget) || numericBudget < 1) {
      return res.status(400).json({ message: 'Gift budget must be a positive number' });
    }

    const parsedRevealDate = new Date(revealDate);
    if (Number.isNaN(parsedRevealDate.getTime())) {
      return res.status(400).json({ message: 'Please provide a valid reveal date' });
    }

    if (parsedRevealDate <= new Date()) {
      return res.status(400).json({ message: 'Reveal date must be in the future' });
    }

    const inviteCode = await generateUniqueInviteCode();

    const group = await Group.create({
      name: name.trim(),
      description: description ? description.trim() : '',
      budget: numericBudget,
      revealDate: parsedRevealDate,
      inviteCode,
      creator: req.user._id,
      members: [req.user._id],
    });

    const populated = await Group.findById(group._id)
      .populate('creator', 'name email avatarCharacter')
      .populate('members', 'name email avatarCharacter');

    res.status(201).json({ group: formatGroupResponse(populated, req.user._id) });
  } catch (error) {
    next(error);
  }
};

// @desc    Get all groups the current user belongs to
// @route   GET /api/groups
// @access  Private
const getMyGroups = async (req, res, next) => {
  try {
    const groups = await Group.find({ members: req.user._id })
      .populate('creator', 'name email avatarCharacter')
      .populate('members', 'name email avatarCharacter')
      .sort({ revealDate: 1 });

    const formatted = groups.map((g) => formatGroupResponse(g, req.user._id));
    res.json({ groups: formatted });
  } catch (error) {
    next(error);
  }
};

// @desc    Join a group via invitation code
// @route   POST /api/groups/join
// @access  Private
const joinGroup = async (req, res, next) => {
  try {
    const { inviteCode } = req.body;

    if (!inviteCode || !inviteCode.trim()) {
      return res.status(400).json({ message: 'Please enter an invitation code' });
    }

    const code = inviteCode.trim().toUpperCase();
    const group = await Group.findOne({ inviteCode: code });

    if (!group) {
      return res.status(404).json({ message: 'Invalid invitation code. No group found.' });
    }

    const alreadyMember = group.members.some(
      (memberId) => memberId.toString() === req.user._id.toString()
    );
    if (alreadyMember) {
      return res.status(400).json({ message: 'You are already a member of this group' });
    }

    if (group.status === 'assigned') {
      return res.status(400).json({
        message: 'This gift exchange has already started and is closed to new members',
      });
    }

    const updated = await Group.findByIdAndUpdate(
      group._id,
      { $addToSet: { members: req.user._id } },
      { new: true }
    )
      .populate('creator', 'name email avatarCharacter')
      .populate('members', 'name email avatarCharacter');

    res.json({
      message: `Welcome to ${updated.name}!`,
      group: formatGroupResponse(updated, req.user._id),
    });
  } catch (error) {
    next(error);
  }
};

// @desc    Get single group details (members only)
// @route   GET /api/groups/:id
// @access  Private
const getGroupById = async (req, res, next) => {
  try {
    const group = await Group.findById(req.params.id)
      .populate('creator', 'name email avatarCharacter')
      .populate('members', 'name email avatarCharacter');

    if (!group) {
      return res.status(404).json({ message: 'Group not found' });
    }

    const isMember = group.members.some(
      (m) => m._id.toString() === req.user._id.toString()
    );
    if (!isMember) {
      return res.status(403).json({ message: 'Access denied. You are not a member of this group.' });
    }

    let hasMyAssignment = false;
    if (group.status === 'assigned') {
      const myAssignment = await Assignment.exists({
        group: group._id,
        giver: req.user._id,
      });
      hasMyAssignment = Boolean(myAssignment);
    }

    res.json({
      group: {
        ...formatGroupResponse(group, req.user._id),
        hasMyAssignment,
      },
    });
  } catch (error) {
    next(error);
  }
};

// @desc    Update group details (creator only)
// @route   PUT /api/groups/:id
// @access  Private
const updateGroup = async (req, res, next) => {
  try {
    const group = await Group.findById(req.params.id);
    if (!group) {
      return res.status(404).json({ message: 'Group not found' });
    }

    if (group.creator.toString() !== req.user._id.toString()) {
      return res.status(403).json({ message: 'Only the group creator can update group settings' });
    }

    const { name, description, budget, revealDate } = req.body;

    if (name !== undefined) {
      if (!name.trim() || name.trim().length < 2) {
        return res.status(400).json({ message: 'Group name must be at least 2 characters' });
      }
      group.name = name.trim();
    }

    if (description !== undefined) {
      group.description = description.trim();
    }

    if (budget !== undefined || revealDate !== undefined) {
      if (group.status === 'assigned') {
        return res.status(400).json({
          message: 'Budget and reveal date cannot be changed after assignments are generated',
        });
      }

      if (budget !== undefined) {
        const numericBudget = Number(budget);
        if (Number.isNaN(numericBudget) || numericBudget < 1) {
          return res.status(400).json({ message: 'Gift budget must be a positive number' });
        }
        group.budget = numericBudget;
      }

      if (revealDate !== undefined) {
        const parsedRevealDate = new Date(revealDate);
        if (Number.isNaN(parsedRevealDate.getTime()) || parsedRevealDate <= new Date()) {
          return res.status(400).json({ message: 'Reveal date must be a valid future date' });
        }
        group.revealDate = parsedRevealDate;
      }
    }

    await group.save();

    const populated = await Group.findById(group._id)
      .populate('creator', 'name email avatarCharacter')
      .populate('members', 'name email avatarCharacter');

    res.json({ group: formatGroupResponse(populated, req.user._id) });
  } catch (error) {
    next(error);
  }
};

// @desc    Delete a group (creator only)
// @route   DELETE /api/groups/:id
// @access  Private
const deleteGroup = async (req, res, next) => {
  try {
    const group = await Group.findById(req.params.id);
    if (!group) {
      return res.status(404).json({ message: 'Group not found' });
    }

    if (group.creator.toString() !== req.user._id.toString()) {
      return res.status(403).json({ message: 'Only the group creator can delete this group' });
    }

    await Assignment.deleteMany({ group: group._id });
    await group.deleteOne();

    res.json({ message: 'Group deleted successfully' });
  } catch (error) {
    next(error);
  }
};

// @desc    Leave a group before assignments are generated
// @route   POST /api/groups/:id/leave
// @access  Private
const leaveGroup = async (req, res, next) => {
  try {
    const group = await Group.findById(req.params.id);
    if (!group) {
      return res.status(404).json({ message: 'Group not found' });
    }

    if (group.creator.toString() === req.user._id.toString()) {
      return res.status(400).json({
        message: 'Group creators cannot leave their own group. You can delete the group instead.',
      });
    }

    if (group.status === 'assigned') {
      return res.status(400).json({
        message: 'Cannot leave after Secret Santa assignments have been generated',
      });
    }

    const isMember = group.members.some((m) => m.toString() === req.user._id.toString());
    if (!isMember) {
      return res.status(400).json({ message: 'You are not a member of this group' });
    }

    group.members = group.members.filter((m) => m.toString() !== req.user._id.toString());
    await group.save();

    res.json({ message: 'You have left the group' });
  } catch (error) {
    next(error);
  }
};

module.exports = {
  createGroup,
  getMyGroups,
  joinGroup,
  getGroupById,
  updateGroup,
  deleteGroup,
  leaveGroup,
};
