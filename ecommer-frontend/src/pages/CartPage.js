// import { useEffect, useState } from 'react';
// import { useNavigate } from 'react-router-dom';
// import { toast } from 'react-toastify';
// import api from '../api/api';

// export default function CartPage() {
//   const [carrinho, setCarrinho] = useState([]);
//   const [produtos, setProdutos] = useState({});
//   const [loading, setLoading] = useState(true);
//   const [showModal, setShowModal] = useState(false);
//   const [tipoPagamento, setTipoPagamento] = useState('');
//   const navigate = useNavigate();

//   useEffect(() => {
//     const token = localStorage.getItem('token');

//     if (!token) {
//       toast.warn('Você precisa estar logado para acessar o carrinho.');
//       return navigate('/login');
//     }

//     carregar();
//   }, []);

//   useEffect(() => {
//     if (carrinho.length > 0) {
//       carregarProdutos();
//     }
//   }, [carrinho]);

//   const carregar = async () => {
//     try {
//       const res = await api.get('/cart');
//       setCarrinho(res.data.cart.itens || []);
//     } catch (err) {
//       toast.error('Erro ao carregar o carrinho.');
//     }
//   };

//   const carregarProdutos = async () => {
//     try {
//       setLoading(true);

//       const promises = carrinho.map(item =>
//         api.get(`/catalog/item/${item.productId}`)
//       );

//       const responses = await Promise.all(promises);

//       const produtosData = {};
//       responses.forEach((response, index) => {
//         const productId = carrinho[index].productId;
//         produtosData[productId] = response.data;
//       });

//       setProdutos(produtosData);
//     } catch (err) {
//       console.error('Erro ao carregar dados dos produtos:', err);
//       toast.error('Erro ao carregar informações dos produtos.');
//     } finally {
//       setLoading(false);
//     }
//   };

//   const abrirModalCheckout = () => {
//     setShowModal(true);
//     setTipoPagamento('');
//   };

//   const fecharModal = () => {
//     setShowModal(false);
//     setTipoPagamento('');
//   };

//   const handleSelecionarPagamento = (tipo) => {
//     setTipoPagamento(tipo);
//   };

//   const finalizarPagamento = async () => {
//     if (!tipoPagamento) {
//       toast.warn('Selecione uma forma de pagamento');
//       return;
//     }

//     try {
//       // Envia o tipo de pagamento para o backend
//       await api.post('/cart/checkout', {
//         typePayment: tipoPagamento
//       },

//         { headers: { Authorization: `Bearer ${localStorage.getItem('token')}` } }

//       );

//       toast.success(`Compra finalizada com sucesso! Pagamento via ${tipoPagamento === 'pix' ? 'PIX' : 'Cartão'}`);
//       fecharModal();
//       setCarrinho([]);
//     } catch (err) {
//       toast.error(`Erro ao finalizar compra. ${err}`);
//     }
//   };

//   if (loading && carrinho.length > 0) {
//     return (
//       <div className="container mt-4">
//         <h3>Meu Carrinho</h3>
//         <div className="d-flex justify-content-center">
//           <div className="spinner-border" role="status">
//             <span className="visually-hidden">Carregando...</span>
//           </div>
//         </div>
//       </div>
//     );
//   }

//   return (
//     <div className="container mt-4">
//       <h3>Meu Carrinho</h3>
//       {carrinho.length === 0 ? (
//         <p>Carrinho vazio</p>
//       ) : (
//         <>
//           <ul className="list-group">
//             {carrinho.map((item, idx) => {
//               const produto = produtos[item.productId];

//               return (
//                 <li key={idx} className="list-group-item d-flex align-items-center">
//                   {produto?.imagem_url && (
//                     <div
//                       className="me-3"
//                       style={{
//                         width: '60px',
//                         height: '60px',
//                         overflow: 'hidden',
//                         borderRadius: '0.25rem',
//                         flexShrink: 0
//                       }}
//                     >
//                       <img
//                         src={produto.imagem_url}
//                         alt={produto.nome || `Produto ${item.productId}`}
//                         style={{
//                           width: '100%',
//                           height: '100%',
//                           objectFit: 'cover',
//                           objectPosition: 'top'
//                         }}
//                       />
//                     </div>
//                   )}

//                   <div className="flex-grow-1">
//                     <div className="fw-medium">
//                       {produto?.nome || `Produto #${item.productId}`}
//                     </div>
//                     <div className="text-muted small">Quantidade: {item.quantidade}</div>
//                     {produto?.preco ? (
//                       <div className="text-success fw-medium">
//                         R$ {(produto.preco * item.quantidade).toFixed(2)}
//                       </div>
//                     ) : (
//                       <div className="text-muted small">Preço não disponível</div>
//                     )}
//                   </div>
//                 </li>
//               );
//             })}
//           </ul>

//           <div className="mt-3 p-3 bg-light rounded">
//             <div className="d-flex justify-content-between align-items-center">
//               <h5 className="mb-0">
//                 Total: R$ {carrinho.reduce((total, item) => {
//                   const produto = produtos[item.productId];
//                   return total + (produto?.preco || 0) * item.quantidade;
//                 }, 0).toFixed(2)}
//               </h5>
//               <button className="btn btn-primary" onClick={abrirModalCheckout}>
//                 Finalizar Compra
//               </button>
//             </div>
//           </div>
//         </>
//       )}

//       {/* Modal de Pagamento */}
//       {showModal && (
//         <div className="modal show d-block" style={{ backgroundColor: 'rgba(0,0,0,0.5)' }}>
//           <div className="modal-dialog modal-dialog-centered">
//             <div className="modal-content">
//               <div className="modal-header">
//                 <h5 className="modal-title">Selecione a Forma de Pagamento</h5>
//                 <button
//                   type="button"
//                   className="btn-close"
//                   onClick={fecharModal}
//                 ></button>
//               </div>

//               <div className="modal-body">
//                 <div className="mb-3">
//                   <label className="form-label fw-medium">Como você deseja pagar?</label>

//                   <div className="mt-3">
//                     {/* Opção PIX */}
//                     <div
//                       className={`card border-2 ${tipoPagamento === 'pix' ? 'border-primary' : 'border-light'} mb-3 cursor-pointer`}
//                       onClick={() => handleSelecionarPagamento('pix')}
//                       style={{ cursor: 'pointer' }}
//                     >
//                       <div className="card-body">
//                         <div className="d-flex align-items-center">
//                           <div className="form-check me-3">
//                             <input
//                               className="form-check-input"
//                               type="radio"
//                               name="paymentMethod"
//                               checked={tipoPagamento === 'pix'}
//                               onChange={() => { }}
//                             />
//                           </div>
//                           <div>
//                             <h6 className="mb-1">PIX</h6>
//                             <p className="text-muted mb-0 small">
//                               Pagamento instantâneo • 10% de desconto
//                             </p>
//                           </div>
//                         </div>
//                       </div>
//                     </div>

//                     {/* Opção Cartão */}
//                     <div
//                       className={`card border-2 ${tipoPagamento === 'cartao' ? 'border-primary' : 'border-light'} cursor-pointer`}
//                       onClick={() => handleSelecionarPagamento('cartao')}
//                       style={{ cursor: 'pointer' }}
//                     >
//                       <div className="card-body">
//                         <div className="d-flex align-items-center">
//                           <div className="form-check me-3">
//                             <input
//                               className="form-check-input"
//                               type="radio"
//                               name="paymentMethod"
//                               checked={tipoPagamento === 'cartao'}
//                               onChange={() => { }}
//                             />
//                           </div>
//                           <div>
//                             <h6 className="mb-1">Cartão de Crédito</h6>
//                             <p className="text-muted mb-0 small">
//                               Parcele em até 12x
//                             </p>
//                           </div>
//                         </div>
//                       </div>
//                     </div>
//                   </div>
//                 </div>

//                 {/* Resumo do pedido */}
//                 <div className="border-top pt-3 mt-3">
//                   <h6>Resumo do Pedido</h6>
//                   <div className="d-flex justify-content-between">
//                     <span>Total:</span>
//                     <strong>
//                       R$ {carrinho.reduce((total, item) => {
//                         const produto = produtos[item.productId];
//                         return total + (produto?.preco || 0) * item.quantidade;
//                       }, 0).toFixed(2)}
//                     </strong>
//                   </div>
//                   {tipoPagamento === 'pix' && (
//                     <div className="d-flex justify-content-between text-success">
//                       <span>Desconto PIX:</span>
//                       <strong>
//                         - R$ {(carrinho.reduce((total, item) => {
//                           const produto = produtos[item.productId];
//                           return total + (produto?.preco || 0) * item.quantidade;
//                         }, 0) * 0.1).toFixed(2)}
//                       </strong>
//                     </div>
//                   )}
//                 </div>
//               </div>

//               <div className="modal-footer">
//                 <button
//                   type="button"
//                   className="btn btn-secondary"
//                   onClick={fecharModal}
//                 >
//                   Cancelar
//                 </button>
//                 <button
//                   type="button"
//                   className="btn btn-primary"
//                   onClick={finalizarPagamento}
//                   disabled={!tipoPagamento}
//                 >
//                   {tipoPagamento === 'pix' ? 'Pagar com PIX' : 'Pagar com Cartão'}
//                 </button>
//               </div>
//             </div>
//           </div>
//         </div>
//       )}
//     </div>
//   );
// }

import { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { toast } from 'react-toastify';
import api from '../api/api';
import 'bootstrap-icons/font/bootstrap-icons.css'; // garante os ícones

export default function CartPage() {
  const [carrinho, setCarrinho] = useState([]);
  const [produtos, setProdutos] = useState({});
  const [loading, setLoading] = useState(true);
  const [showModal, setShowModal] = useState(false);
  const [tipoPagamento, setTipoPagamento] = useState('');
  const navigate = useNavigate();

  useEffect(() => {
    const token = localStorage.getItem('token');
    if (!token) {
      toast.warn('Você precisa estar logado para acessar o carrinho.');
      return navigate('/login');
    }
    carregar();
  }, []);

  useEffect(() => {
    if (carrinho.length > 0) carregarProdutos();
  }, [carrinho]);

  const carregar = async () => {
    try {
      const res = await api.get('/cart');
      setCarrinho(res.data.cart.itens || []);
    } catch (err) {
      toast.error('Erro ao carregar o carrinho.');
    }
  };

  const carregarProdutos = async () => {
    try {
      setLoading(true);
      const promises = carrinho.map(item => api.get(`/catalog/item/${item.productId}`));
      const responses = await Promise.all(promises);
      const produtosData = {};
      responses.forEach((response, index) => {
        const productId = carrinho[index].productId;
        produtosData[productId] = response.data;
      });
      setProdutos(produtosData);
    } catch (err) {
      toast.error('Erro ao carregar informações dos produtos.');
    } finally {
      setLoading(false);
    }
  };

  const removerItem = async (productId) => {
    try {
      await api.delete(`/cart/item/${productId}`, {
        headers: { Authorization: `Bearer ${localStorage.getItem('token')}` },
      });
      setCarrinho(prev => prev.filter(item => item.productId !== productId));
      toast.success('Item removido do carrinho.');
    } catch (err) {
      toast.error('Erro ao remover item.');
    }
  };

  const limparCarrinho = async () => {
    try {
      await api.delete('/cart', {
        headers: { Authorization: `Bearer ${localStorage.getItem('token')}` },
      });
      setCarrinho([]);
      toast.success('Carrinho limpo com sucesso!');
    } catch (err) {
      toast.error('Erro ao limpar o carrinho.');
    }
  };

  const abrirModalCheckout = () => {
    setShowModal(true);
    setTipoPagamento('');
  };

  const fecharModal = () => {
    setShowModal(false);
    setTipoPagamento('');
  };

  const handleSelecionarPagamento = (tipo) => setTipoPagamento(tipo);

  const finalizarPagamento = async () => {
    if (!tipoPagamento) return toast.warn('Selecione uma forma de pagamento');
    try {
      await api.post(
        '/cart/checkout',
        { typePayment: tipoPagamento },
        { headers: { Authorization: `Bearer ${localStorage.getItem('token')}` } }
      );
      toast.success(`Compra finalizada com sucesso! Pagamento via ${tipoPagamento === 'pix' ? 'PIX' : 'Cartão'}`);
      fecharModal();
      setCarrinho([]);
    } catch (err) {
      toast.error('Erro ao finalizar compra.');
    }
  };

  if (loading && carrinho.length > 0) {
    return (
      <div className="container mt-4">
        <h3>Meu Carrinho</h3>
        <div className="d-flex justify-content-center">
          <div className="spinner-border" role="status">
            <span className="visually-hidden">Carregando...</span>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="container mt-4">
      <div className="d-flex justify-content-between align-items-center">
        <h3>Meu Carrinho</h3>
        {carrinho.length > 0 && (
          <button className="btn btn-outline-danger btn-sm" onClick={limparCarrinho}>
            <i className="bi bi-trash"></i> Limpar Carrinho
          </button>
        )}
      </div>

      {carrinho.length === 0 ? (
        <p>Carrinho vazio</p>
      ) : (
        <>
          <ul className="list-group">
            {carrinho.map((item, idx) => {
              const produto = produtos[item.productId];
              return (
                <li key={idx} className="list-group-item d-flex align-items-center">
                  {produto?.imagem_url && (
                    <div
                      className="me-3"
                      style={{
                        width: '60px',
                        height: '60px',
                        overflow: 'hidden',
                        borderRadius: '0.25rem',
                        flexShrink: 0
                      }}
                    >
                      <img
                        src={produto.imagem_url}
                        alt={produto.nome || `Produto ${item.productId}`}
                        style={{
                          width: '100%',
                          height: '100%',
                          objectFit: 'cover',
                          objectPosition: 'top'
                        }}
                      />
                    </div>
                  )}

                  <div className="flex-grow-1">
                    <div className="fw-medium">
                      {produto?.nome || `Produto #${item.productId}`}
                    </div>
                    <div className="text-muted small">Quantidade: {item.quantidade}</div>
                    {produto?.preco ? (
                      <div className="text-success fw-medium">
                        R$ {(produto.preco * item.quantidade).toFixed(2)}
                      </div>
                    ) : (
                      <div className="text-muted small">Preço não disponível</div>
                    )}
                  </div>

                  {/* Botão de remover item */}
                  <button
                    className="btn btn-outline-danger btn-sm ms-2"
                    onClick={() => removerItem(item.productId)}
                  >
                    <i className="bi bi-trash"></i>
                  </button>
                </li>
              );
            })}
          </ul>

          <div className="mt-3 p-3 bg-light rounded">
            <div className="d-flex justify-content-between align-items-center">
              <h5 className="mb-0">
                Total: R${' '}
                {carrinho
                  .reduce((total, item) => {
                    const produto = produtos[item.productId];
                    return total + (produto?.preco || 0) * item.quantidade;
                  }, 0)
                  .toFixed(2)}
              </h5>
              <button className="btn btn-primary" onClick={abrirModalCheckout}>
                Finalizar Compra
              </button>
            </div>
          </div>
        </>
      )}

      {/* Modal de Pagamento (sem alterações) */}
      {showModal && (
        <div className="modal show d-block" style={{ backgroundColor: 'rgba(0,0,0,0.5)' }}>
          <div className="modal-dialog modal-dialog-centered">
            <div className="modal-content">
              <div className="modal-header">
                <h5 className="modal-title">Selecione a Forma de Pagamento</h5>
                <button type="button" className="btn-close" onClick={fecharModal}></button>
              </div>

              <div className="modal-body">
                <div className="mb-3">
                  <label className="form-label fw-medium">Como você deseja pagar?</label>

                  <div className="mt-3">
                    {/* Opção PIX */}
                    <div
                      className={`card border-2 ${
                        tipoPagamento === 'pix' ? 'border-primary' : 'border-light'
                      } mb-3 cursor-pointer`}
                      onClick={() => handleSelecionarPagamento('pix')}
                      style={{ cursor: 'pointer' }}
                    >
                      <div className="card-body">
                        <div className="d-flex align-items-center">
                          <div className="form-check me-3">
                            <input
                              className="form-check-input"
                              type="radio"
                              name="paymentMethod"
                              checked={tipoPagamento === 'pix'}
                              onChange={() => {}}
                            />
                          </div>
                          <div>
                            <h6 className="mb-1">PIX</h6>
                            <p className="text-muted mb-0 small">
                              Pagamento instantâneo • 10% de desconto
                            </p>
                          </div>
                        </div>
                      </div>
                    </div>

                    {/* Opção Cartão */}
                    <div
                      className={`card border-2 ${
                        tipoPagamento === 'cartao' ? 'border-primary' : 'border-light'
                      } cursor-pointer`}
                      onClick={() => handleSelecionarPagamento('cartao')}
                      style={{ cursor: 'pointer' }}
                    >
                      <div className="card-body">
                        <div className="d-flex align-items-center">
                          <div className="form-check me-3">
                            <input
                              className="form-check-input"
                              type="radio"
                              name="paymentMethod"
                              checked={tipoPagamento === 'cartao'}
                              onChange={() => {}}
                            />
                          </div>
                          <div>
                            <h6 className="mb-1">Cartão de Crédito</h6>
                            <p className="text-muted mb-0 small">Parcele em até 12x</p>
                          </div>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>

                {/* Resumo do pedido */}
                <div className="border-top pt-3 mt-3">
                  <h6>Resumo do Pedido</h6>
                  <div className="d-flex justify-content-between">
                    <span>Total:</span>
                    <strong>
                      R${' '}
                      {carrinho
                        .reduce((total, item) => {
                          const produto = produtos[item.productId];
                          return total + (produto?.preco || 0) * item.quantidade;
                        }, 0)
                        .toFixed(2)}
                    </strong>
                  </div>
                  {tipoPagamento === 'pix' && (
                    <div className="d-flex justify-content-between text-success">
                      <span>Desconto PIX:</span>
                      <strong>
                        - R${' '}
                        {(
                          carrinho.reduce((total, item) => {
                            const produto = produtos[item.productId];
                            return total + (produto?.preco || 0) * item.quantidade;
                          }, 0) * 0.1
                        ).toFixed(2)}
                      </strong>
                    </div>
                  )}
                </div>
              </div>

              <div className="modal-footer">
                <button className="btn btn-secondary" onClick={fecharModal}>
                  Cancelar
                </button>
                <button
                  className="btn btn-primary"
                  onClick={finalizarPagamento}
                  disabled={!tipoPagamento}
                >
                  {tipoPagamento === 'pix' ? 'Pagar com PIX' : 'Pagar com Cartão'}
                </button>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
