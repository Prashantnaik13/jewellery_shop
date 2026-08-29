const { DataTypes } = require('sequelize');
const sequelize = require('../config/database');

const Payment = sequelize.define('Payment', {
  id: { type: DataTypes.UUID, defaultValue: DataTypes.UUIDV4, primaryKey: true },
  provider: { type: DataTypes.ENUM('mock', 'razorpay', 'cashfree', 'stripe', 'cod', 'cash', 'upi'), defaultValue: 'mock' },
  method: { type: DataTypes.ENUM('card', 'upi', 'netbanking', 'cod', 'cash', 'wallet'), defaultValue: 'upi' },
  amount: { type: DataTypes.DECIMAL(12, 2), allowNull: false },
  currency: { type: DataTypes.STRING, defaultValue: 'INR' },
  status: { type: DataTypes.ENUM('initiated', 'success', 'failed', 'refunded'), defaultValue: 'initiated' },
  transactionId: { type: DataTypes.STRING },
  providerPaymentId: { type: DataTypes.STRING },
  providerOrderId: { type: DataTypes.STRING },
  metadata: { type: DataTypes.JSON }
});

module.exports = Payment;
