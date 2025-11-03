import express from 'express';
import { applyDiscount } from './middlewares/discountMiddleware.js';
import paymentRoutesFactory from './routes/paymentRoutes.js';
import { loadPaymentPlugins } from './loaders/pluginLoader.js';
import decisionModel from '../decision-model.json' assert { type: "json" };

const app = express();
app.use(express.json());

// carregar decision model em runtime (startup)
app.locals.decisionModel = decisionModel;

const plugins = await loadPaymentPlugins();

// aplicar middleware (AOP) que pode aplicar desconto
app.use('/api/payment', applyDiscount);

// injetar rotas com plugins carregados
app.use('/api/payment', paymentRoutesFactory(plugins));

export default app;
