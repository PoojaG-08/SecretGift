const mongoose = require('mongoose');

const wishlistSchema = new mongoose.Schema(
  {
    user: {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'User',
      required: true,
    },
    group: {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'Group',
      default: null,
    },
    title: {
      type: String,
      required: [true, 'Please provide an item name'],
      trim: true,
      minlength: [1, 'Item name cannot be empty'],
      maxlength: [120, 'Item name cannot exceed 120 characters'],
    },
    description: {
      type: String,
      trim: true,
      maxlength: [500, 'Description cannot exceed 500 characters'],
      default: '',
    },
    link: {
      type: String,
      trim: true,
      maxlength: [500, 'Product link cannot exceed 500 characters'],
      default: '',
      validate: {
        validator: (value) => {
          if (!value) return true;
          try {
            const parsed = new URL(value);
            return parsed.protocol === 'http:' || parsed.protocol === 'https:';
          } catch {
            return false;
          }
        },
        message: 'Product link must be a valid http:// or https:// URL',
      },
    },
    priority: {
      type: String,
      enum: ['low', 'medium', 'high'],
      default: 'medium',
    },
  },
  {
    timestamps: true,
  }
);

wishlistSchema.index({ user: 1, group: 1 });

module.exports = mongoose.model('Wishlist', wishlistSchema);
