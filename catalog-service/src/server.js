import dotenv from 'dotenv';
import app from './app.js';
import sequelize from './config/db.js';
import Product from './models/Product.js';
import { seedProducts } from './seed.js';

dotenv.config();
const PORT = process.env.PORT || 4001;

(async () => {
  try {
    await sequelize.authenticate();
    await sequelize.sync({ force: true });
    await seedProducts();
  } catch (error) {
    console.error('Erro ao conectar ao banco:', error.message);
  }
})();

app.listen(PORT, () => console.log(`Catalog-service rodando na porta ${PORT}`));
