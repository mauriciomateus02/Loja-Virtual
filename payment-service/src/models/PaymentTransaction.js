import { DataTypes } from 'sequelize';
import sequelize from '../config/db.js';

const PaymentTransaction = sequelize.define('PaymentTransaction', {
  id: { type: DataTypes.INTEGER, autoIncrement: true, primaryKey: true },
  userId: { type: DataTypes.INTEGER, allowNull: false },
  method: { type: DataTypes.STRING, allowNull: false },
  amount: { type: DataTypes.FLOAT, allowNull: false },
  discountApplied: { type: DataTypes.BOOLEAN, defaultValue: false },
  status: { 
    type: DataTypes.ENUM('success', 'failed', 'pending'), 
    defaultValue: 'pending' 
  },
  transactionCode: { type: DataTypes.STRING }
}, {
  tableName: 'payment_transactions',
  timestamps: true
});

export default PaymentTransaction;
