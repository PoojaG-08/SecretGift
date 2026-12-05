const express = require('express');
const {
  startGiftExchange,
  getMyAssignment,
  getFinalReveal,
} = require('../controllers/assignmentController');
const { protect } = require('../middleware/authMiddleware');

const router = express.Router();

router.use(protect);

router.post('/:groupId/assign', startGiftExchange);
router.get('/:groupId/me', getMyAssignment);
router.get('/:groupId/reveal', getFinalReveal);

module.exports = router;
