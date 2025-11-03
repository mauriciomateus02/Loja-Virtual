import express from 'express';
import { encaminharRequisicao } from '../utils/serviceProxy.js';
import { verificarToken } from '../middlewares/authMiddleware.js';

const router = express.Router();

export default (decisionModel) => {

  const { features } = decisionModel;
  const { services, requireAuthFor } = features.gateway;

  // Aplicar middleware condicional de autenticação
  router.use((req, res, next) => {
    const precisaAuth = requireAuthFor.some(path => req.originalUrl.startsWith(path));
    if (precisaAuth) {
      return verificarToken(req, res, next);
    }
    next();
  });

  // Proxy para auth-service
  router.use('/api/auth', (req, res) => encaminharRequisicao(req, res, services.auth));

  // Proxy para catalog-service
  router.use('/api/catalog', (req, res) => encaminharRequisicao(req, res, services.catalog));

  // Proxy para cart-service
  router.use('/api/cart', (req, res) => encaminharRequisicao(req, res, services.cart));

  // Proxy para payment-service
  router.use('/api/payment', (req, res) => encaminharRequisicao(req, res, services.payment));

  // // Proxy para config-service (admin)
  // router.use('/api/config', (req, res) => encaminharRequisicao(req, res, services.config));

  // router.use('/api/config/catalog', (req, res) => encaminharRequisicao(req, res, services.catalog));

  // router.use('/api/config/payment', (req, res) => encaminharRequisicao(req, res, services.payment));

  return router;
};
