import dotenv from 'dotenv';
import app from './app.js';
import sequelize from './config/db.js';
import Cart from './models/Cart.js';
import CartItem from './models/CartItem.js';

dotenv.config();
const PORT = process.env.PORT || 4003;

(async () => {
  try {
    await sequelize.authenticate();
    await sequelize.sync({ alter: true });
  } catch (error) {
    console.error('Erro ao conectar ao banco:', error.message);
  }
})();

app.listen(PORT, () => console.log(`Cart-service rodando na porta ${PORT}`));
