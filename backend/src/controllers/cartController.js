const asyncHandler = require('../utils/asyncHandler');
const { CartItem, Product, ProductImage, Category } = require('../models');

const include = [{ model: Product, as: 'product', include: [{ model: ProductImage, as: 'images' }, { model: Category, as: 'category' }] }];

exports.getCart = asyncHandler(async (req, res) => {
  const cartItems = await CartItem.findAll({ where: { userId: req.user.id }, include, order: [['createdAt', 'DESC']] });
  res.json({ success: true, cartItems });
});

exports.addToCart = asyncHandler(async (req, res) => {
  const { productId, quantity = 1 } = req.body;
  const product = await Product.findByPk(productId);
  if (!product || !product.isActive) {
    res.status(404);
    throw new Error('Product not available');
  }
  let item = await CartItem.findOne({ where: { userId: req.user.id, productId } });
  if (item) {
    item.quantity += Number(quantity);
    await item.save();
  } else {
    item = await CartItem.create({ userId: req.user.id, productId, quantity });
  }
  const cartItem = await CartItem.findByPk(item.id, { include });
  res.status(201).json({ success: true, cartItem });
});

exports.updateCartItem = asyncHandler(async (req, res) => {
  const quantity = Number(req.body.quantity);
  if (quantity < 1) {
    res.status(400);
    throw new Error('Quantity should be at least 1');
  }
  await CartItem.update({ quantity }, { where: { id: req.params.id, userId: req.user.id } });
  const cartItem = await CartItem.findByPk(req.params.id, { include });
  res.json({ success: true, cartItem });
});

exports.removeCartItem = asyncHandler(async (req, res) => {
  await CartItem.destroy({ where: { id: req.params.id, userId: req.user.id } });
  res.json({ success: true, message: 'Cart item removed' });
});

exports.clearCart = asyncHandler(async (req, res) => {
  await CartItem.destroy({ where: { userId: req.user.id } });
  res.json({ success: true, message: 'Cart cleared' });
});
