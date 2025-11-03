import express from 'express';
import cors from 'cors';
import cartRoutes from './routes/cartRoutes.js';
import checkoutRoutes  from './routes/checkoutRoutes.js';
import decisionModel from '../decision-model.json' assert { type: "json" };

const app = express();
app.use(express.json());
app.use(cors());

app.locals.decisionModel = decisionModel;

app.use('/api/cart', cartRoutes);
app.use('/api/cart', checkoutRoutes); 


export default app;
