import bcrypt from 'bcryptjs';
import User from './models/User.js';

export const seedUsers = async () => {
  const existentes = await User.findAll();
  if (existentes.length > 0) return;

  await User.bulkCreate([
    {
      nome: 'Maurício',
      email: 'mauricio@email.com',
      senha: bcrypt.hashSync('1234', 10),
      role: 'user',
      verificado: true
    },
    {
      nome: 'Admin',
      email: 'admin@email.com',
      senha: bcrypt.hashSync('admin', 10),
      role: 'admin',
      verificado: true
    }
  ]);

  console.log('Usuários padrão inseridos no Auth DB');
};
