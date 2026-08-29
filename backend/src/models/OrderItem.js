const { DataTypes } = require('sequelize');
const sequelize = require('../config/database');

const OrderItem = sequelize.define('OrderItem', {
  id: { type: DataTypes.UUID, defaultValue: DataTypes.UUIDV4, primaryKey: true },
  productName: { type: DataTypes.STRING, allowNull: false },
  sku: { type: DataTypes.STRING, allowNull: false },
  quantity: { type: DataTypes.INTEGER, allowNull: false },
  unitPrice: { type: DataTypes.DECIMAL(12, 2), allowNull: false },
  makingCharges: { type: DataTypes.DECIMAL(12, 2), defaultValue: 0 },
  discountPercent: { type: DataTypes.DECIMAL(5, 2), defaultValue: 0 },
  lineTotal: { type: DataTypes.DECIMAL(12, 2), allowNull: false }
});

module.exports = OrderItem;
