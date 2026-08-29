const router = require('express').Router();
const orders = require('../controllers/orderController');
const { protect, authorize } = require('../middleware/auth');

router.post('/checkout', protect, authorize('customer'), orders.createOrderFromCart);
router.get('/mine', protect, authorize('customer'), orders.myOrders);
router.put('/mine/:id/cancel', protect, authorize('customer'), orders.cancelMyOrder);
router.get('/', protect, authorize('admin', 'staff'), orders.listOrders);
router.get('/:id', protect, authorize('admin', 'staff', 'customer'), orders.getOrder);
router.put('/:id', protect, authorize('admin', 'staff'), orders.updateOrder);

module.exports = router;
