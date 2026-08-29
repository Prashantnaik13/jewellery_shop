const { DataTypes } = require('sequelize');
const sequelize = require('../config/database');

const Service = sequelize.define('Service', {
  id: { type: DataTypes.UUID, defaultValue: DataTypes.UUIDV4, primaryKey: true },
  name: { type: DataTypes.STRING, allowNull: false },
  type: { type: DataTypes.ENUM('custom_design', 'repair', 'cleaning', 'appraisal', 'exchange', 'piercing', 'consultation'), allowNull: false },
  description: { type: DataTypes.TEXT },
  priceFrom: { type: DataTypes.DECIMAL(12, 2), defaultValue: 0 },
  durationMinutes: { type: DataTypes.INTEGER, defaultValue: 30 },
  image: { type: DataTypes.STRING },
  isActive: { type: DataTypes.BOOLEAN, defaultValue: true }
});

module.exports = Service;
