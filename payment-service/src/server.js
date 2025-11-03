import dotenv from 'dotenv';
import app from './app.js';
import sequelize from './config/db.js';
import PaymentTransaction from './models/PaymentTransaction.js';

dotenv.config();
const PORT = process.env.PORT || 4002;

(async () => {
  try {
    await sequelize.authenticate();
    await sequelize.sync({ force: true });
    console.log('Conectado ao banco PostgreSQL com sucesso');
  } catch (error) {
    console.error('Erro ao conectar ao banco:', error.message);
  }
})();

app.listen(PORT, () => console.log(`payment-service na porta ${PORT}`));
