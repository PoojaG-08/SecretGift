const express = require('express');
const {
  getMyWishlist,
  createWishlistItem,
  updateWishlistItem,
  deleteWishlistItem,
  getRecipientWishlist,
} = require('../controllers/wishlistController');
const { protect } = require('../middleware/authMiddleware');

const router = express.Router();

router.use(protect);

router.get('/mine', getMyWishlist);
router.get('/recipient/:groupId', getRecipientWishlist);
router.post('/', createWishlistItem);
router.route('/:id').put(updateWishlistItem).delete(deleteWishlistItem);

module.exports = router;
