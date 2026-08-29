const asyncHandler = require('../utils/asyncHandler');
const { Appointment, Service, User } = require('../models');

const include = [
  { model: Service, as: 'service' },
  { model: User, as: 'customer', attributes: ['id', 'name', 'email', 'phone'] },
  { model: User, as: 'staff', attributes: ['id', 'name', 'email', 'phone'] }
];

exports.bookAppointment = asyncHandler(async (req, res) => {
  const { serviceId, customerName, email, phone, appointmentDate, timeSlot, notes } = req.body;
  if (!serviceId || !customerName || !email || !phone || !appointmentDate || !timeSlot) {
    res.status(400);
    throw new Error('Service, customer details, date and time are required');
  }
  const appointment = await Appointment.create({
    serviceId,
    customerName,
    email,
    phone,
    appointmentDate,
    timeSlot,
    notes,
    userId: req.user?.id
  });
  const result = await Appointment.findByPk(appointment.id, { include });
  res.status(201).json({ success: true, appointment: result });
});

exports.myAppointments = asyncHandler(async (req, res) => {
  const appointments = await Appointment.findAll({ where: { userId: req.user.id }, include, order: [['appointmentDate', 'DESC']] });
  res.json({ success: true, appointments });
});

exports.listAppointments = asyncHandler(async (req, res) => {
  const where = {};
  if (req.query.status) where.status = req.query.status;
  if (req.user.role === 'staff') where.staffId = req.user.id;
  const appointments = await Appointment.findAll({ where, include, order: [['appointmentDate', 'DESC'], ['timeSlot', 'ASC']] });
  res.json({ success: true, appointments });
});

exports.updateAppointment = asyncHandler(async (req, res) => {
  const allowed = ['status', 'staffId', 'adminNotes', 'appointmentDate', 'timeSlot'];
  const updates = {};
  allowed.forEach((key) => {
    if (req.body[key] !== undefined) updates[key] = req.body[key];
  });
  await Appointment.update(updates, { where: { id: req.params.id } });
  const appointment = await Appointment.findByPk(req.params.id, { include });
  res.json({ success: true, appointment });
});
