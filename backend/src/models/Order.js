const { DataTypes } = require('sequelize');
const sequelize = require('../config/database');

const Order = sequelize.define('Order', {
  id: { type: DataTypes.UUID, defaultValue: DataTypes.UUIDV4, primaryKey: true },
  orderNo: { type: DataTypes.STRING, allowNull: false, unique: true },
  status: { type: DataTypes.ENUM('pending', 'confirmed', 'processing', 'ready', 'shipped', 'delivered', 'cancelled', 'refunded'), defaultValue: 'pending' },
  paymentStatus: { type: DataTypes.ENUM('unpaid', 'pending', 'paid', 'failed', 'refunded'), defaultValue: 'unpaid' },
  fulfillmentType: { type: DataTypes.ENUM('delivery', 'pickup'), defaultValue: 'delivery' },
  subtotal: { type: DataTypes.DECIMAL(12, 2), allowNull: false, defaultValue: 0 },
  tax: { type: DataTypes.DECIMAL(12, 2), allowNull: false, defaultValue: 0 },
  shippingFee: { type: DataTypes.DECIMAL(12, 2), defaultValue: 0 },
  discount: { type: DataTypes.DECIMAL(12, 2), defaultValue: 0 },
  total: { type: DataTypes.DECIMAL(12, 2), allowNull: false, defaultValue: 0 },
  shippingAddress: { type: DataTypes.JSON },
  customerNotes: { type: DataTypes.TEXT },
  trackingNumber: { type: DataTypes.STRING }
});

module.exports = Order;
