const express = require('express');
const {
  createGroup,
  getMyGroups,
  joinGroup,
  getGroupById,
  updateGroup,
  deleteGroup,
  leaveGroup,
} = require('../controllers/groupController');
const { startGiftExchange } = require('../controllers/assignmentController');
const { protect } = require('../middleware/authMiddleware');

const router = express.Router();

router.use(protect);

router.route('/').get(getMyGroups).post(createGroup);
router.post('/join', joinGroup);
router.route('/:id').get(getGroupById).put(updateGroup).delete(deleteGroup);
router.post('/:id/leave', leaveGroup);
router.post('/:groupId/assign', startGiftExchange);

module.exports = router;
