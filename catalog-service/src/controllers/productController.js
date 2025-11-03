import Product from '../models/Product.js';

export const listarProdutos = async (req, res) => {
  const { esporte } = req.query;
  const { features } = req.app.locals.decisionModel;

  try {
    let where = {};

    if (features.catalog.filterBySport && esporte) {
      where.esporte = esporte;
    }

    const produtos = await Product.findAll({ where });
    return res.json(produtos);
  } catch (err) {
    console.error(err);
    return res.status(500).json({ erro: 'Erro ao listar produtos. ' + err });
  }
};

export const buscarProduto = async (req, res) => {
  try {
    const produto = await Product.findByPk(req.params.id);
    if (!produto) return res.status(404).json({ erro: 'Produto não encontrado.' });
    return res.json(produto);
  } catch (err) {
    console.error(err);
    return res.status(500).json({ erro: 'Erro ao buscar produto.' });
  }
};

export const cadastarProduto = async (req, res) => {
  try {
    const newProduct = await Product.create(req.body);
    if (newProduct) {
      return res.status(201).json('Produto cadastrado com sucesso');
    }
  } catch (err) {
    return res.status(500).json({ erro: 'Erro ao cadastrar produto.' });
  }
}

export const removeProduto = async (req, res) => {
  try {
    const produto = await Product.findByPk(req.params.id);
    if (!produto) {
      return res.status(404).json({ erro: 'Produto não encontrado.' });
    };

    await Product.destroy({
      where: {
        id: req.params.id
      }
    });
    return res.status(200).json('Produto removido com sucesso.')
  } catch (err) {
    return res.status(500).json({ erro: 'Erro ao remover produto.' });
  }
}