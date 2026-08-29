const bcrypt = require('bcryptjs');
const asyncHandler = require('../utils/asyncHandler');
const { User, Address, Order } = require('../models');

exports.listUsers = asyncHandler(async (req, res) => {
  const { role, status, q } = req.query;
  const where = {};
  if (role) where.role = role;
  if (status) where.status = status;
  const users = await User.findAll({
    where,
    attributes: { exclude: ['password'] },
    include: [{ model: Address, as: 'addresses' }],
    order: [['createdAt', 'DESC']]
  });
  const filtered = q
    ? users.filter((u) => `${u.name} ${u.email} ${u.phone || ''}`.toLowerCase().includes(q.toLowerCase()))
    : users;
  res.json({ success: true, users: filtered });
});

exports.getUser = asyncHandler(async (req, res) => {
  const user = await User.findByPk(req.params.id, {
    attributes: { exclude: ['password'] },
    include: [{ model: Address, as: 'addresses' }, { model: Order, as: 'orders' }]
  });
  if (!user) {
    res.status(404);
    throw new Error('User not found');
  }
  res.json({ success: true, user });
});

exports.createStaff = asyncHandler(async (req, res) => {
  const { name, email, phone, password, role = 'staff' } = req.body;
  if (!['staff', 'admin'].includes(role)) {
    res.status(400);
    throw new Error('Only staff/admin can be created here');
  }
  const hashed = await bcrypt.hash(password || 'password123', 10);
  const user = await User.create({ name, email, phone, password: hashed, role });
  const result = user.toJSON();
  delete result.password;
  res.status(201).json({ success: true, user: result });
});

exports.updateUser = asyncHandler(async (req, res) => {
  const allowed = ['name', 'phone', 'role', 'status', 'avatar'];
  const updates = {};
  allowed.forEach((key) => {
    if (req.body[key] !== undefined) updates[key] = req.body[key];
  });
  await User.update(updates, { where: { id: req.params.id } });
  const user = await User.findByPk(req.params.id, { attributes: { exclude: ['password'] } });
  res.json({ success: true, user });
});
