import { DataTypes } from 'sequelize';
import sequelize from '../config/db.js';
import Cart from './Cart.js';

const CartItem = sequelize.define('CartItem', {
  id: { type: DataTypes.INTEGER, autoIncrement: true, primaryKey: true },
  cartId: { type: DataTypes.INTEGER, allowNull: false },
  productId: { type: DataTypes.INTEGER, allowNull: false },
  quantidade: { type: DataTypes.INTEGER, defaultValue: 1 },
  preco_unitario: { type: DataTypes.FLOAT, allowNull: false }
}, {
  tableName: 'cart_items',
  timestamps: true
});

Cart.hasMany(CartItem, { foreignKey: 'cartId', as: 'itens' });
CartItem.belongsTo(Cart, { foreignKey: 'cartId' });

export default CartItem;
