const router = require('express').Router();
const wishlist = require('../controllers/wishlistController');
const { protect, authorize } = require('../middleware/auth');

router.use(protect, authorize('customer'));
router.get('/', wishlist.getWishlist);
router.post('/toggle', wishlist.toggleWishlist);
router.delete('/:id', wishlist.removeWishlistItem);

module.exports = router;
