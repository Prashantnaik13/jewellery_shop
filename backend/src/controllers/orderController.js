const { sequelize, CartItem, Product, ProductImage, Order, OrderItem, Payment, User } = require('../models');
const asyncHandler = require('../utils/asyncHandler');
const makeOrderNumber = require('../utils/orderNumber');

const orderInclude = [
  { model: OrderItem, as: 'items', include: [{ model: Product, as: 'product', include: [{ model: ProductImage, as: 'images' }] }] },
  { model: Payment, as: 'payments' },
  { model: User, as: 'customer', attributes: ['id', 'name', 'email', 'phone'] },
  { model: User, as: 'staff', attributes: ['id', 'name', 'email'] }
];

function money(value) {
  return Number(Number(value).toFixed(2));
}

exports.createOrderFromCart = asyncHandler(async (req, res) => {
  const { shippingAddress, fulfillmentType = 'delivery', customerNotes, paymentMethod = 'upi' } = req.body;
  const items = await CartItem.findAll({ where: { userId: req.user.id }, include: [{ model: Product, as: 'product' }] });

  if (!items.length) {
    res.status(400);
    throw new Error('Cart is empty');
  }
  if (fulfillmentType === 'delivery' && !shippingAddress) {
    res.status(400);
    throw new Error('Shipping address is required for delivery');
  }

  const result = await sequelize.transaction(async (t) => {
    let subtotal = 0;
    const orderLines = [];

    for (const item of items) {
      const product = item.product;
      if (!product || !product.isActive || product.stock < item.quantity) {
        throw new Error(`${product?.name || 'Product'} is out of stock`);
      }
      const base = Number(product.price) + Number(product.makingCharges || 0);
      const discount = base * (Number(product.discountPercent || 0) / 100);
      const unit = money(base - discount);
      const lineTotal = money(unit * item.quantity);
      subtotal += lineTotal;
      orderLines.push({ product, item, unit, lineTotal });
    }

    subtotal = money(subtotal);
    const tax = money(subtotal * 0.03); // 3% jewellery GST example
    const shippingFee = fulfillmentType === 'delivery' && subtotal < 50000 ? 250 : 0;
    const total = money(subtotal + tax + shippingFee);
    const isCod = paymentMethod === 'cod';

    const order = await Order.create({
      orderNo: makeOrderNumber(),
      userId: req.user.id,
      fulfillmentType,
      subtotal,
      tax,
      shippingFee,
      total,
      shippingAddress,
      customerNotes,
      paymentStatus: isCod ? 'pending' : 'pending'
    }, { transaction: t });

    for (const line of orderLines) {
      await OrderItem.create({
        orderId: order.id,
        productId: line.product.id,
        productName: line.product.name,
        sku: line.product.sku,
        quantity: line.item.quantity,
        unitPrice: line.unit,
        makingCharges: line.product.makingCharges,
        discountPercent: line.product.discountPercent,
        lineTotal: line.lineTotal
      }, { transaction: t });
      await line.product.decrement('stock', { by: line.item.quantity, transaction: t });
    }

    await Payment.create({
      orderId: order.id,
      userId: req.user.id,
      amount: total,
      provider: isCod ? 'cod' : 'mock',
      method: paymentMethod,
      status: 'initiated',
      metadata: { note: 'Replace mock provider with Razorpay/Cashfree in production.' }
    }, { transaction: t });

    await CartItem.destroy({ where: { userId: req.user.id }, transaction: t });
    return order;
  });

  const order = await Order.findByPk(result.id, { include: orderInclude });
  res.status(201).json({ success: true, order });
});

exports.myOrders = asyncHandler(async (req, res) => {
  const orders = await Order.findAll({ where: { userId: req.user.id }, include: orderInclude, order: [['createdAt', 'DESC']] });
  res.json({ success: true, orders });
});

exports.listOrders = asyncHandler(async (req, res) => {
  const where = {};
  if (req.query.status) where.status = req.query.status;
  if (req.user.role === 'staff') where.staffId = req.user.id;
  const orders = await Order.findAll({ where, include: orderInclude, order: [['createdAt', 'DESC']] });
  res.json({ success: true, orders });
});

exports.getOrder = asyncHandler(async (req, res) => {
  const where = { id: req.params.id };
  if (req.user.role === 'customer') where.userId = req.user.id;
  if (req.user.role === 'staff') where.staffId = req.user.id;
  const order = await Order.findOne({ where, include: orderInclude });
  if (!order) {
    res.status(404);
    throw new Error('Order not found');
  }
  res.json({ success: true, order });
});

exports.updateOrder = asyncHandler(async (req, res) => {
  const allowed = ['status', 'paymentStatus', 'staffId', 'trackingNumber'];
  const updates = {};
  allowed.forEach((key) => {
    if (req.body[key] !== undefined) updates[key] = req.body[key];
  });
  await Order.update(updates, { where: { id: req.params.id } });
  const order = await Order.findByPk(req.params.id, { include: orderInclude });
  res.json({ success: true, order });
});

exports.cancelMyOrder = asyncHandler(async (req, res) => {
  const order = await Order.findOne({ where: { id: req.params.id, userId: req.user.id } });
  if (!order) {
    res.status(404);
    throw new Error('Order not found');
  }
  if (!['pending', 'confirmed'].includes(order.status)) {
    res.status(400);
    throw new Error('Only pending/confirmed orders can be cancelled');
  }
  order.status = 'cancelled';
  await order.save();
  res.json({ success: true, order });
});
