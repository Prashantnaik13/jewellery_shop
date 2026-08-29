const { Op } = require('sequelize');
const asyncHandler = require('../utils/asyncHandler');
const slugify = require('../utils/slugify');
const { Product, ProductImage, Category, Review, User } = require('../models');

function productIncludes() {
  return [
    { model: Category, as: 'category' },
    { model: ProductImage, as: 'images' },
    { model: Review, as: 'reviews', where: { isApproved: true }, required: false, include: [{ model: User, as: 'customer', attributes: ['id', 'name'] }] }
  ];
}

exports.listProducts = asyncHandler(async (req, res) => {
  const { q, categoryId, metalType, featured, minPrice, maxPrice, all } = req.query;
  const where = all === 'true' ? {} : { isActive: true };
  if (categoryId) where.categoryId = categoryId;
  if (metalType) where.metalType = metalType;
  if (featured) where.isFeatured = featured === 'true';
  if (q) where[Op.or] = [
    { name: { [Op.like]: `%${q}%` } },
    { sku: { [Op.like]: `%${q}%` } },
    { description: { [Op.like]: `%${q}%` } }
  ];
  if (minPrice || maxPrice) where.price = {};
  if (minPrice) where.price[Op.gte] = Number(minPrice);
  if (maxPrice) where.price[Op.lte] = Number(maxPrice);

  const products = await Product.findAll({ where, include: productIncludes(), order: [['createdAt', 'DESC']] });
  res.json({ success: true, products });
});

exports.getProduct = asyncHandler(async (req, res) => {
  const product = await Product.findOne({
    where: { [Op.or]: [{ id: req.params.id }, { slug: req.params.id }] },
    include: productIncludes()
  });
  if (!product) {
    res.status(404);
    throw new Error('Product not found');
  }
  res.json({ success: true, product });
});

exports.createProduct = asyncHandler(async (req, res) => {
  const { images = [], ...body } = req.body;
  const product = await Product.create({ ...body, slug: body.slug || slugify(body.name) });
  if (Array.isArray(images)) {
    await Promise.all(images.map((img, index) => ProductImage.create({ productId: product.id, sortOrder: index, isPrimary: index === 0, ...img })));
  }
  const created = await Product.findByPk(product.id, { include: productIncludes() });
  res.status(201).json({ success: true, product: created });
});

exports.updateProduct = asyncHandler(async (req, res) => {
  const { images, ...body } = req.body;
  if (body.name && !body.slug) body.slug = slugify(body.name);
  await Product.update(body, { where: { id: req.params.id } });
  if (Array.isArray(images)) {
    await ProductImage.destroy({ where: { productId: req.params.id } });
    await Promise.all(images.map((img, index) => ProductImage.create({ productId: req.params.id, sortOrder: index, isPrimary: index === 0, ...img })));
  }
  const product = await Product.findByPk(req.params.id, { include: productIncludes() });
  res.json({ success: true, product });
});

exports.deleteProduct = asyncHandler(async (req, res) => {
  await Product.update({ isActive: false }, { where: { id: req.params.id } });
  res.json({ success: true, message: 'Product disabled' });
});
