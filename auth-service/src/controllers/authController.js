import bcrypt from 'bcryptjs';
import jwt from 'jsonwebtoken';
import User from '../models/User.js';

export const register = async (req, res) => {
  const { nome, email, senha, role } = req.body;
  const { features } = req.app.locals.decisionModel;

  if (!nome || !email || !senha)
    return res.status(400).json({ erro: 'Campos obrigatórios ausentes.' });

  if (role && !features.auth.allowRoles.includes(role))
    return res.status(400).json({ erro: `Papel "${role}" não permitido.` });

  try {
    const existente = await User.findOne({ where: { email } });
    if (existente)
      return res.status(400).json({ erro: 'E-mail já cadastrado.' });

    const hash = bcrypt.hashSync(senha, 10);
    const novo = await User.create({
      nome,
      email,
      senha: hash,
      role: role || 'user',
      verificado: !features.auth.requireEmailVerification
    });

    return res.status(201).json({
      sucesso: true,
      usuario: { id: novo.id, email: novo.email, role: novo.role }
    });
  } catch (err) {
    console.error(err);
    return res.status(500).json({ erro: 'Erro ao registrar usuário.' });
  }
};

export const login = async (req, res) => {
  const { email, senha } = req.body;
  const { features } = req.app.locals.decisionModel;

  try {
    const user = await User.findOne({ where: { email } });
    if (!user) return res.status(404).json({ erro: 'Usuário não encontrado.' });

    const senhaValida = bcrypt.compareSync(senha, user.senha);
    if (!senhaValida)
      return res.status(401).json({ erro: 'Senha incorreta.' });

    if (features.auth.requireEmailVerification && !user.verificado)
      return res.status(403).json({ erro: 'E-mail não verificado.' });

    const token = jwt.sign(
      { id: user.id, email: user.email, role: user.role },
      process.env.JWT_SECRET,
      { expiresIn: '2h' }
    );
    
    jwt.verify(token,process.env.JWT_SECRET)

    return res.json({
      token,
      usuario: { id: user.id, nome: user.nome, role: user.role }
    });
  } catch (err) {
    console.error(err);
    return res.status(500).json({ erro: 'Erro ao autenticar.' });
  }
};

export const verificarToken = (req, res) => {
  const token = req.headers.authorization?.split(' ')[1];
  if (!token) {
    return res.status(401).json({ erro: 'Token ausente.' });
  }

  try {
    const decoded = jwt.verify(token, process.env.JWT_SECRET);
    return res.json({ valido: true, usuario: decoded });
  } catch {
    return res.status(401).json({ valido: false, erro: 'Token inválido.' });
  }
};
