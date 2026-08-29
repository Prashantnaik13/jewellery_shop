const asyncHandler = require('../utils/asyncHandler');
const { StoreLocation } = require('../models');

exports.listLocations = asyncHandler(async (req, res) => {
  const locations = await StoreLocation.findAll({ order: [['isPrimary', 'DESC'], ['name', 'ASC']] });
  res.json({ success: true, locations });
});

exports.createLocation = asyncHandler(async (req, res) => {
  if (req.body.isPrimary) await StoreLocation.update({ isPrimary: false }, { where: {} });
  const location = await StoreLocation.create(req.body);
  res.status(201).json({ success: true, location });
});

exports.updateLocation = asyncHandler(async (req, res) => {
  if (req.body.isPrimary) await StoreLocation.update({ isPrimary: false }, { where: {} });
  await StoreLocation.update(req.body, { where: { id: req.params.id } });
  const location = await StoreLocation.findByPk(req.params.id);
  res.json({ success: true, location });
});

exports.deleteLocation = asyncHandler(async (req, res) => {
  await StoreLocation.destroy({ where: { id: req.params.id } });
  res.json({ success: true, message: 'Location deleted' });
});
