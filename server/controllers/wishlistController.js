const Wishlist = require('../models/Wishlist');
const Group = require('../models/Group');
const Assignment = require('../models/Assignment');

// @desc    Get logged-in user's own wishlist items
// @route   GET /api/wishlists/mine
// @access  Private
const getMyWishlist = async (req, res, next) => {
  try {
    const items = await Wishlist.find({ user: req.user._id })
      .populate('group', 'name budget')
      .sort({ createdAt: -1 });

    res.json({ items });
  } catch (error) {
    next(error);
  }
};

// @desc    Add a new item to logged-in user's wishlist
// @route   POST /api/wishlists
// @access  Private
const createWishlistItem = async (req, res, next) => {
  try {
    const { title, description, link, priority, group } = req.body;

    if (!title || !title.trim()) {
      return res.status(400).json({ message: 'Please provide an item name' });
    }

    let groupId = null;
    if (group) {
      const targetGroup = await Group.findById(group);
      if (!targetGroup) {
        return res.status(404).json({ message: 'Selected group not found' });
      }
      const isMember = targetGroup.members.some(
        (m) => m.toString() === req.user._id.toString()
      );
      if (!isMember) {
        return res.status(403).json({ message: 'You are not a member of the selected group' });
      }
      groupId = targetGroup._id;
    }

    const item = await Wishlist.create({
      user: req.user._id,
      group: groupId,
      title: title.trim(),
      description: description ? description.trim() : '',
      link: link ? link.trim() : '',
      priority: priority || 'medium',
    });

    const populated = await Wishlist.findById(item._id).populate('group', 'name budget');
    res.status(201).json({ item: populated });
  } catch (error) {
    next(error);
  }
};

// @desc    Update logged-in user's wishlist item
// @route   PUT /api/wishlists/:id
// @access  Private
const updateWishlistItem = async (req, res, next) => {
  try {
    const item = await Wishlist.findById(req.params.id);
    if (!item) {
      return res.status(404).json({ message: 'Wishlist item not found' });
    }

    if (item.user.toString() !== req.user._id.toString()) {
      return res.status(403).json({ message: 'You can only edit your own wishlist items' });
    }

    const { title, description, link, priority, group } = req.body;

    if (title !== undefined) {
      if (!title.trim()) {
        return res.status(400).json({ message: 'Item name cannot be empty' });
      }
      item.title = title.trim();
    }

    if (description !== undefined) {
      item.description = description.trim();
    }

    if (link !== undefined) {
      item.link = link.trim();
    }

    if (priority !== undefined) {
      item.priority = priority;
    }

    if (group !== undefined) {
      if (!group) {
        item.group = null;
      } else {
        const targetGroup = await Group.findById(group);
        if (!targetGroup) {
          return res.status(404).json({ message: 'Selected group not found' });
        }
        const isMember = targetGroup.members.some(
          (m) => m.toString() === req.user._id.toString()
        );
        if (!isMember) {
          return res.status(403).json({ message: 'You are not a member of the selected group' });
        }
        item.group = targetGroup._id;
      }
    }

    await item.save();
    const populated = await Wishlist.findById(item._id).populate('group', 'name budget');
    res.json({ item: populated });
  } catch (error) {
    next(error);
  }
};

// @desc    Delete logged-in user's wishlist item
// @route   DELETE /api/wishlists/:id
// @access  Private
const deleteWishlistItem = async (req, res, next) => {
  try {
    const item = await Wishlist.findById(req.params.id);
    if (!item) {
      return res.status(404).json({ message: 'Wishlist item not found' });
    }

    if (item.user.toString() !== req.user._id.toString()) {
      return res.status(403).json({ message: 'You can only delete your own wishlist items' });
    }

    await item.deleteOne();
    res.json({ message: 'Wishlist item deleted' });
  } catch (error) {
    next(error);
  }
};

// @desc    Get assigned recipient's wishlist (ONLY accessible by their assigned gift giver)
// @route   GET /api/wishlists/recipient/:groupId
// @access  Private
const getRecipientWishlist = async (req, res, next) => {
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
      return res.status(400).json({ message: 'Gift exchange has not started yet' });
    }

    const assignment = await Assignment.findOne({
      group: group._id,
      giver: req.user._id,
    });

    if (!assignment) {
      return res.status(403).json({
        message: 'Only the assigned gift giver can view their recipient wishlist',
      });
    }

    const items = await Wishlist.find({
      user: assignment.recipient,
      $or: [{ group: group._id }, { group: null }],
    }).sort({ createdAt: -1 });

    res.json({ items });
  } catch (error) {
    next(error);
  }
};

module.exports = {
  getMyWishlist,
  createWishlistItem,
  updateWishlistItem,
  deleteWishlistItem,
  getRecipientWishlist,
};
