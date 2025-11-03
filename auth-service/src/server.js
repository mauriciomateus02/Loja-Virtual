import dotenv from 'dotenv';
import app from './app.js';
import sequelize from './config/db.js';
import User from './models/User.js';
import { seedUsers } from './seed.js';

dotenv.config();
const PORT = process.env.PORT || 4000;

(async () => {
  try {
    await sequelize.authenticate();
    await sequelize.sync({ force: true });
    await seedUsers();
  } catch (error) {
    console.error('Erro ao conectar ao banco:', error.message);
  }
})();

app.listen(PORT, () => console.log(`Auth-service rodando na porta ${PORT}`));
