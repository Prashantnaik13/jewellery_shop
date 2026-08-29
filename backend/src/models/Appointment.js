const { DataTypes } = require('sequelize');
const sequelize = require('../config/database');

const Appointment = sequelize.define('Appointment', {
  id: { type: DataTypes.UUID, defaultValue: DataTypes.UUIDV4, primaryKey: true },
  customerName: { type: DataTypes.STRING, allowNull: false },
  email: { type: DataTypes.STRING, allowNull: false },
  phone: { type: DataTypes.STRING, allowNull: false },
  appointmentDate: { type: DataTypes.DATEONLY, allowNull: false },
  timeSlot: { type: DataTypes.STRING, allowNull: false },
  notes: { type: DataTypes.TEXT },
  adminNotes: { type: DataTypes.TEXT },
  status: { type: DataTypes.ENUM('pending', 'confirmed', 'completed', 'cancelled'), defaultValue: 'pending' }
});

module.exports = Appointment;
