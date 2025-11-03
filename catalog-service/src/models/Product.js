import { DataTypes } from 'sequelize';
import sequelize from '../config/db.js';

const Product = sequelize.define('Product', {
  id: { type: DataTypes.INTEGER, autoIncrement: true, primaryKey: true },
  nome: { type: DataTypes.STRING, allowNull: false },
  descricao: { type: DataTypes.TEXT },
  preco: { type: DataTypes.FLOAT, allowNull: false },
  esporte: { type: DataTypes.STRING, allowNull: false },
  estoque: { type: DataTypes.INTEGER, defaultValue: 10 },
  imagem_url: { type: DataTypes.STRING }
}, {
  tableName: 'products',
  timestamps: true
});

export default Product;
