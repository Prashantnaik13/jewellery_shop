const asyncHandler = require('../utils/asyncHandler');
const { WishlistItem, Product, ProductImage, Category } = require('../models');

const include = [{ model: Product, as: 'product', include: [{ model: ProductImage, as: 'images' }, { model: Category, as: 'category' }] }];

exports.getWishlist = asyncHandler(async (req, res) => {
  const wishlistItems = await WishlistItem.findAll({ where: { userId: req.user.id }, include, order: [['createdAt', 'DESC']] });
  res.json({ success: true, wishlistItems });
});

exports.toggleWishlist = asyncHandler(async (req, res) => {
  const { productId } = req.body;
  const existing = await WishlistItem.findOne({ where: { userId: req.user.id, productId } });
  if (existing) {
    await existing.destroy();
    return res.json({ success: true, added: false, message: 'Removed from wishlist' });
  }
  const wishlistItem = await WishlistItem.create({ userId: req.user.id, productId });
  const result = await WishlistItem.findByPk(wishlistItem.id, { include });
  res.status(201).json({ success: true, added: true, wishlistItem: result });
});

exports.removeWishlistItem = asyncHandler(async (req, res) => {
  await WishlistItem.destroy({ where: { id: req.params.id, userId: req.user.id } });
  res.json({ success: true, message: 'Wishlist item removed' });
});
