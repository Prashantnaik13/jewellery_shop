const asyncHandler = require('../utils/asyncHandler');
const slugify = require('../utils/slugify');
const { Category } = require('../models');

exports.listCategories = asyncHandler(async (req, res) => {
  const where = req.query.all === 'true' ? {} : { isActive: true };
  const categories = await Category.findAll({ where, order: [['name', 'ASC']] });
  res.json({ success: true, categories });
});

exports.createCategory = asyncHandler(async (req, res) => {
  const category = await Category.create({ ...req.body, slug: req.body.slug || slugify(req.body.name) });
  res.status(201).json({ success: true, category });
});

exports.updateCategory = asyncHandler(async (req, res) => {
  const payload = { ...req.body };
  if (payload.name && !payload.slug) payload.slug = slugify(payload.name);
  await Category.update(payload, { where: { id: req.params.id } });
  const category = await Category.findByPk(req.params.id);
  res.json({ success: true, category });
});

exports.deleteCategory = asyncHandler(async (req, res) => {
  await Category.update({ isActive: false }, { where: { id: req.params.id } });
  res.json({ success: true, message: 'Category disabled' });
});
