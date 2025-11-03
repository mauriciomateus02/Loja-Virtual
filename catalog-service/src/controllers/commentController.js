import Comment from '../models/Comment.js';
import Product from '../models/Product.js';

export const listarComentarios = async (req, res) => {
  const { features } = req.app.locals.decisionModel;

  if (!features.catalog.allowComments) {
    return res.status(403).json({ erro: 'A funcionalidade de comentários está desativada.' });
  }

  try {
    const { productId } = req.params;
    const comentarios = await Comment.findAll({ where: { productId } });
    return res.json(comentarios);
  } catch (err) {
    console.error(err);
    return res.status(500).json({ erro: 'Erro ao listar comentários.' });
  }
};

export const adicionarComentario = async (req, res) => {
  const { features } = req.app.locals.decisionModel;

  if (!features.catalog.allowComments) {
    return res.status(403).json({ erro: 'A funcionalidade de comentários está desativada.' });
  }

  try {
    const { productId } = req.params;
    const { userName, texto, rating } = req.body;

    if (!userName || !texto) {
      return res.status(400).json({ erro: 'Campos obrigatórios ausentes.' });
    }

    const produto = await Product.findByPk(productId);
    if (!produto) return res.status(404).json({ erro: 'Produto não encontrado.' });

    const novo = await Comment.create({ productId, userName, texto, rating });
    return res.status(201).json(novo);
  } catch (err) {
    console.error(err);
    return res.status(500).json({ erro: 'Erro ao adicionar comentário.' });
  }
};
