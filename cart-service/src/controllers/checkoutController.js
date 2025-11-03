import axios from 'axios';
import Cart from '../models/Cart.js';

export const checkoutRoutes = async (req, res) => {
  const userId = req.query.user?.id;
  const { typePayment } = req.body;


  if (!userId) { return res.status(401).json({ erro: 'Usuário não autenticado.' }) };

  try {
    const cart = await Cart.findOne({ where: { userId, ativo: true }, include: 'itens' });
    if (!cart || cart.itens.length === 0) {
      return res.status(400).json({ erro: 'Carrinho vazio.' });
    }

    // Buscar preços atualizados dos produtos no catalog-service
    const catalogResponse = await axios.get('http://127.0.0.1:4001/api/catalog');
    const produtos = catalogResponse.data;

    let total = 0;
    cart.itens.forEach(item => {
      const produto = produtos.find(p => p.id === item.productId);
      if (produto) total += produto.preco * item.quantidade;
    });

    // Enviar requisição de pagamento via API Gateway
    if (typePayment === 'pix') {
      await axios.post(
        'http://127.0.0.1:3000/api/payment/pay/Pix',
        {
          amount: total,
          typePayment
        },
        { headers: { Authorization: req.headers.authorization } }
      );
    }
    else {

      await axios.post(
        'http://127.0.0.1:3000/api/payment/pay/Card',
        {
          amount: total,
          typePayment
        }
        ,
        { headers: { Authorization: req.headers.authorization } }
      );
    }

    // Finaliza o carrinho
    cart.ativo = false;
    await cart.save();

    return res.status(200).json({
      message:'Pago com sucesso.'
    });
  } catch (error) {
    return res.status(500).json({ erro: 'Falha no checkout.' });
  }
};
