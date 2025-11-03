import express from 'express';
import { checkoutRoutes } from '../controllers/checkoutController.js';
import { requireAuth } from '../middlewares/requireAuth.js';

const router = express.Router();
router.post('/checkout', checkoutRoutes);

export default router;
