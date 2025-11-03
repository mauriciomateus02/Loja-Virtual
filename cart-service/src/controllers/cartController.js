import Cart from '../models/Cart.js';
import CartItem from '../models/CartItem.js';
import axios from 'axios';


export const listarCarrinho = async (req, res) => {
  const userId = req.query.user?.id;
 
  if (!userId) {
    return res.status(401).json({ erro: 'Usuário não autenticado.' });
  }
  try {
    let cart = await Cart.findOne({
      where: { userId, ativo: true },
      include: { model: CartItem, as: 'itens' }
    });
    if (!cart) {
      cart = await Cart.create({ userId, ativo: true });
    }
    return res.json({cart:cart});
  } catch (err) {
    return res.status(500).json({ erro: 'Erro ao listar carrinho.' });
  }
};

export const adicionarItem = async (req, res) => {
  const userId = req.query.user?.id;
  if (!userId) {
    return res.status(401).json({ erro: 'Usuário não autenticado.' });
  }

  const { produtoId, quantidade } = req.body;
  const { features } = req.app.locals.decisionModel;

  if (!produtoId) {
    return res.status(400).json({ erro: 'produto não encontrado.' });
  }

  try {
    let cart = await Cart.findOne({ where: { userId, ativo: true } });
    if (!cart) {
      cart = await Cart.create({ userId, ativo: true })
    };

    let product = await axios.get(`http://localhost:3000/api/catalog/item/${produtoId}`);

    const itens = await CartItem.findAll({ where: { cartId: cart.id } });
    
    if (features.cart.maxItems && itens.length >= features.cart.maxItems) 
      return res.status(400).json({ erro: `Limite de ${features.cart.maxItems} itens atingido.` });
    
    const novoItem = await CartItem.create({
      cartId: cart.id,
      productId: produtoId,
      quantidade: quantidade || 1,
      preco_unitario: product.data.preco
    });

    return res.json({ sucesso: true, item: novoItem });
  } catch (err) {
    console.error(err);
    return res.status(500).json({ erro: 'Erro ao adicionar item ao carrinho.' });
  }
};

export const limparCarrinho = async (req, res) => {
  const userId = req.query.user?.id;
  if (!userId) return res.status(401).json({ erro: 'Usuário não autenticado.' });

  try {
    const cart = await Cart.findOne({ where: { userId, ativo: true } });
    if (!cart) return res.status(404).json({ erro: 'Carrinho não encontrado.' });

    await CartItem.destroy({ where: { cartId: cart.id } });
    return res.json({ sucesso: true, message:"Carrinho limpo com sucesso." });
  } catch (err) {
    console.error(err);
    return res.status(500).json({ erro: 'Erro ao limpar carrinho.' });
  }
};
export const removerItem = async (req, res) => {
  const userId = req.query.user?.id;
  if (!userId) return res.status(401).json({ erro: 'Usuário não autenticado.' });

  try {
    const cart = await Cart.findOne({ where: { userId, ativo: true } });
    if (!cart) return res.status(404).json({ erro: 'Carrinho não encontrado.' });

    await CartItem.destroy({ where: { cartId: cart.id, productId:req.params.id } });
    return res.json({ sucesso: true, message:"Carrinho limpo com sucesso." });
  } catch (err) {
    console.error(err);
    return res.status(500).json({ erro: 'Erro ao limpar carrinho.' });
  }
};
