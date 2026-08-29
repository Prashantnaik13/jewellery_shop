const asyncHandler = require('../utils/asyncHandler');
const { Payment, Order, User } = require('../models');

exports.listPayments = asyncHandler(async (req, res) => {
  const where = {};
  if (req.query.status) where.status = req.query.status;
  const payments = await Payment.findAll({
    where,
    include: [
      { model: Order, as: 'order' },
      { model: User, as: 'customer', attributes: ['id', 'name', 'email', 'phone'] }
    ],
    order: [['createdAt', 'DESC']]
  });
  res.json({ success: true, payments });
});

exports.myPayments = asyncHandler(async (req, res) => {
  const payments = await Payment.findAll({ where: { userId: req.user.id }, include: [{ model: Order, as: 'order' }], order: [['createdAt', 'DESC']] });
  res.json({ success: true, payments });
});

exports.mockPay = asyncHandler(async (req, res) => {
  const { orderId, fail = false } = req.body;
  const order = await Order.findOne({ where: { id: orderId, userId: req.user.id } });
  if (!order) {
    res.status(404);
    throw new Error('Order not found');
  }
  const payment = await Payment.findOne({ where: { orderId: order.id, userId: req.user.id }, order: [['createdAt', 'DESC']] });
  if (!payment) {
    res.status(404);
    throw new Error('Payment record not found');
  }

  if (fail) {
    payment.status = 'failed';
    payment.transactionId = `FAIL-${Date.now()}`;
    order.paymentStatus = 'failed';
  } else {
    payment.status = 'success';
    payment.transactionId = `MOCK-${Date.now()}`;
    payment.providerPaymentId = `pay_${Date.now()}`;
    order.paymentStatus = 'paid';
    if (order.status === 'pending') order.status = 'confirmed';
  }

  await payment.save();
  await order.save();
  res.json({ success: true, payment, order, message: fail ? 'Payment failed in mock mode' : 'Payment successful in mock mode' });
});

exports.refundPayment = asyncHandler(async (req, res) => {
  const payment = await Payment.findByPk(req.params.id, { include: [{ model: Order, as: 'order' }] });
  if (!payment) {
    res.status(404);
    throw new Error('Payment not found');
  }
  payment.status = 'refunded';
  if (payment.order) {
    payment.order.paymentStatus = 'refunded';
    payment.order.status = 'refunded';
    await payment.order.save();
  }
  await payment.save();
  res.json({ success: true, payment });
});
