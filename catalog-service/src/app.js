import express from 'express';
import cors from 'cors';
import productRoutes from './routes/productRoutes.js';
import decisionModel from '../decision-model.json' assert { type: "json" };

const app = express();
app.use(express.json());
app.use(cors());

// Carregar modelo de decisão para aplicar variabilidades
app.locals.decisionModel = decisionModel;

app.use('/api/catalog', productRoutes);

export default app;
