const { DataTypes } = require('sequelize');
const sequelize = require('../config/database');

const StaffTask = sequelize.define('StaffTask', {
  id: { type: DataTypes.UUID, defaultValue: DataTypes.UUIDV4, primaryKey: true },
  title: { type: DataTypes.STRING, allowNull: false },
  description: { type: DataTypes.TEXT },
  type: { type: DataTypes.ENUM('order_followup', 'stock_check', 'service_call', 'customer_support', 'other'), defaultValue: 'other' },
  status: { type: DataTypes.ENUM('todo', 'in_progress', 'done'), defaultValue: 'todo' },
  dueDate: { type: DataTypes.DATE }
});

module.exports = StaffTask;
