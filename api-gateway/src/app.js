import express from 'express';
import cors from 'cors';
import decisionModel from '../decision-model.json' assert { type: "json" };
import criarGatewayRoutes from './routes/gatewayRoutes.js';
import { configurarLogger } from './middlewares/loggerMiddleware.js';

const app = express();
app.use(express.json());
app.use(cors());

app.locals.decisionModel = decisionModel;

const logRequests = decisionModel.features.gateway.logRequests;
app.use(configurarLogger(logRequests));

app.use('/', criarGatewayRoutes(decisionModel));

export default app;
