const asyncHandler = require('../utils/asyncHandler');
const { StaffTask, User, Order } = require('../models');

const include = [
  { model: User, as: 'assignee', attributes: ['id', 'name', 'email'] },
  { model: User, as: 'creator', attributes: ['id', 'name', 'email'] },
  { model: Order, as: 'order' }
];

exports.listTasks = asyncHandler(async (req, res) => {
  const where = {};
  if (req.user.role === 'staff') where.assignedTo = req.user.id;
  if (req.query.status) where.status = req.query.status;
  const tasks = await StaffTask.findAll({ where, include, order: [['createdAt', 'DESC']] });
  res.json({ success: true, tasks });
});

exports.createTask = asyncHandler(async (req, res) => {
  const task = await StaffTask.create({ ...req.body, createdBy: req.user.id });
  const result = await StaffTask.findByPk(task.id, { include });
  res.status(201).json({ success: true, task: result });
});

exports.updateTask = asyncHandler(async (req, res) => {
  const where = { id: req.params.id };
  if (req.user.role === 'staff') where.assignedTo = req.user.id;
  await StaffTask.update(req.body, { where });
  const task = await StaffTask.findByPk(req.params.id, { include });
  res.json({ success: true, task });
});
