const mongoose = require('mongoose');

const assignmentSchema = new mongoose.Schema(
  {
    group: {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'Group',
      required: true,
    },
    giver: {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'User',
      required: true,
    },
    recipient: {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'User',
      required: true,
    },
  },
  {
    timestamps: true,
  }
);

assignmentSchema.index({ group: 1, giver: 1 }, { unique: true });
assignmentSchema.index({ group: 1, recipient: 1 }, { unique: true });

assignmentSchema.pre('validate', function preventSelfGift(next) {
  if (this.giver && this.recipient && this.giver.toString() === this.recipient.toString()) {
    return next(new Error('A member cannot be assigned to themselves'));
  }
  next();
});

module.exports = mongoose.model('Assignment', assignmentSchema);
