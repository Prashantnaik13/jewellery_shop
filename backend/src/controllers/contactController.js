const asyncHandler = require('../utils/asyncHandler');
const { ContactMessage, User } = require('../models');

exports.createMessage = asyncHandler(async (req, res) => {
  const { name, email, phone, subject, message } = req.body;
  if (!name || !email || !subject || !message) {
    res.status(400);
    throw new Error('Name, email, subject and message are required');
  }
  const contactMessage = await ContactMessage.create({ name, email, phone, subject, message });
  res.status(201).json({ success: true, message: 'Message received', contactMessage });
});

exports.listMessages = asyncHandler(async (req, res) => {
  const where = {};
  if (req.query.status) where.status = req.query.status;
  const messages = await ContactMessage.findAll({
    where,
    include: [{ model: User, as: 'assignee', attributes: ['id', 'name', 'email'] }],
    order: [['createdAt', 'DESC']]
  });
  res.json({ success: true, messages });
});

exports.updateMessage = asyncHandler(async (req, res) => {
  const allowed = ['status', 'reply', 'assignedTo'];
  const updates = {};
  allowed.forEach((key) => {
    if (req.body[key] !== undefined) updates[key] = req.body[key];
  });
  await ContactMessage.update(updates, { where: { id: req.params.id } });
  const message = await ContactMessage.findByPk(req.params.id);
  res.json({ success: true, message });
});
