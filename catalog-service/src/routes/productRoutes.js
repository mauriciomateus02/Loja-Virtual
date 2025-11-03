import express from 'express';
import fs from 'fs';
import path from 'path';
import { listarProdutos, cadastarProduto,buscarProduto, removeProduto } from '../controllers/productController.js';
import { listarComentarios, adicionarComentario } from '../controllers/commentController.js'

const router = express.Router();
const configPath = path.resolve('./decision-model.json');

const getDecisionModel = () => JSON.parse(fs.readFileSync(configPath, 'utf-8'));

router.get('/', listarProdutos);
router.post('/', cadastarProduto);
router.get('/item/:id', buscarProduto);
router.delete('/item/:id', removeProduto);

router.get('/:productId/comments', listarComentarios);
router.post('/:productId/comments',adicionarComentario);

// Retorna configuração atual
router.get('/config', (req, res) => {
  const decisionModel = getDecisionModel();
  return res.json({ allowComments: decisionModel.features.catalog.allowComments });
});

// Atualiza configuração
router.put('/config', (req, res) => {
  const decisionModel = getDecisionModel();
  const { allowComments } = req.body;

  decisionModel.features.catalog.allowComments = allowComments;
  fs.writeFileSync(configPath, JSON.stringify(decisionModel, null, 2));

  return res.json({ sucesso: true, allowComments });
});

export default router;
