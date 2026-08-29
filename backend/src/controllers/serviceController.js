const asyncHandler = require('../utils/asyncHandler');
const { Service } = require('../models');

exports.listServices = asyncHandler(async (req, res) => {
  const where = req.query.all === 'true' ? {} : { isActive: true };
  if (req.query.type) where.type = req.query.type;
  const services = await Service.findAll({ where, order: [['name', 'ASC']] });
  res.json({ success: true, services });
});

exports.createService = asyncHandler(async (req, res) => {
  const service = await Service.create(req.body);
  res.status(201).json({ success: true, service });
});

exports.updateService = asyncHandler(async (req, res) => {
  await Service.update(req.body, { where: { id: req.params.id } });
  const service = await Service.findByPk(req.params.id);
  res.json({ success: true, service });
});

exports.deleteService = asyncHandler(async (req, res) => {
  await Service.update({ isActive: false }, { where: { id: req.params.id } });
  res.json({ success: true, message: 'Service disabled' });
});
