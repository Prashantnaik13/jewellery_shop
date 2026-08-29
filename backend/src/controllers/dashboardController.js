const asyncHandler = require('../utils/asyncHandler');
const { Op } = require('sequelize');
const { Product, Order, User, Appointment, Payment, ContactMessage, StaffTask } = require('../models');

exports.adminDashboard = asyncHandler(async (req, res) => {
  const [products, orders, customers, staff, appointments, payments, messages] = await Promise.all([
    Product.count(),
    Order.count(),
    User.count({ where: { role: 'customer' } }),
    User.count({ where: { role: 'staff' } }),
    Appointment.count(),
    Payment.findAll({ where: { status: 'success' } }),
    ContactMessage.count({ where: { status: 'new' } })
  ]);
  const revenue = payments.reduce((sum, p) => sum + Number(p.amount || 0), 0);
  const recentOrders = await Order.findAll({ limit: 8, order: [['createdAt', 'DESC']] });
  res.json({ success: true, stats: { products, orders, customers, staff, appointments, revenue, newMessages: messages }, recentOrders });
});

exports.staffDashboard = asyncHandler(async (req, res) => {
  const [assignedOrders, appointments, tasks] = await Promise.all([
    Order.count({ where: { staffId: req.user.id } }),
    Appointment.count({ where: { staffId: req.user.id } }),
    StaffTask.count({ where: { assignedTo: req.user.id, status: { [Op.in]: ['todo', 'in_progress'] } } })
  ]);
  res.json({ success: true, stats: { assignedOrders, appointments, tasks } });
});

exports.customerDashboard = asyncHandler(async (req, res) => {
  const [orders, appointments, payments] = await Promise.all([
    Order.count({ where: { userId: req.user.id } }),
    Appointment.count({ where: { userId: req.user.id } }),
    Payment.findAll({ where: { userId: req.user.id, status: 'success' } })
  ]);
  const spend = payments.reduce((sum, p) => sum + Number(p.amount || 0), 0);
  res.json({ success: true, stats: { orders, appointments, spend } });
});
