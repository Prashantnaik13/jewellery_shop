const router = require('express').Router();
const cart = require('../controllers/cartController');
const { protect, authorize } = require('../middleware/auth');

router.use(protect, authorize('customer'));
router.get('/', cart.getCart);
router.post('/', cart.addToCart);
router.put('/:id', cart.updateCartItem);
router.delete('/:id', cart.removeCartItem);
router.delete('/', cart.clearCart);

module.exports = router;
