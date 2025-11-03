import express from 'express';
import cors from 'cors';
import authRoutes from './routes/authRoutes.js';
import decisionModel from '../decision-model.json' assert { type: "json" };

const app = express();

app.use(express.json());
app.use(cors());

// Carregar modelo de decisão
app.locals.decisionModel = decisionModel;

// Rotas
app.use('/api/auth', authRoutes);

export default app;
