import express from 'express';
import { listarCarrinho, adicionarItem, removerItem ,limparCarrinho } from '../controllers/cartController.js';
import { requireAuth } from '../middlewares/requireAuth.js';

const router = express.Router();

router.get('/', listarCarrinho);
router.post('/', adicionarItem);
router.delete('/', limparCarrinho);
router.delete('/item/:id', removerItem);

export default router;
