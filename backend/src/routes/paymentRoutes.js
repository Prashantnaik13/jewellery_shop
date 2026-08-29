const router = require('express').Router();
const payments = require('../controllers/paymentController');
const { protect, authorize } = require('../middleware/auth');

router.post('/mock-pay', protect, authorize('customer'), payments.mockPay);
router.get('/mine', protect, authorize('customer'), payments.myPayments);
router.get('/', protect, authorize('admin'), payments.listPayments);
router.put('/:id/refund', protect, authorize('admin'), payments.refundPayment);

module.exports = router;
