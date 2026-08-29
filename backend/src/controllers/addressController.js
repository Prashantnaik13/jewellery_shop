const asyncHandler = require('../utils/asyncHandler');
const { Address } = require('../models');

exports.myAddresses = asyncHandler(async (req, res) => {
  const addresses = await Address.findAll({ where: { userId: req.user.id }, order: [['isDefault', 'DESC']] });
  res.json({ success: true, addresses });
});

exports.saveAddress = asyncHandler(async (req, res) => {
  if (req.body.isDefault) await Address.update({ isDefault: false }, { where: { userId: req.user.id } });
  const address = await Address.create({ ...req.body, userId: req.user.id });
  res.status(201).json({ success: true, address });
});

exports.updateAddress = asyncHandler(async (req, res) => {
  if (req.body.isDefault) await Address.update({ isDefault: false }, { where: { userId: req.user.id } });
  await Address.update(req.body, { where: { id: req.params.id, userId: req.user.id } });
  const address = await Address.findByPk(req.params.id);
  res.json({ success: true, address });
});

exports.deleteAddress = asyncHandler(async (req, res) => {
  await Address.destroy({ where: { id: req.params.id, userId: req.user.id } });
  res.json({ success: true, message: 'Address deleted' });
});
