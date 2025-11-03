import jwt from 'jsonwebtoken';
import dotenv from 'dotenv';

export const requireAuth = (req, res, next) => {

  dotenv.config();

  const token = req.headers.authorization?.split(' ')[1];
  const { features } = req.app.locals.decisionModel;

  if (features.cart.requireAuth) {
    if (!token) return res.status(401).json({ erro: 'Login obrigatório.' });

    try {
      const decoded = jwt.verify(token, process.env.JWT_SECRET);
      req.user = decoded;
      next();
    } catch (e) {
      return res.status(401).json({ erro: 'Token inválido.' });
    }
  }
};
