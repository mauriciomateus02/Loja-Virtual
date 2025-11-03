// import { useEffect, useState } from 'react';
// import { toast } from 'react-toastify';
// import api from '../api/api';

// export default function CatalogPage({ onAddToCart }) {
//   const [produtos, setProdutos] = useState([]);
//   const [allowComments, setAllowComments] = useState(false);
//   const [showModal, setShowModal] = useState(false);
//   const [comentario, setComentario] = useState('');
//   const [produtoSelecionado, setProdutoSelecionado] = useState(null);

//   useEffect(() => {
//     carregarCatalogo();
//     verificarComentarios();
//   }, []);

//   const carregarCatalogo = async () => {
//     try {
//       const res = await api.get('/catalog');
//       setProdutos(res.data);
//     } catch {
//       toast.error('Erro ao carregar catálogo.');
//     }
//   };

//   const verificarComentarios = async () => {
//     try {
//       const res = await api.get('/catalog/config');
//       setAllowComments(res.data.allowComments);
//     } catch {
//       console.warn('Não foi possível verificar feature de comentários.');
//     }
//   };

//   const abrirModalComentario = (produto) => {
//     setProdutoSelecionado(produto);
//     setComentario('');
//     setShowModal(true);
//   };

//   const fecharModal = () => {
//     setShowModal(false);
//     setProdutoSelecionado(null);
//   };

//   const enviarComentario = async () => {
//     if (!comentario.trim()) {
//       toast.warn('Digite um comentário antes de enviar.');
//       return;
//     }

//     try {
//       await api.post(
//         `/catalog/${produtoSelecionado.id}/comments`,
//         { texto: comentario},
//         { headers: { Authorization: `Bearer ${localStorage.getItem('token')}` } }
//       );
//       toast.success('Comentário enviado com sucesso!');
//       fecharModal();
//     } catch {
//       toast.error('Erro ao enviar comentário.');
//     }
//   };

//   return (
//     <div className="container mt-4">
//       <h3>Catálogo de Camisas</h3>
//       <div className="row">
//         {produtos.map((p) => (
//           <div className="col-md-4 mb-4" key={p.id}>
//             <div className="card h-100 shadow-sm border-0">
//               {p.imagem_url && (
//                 <div
//                   style={{
//                     height: '250px',
//                     overflow: 'hidden',
//                     borderTopLeftRadius: '0.5rem',
//                     borderTopRightRadius: '0.5rem',
//                   }}
//                 >
//                   <img
//                     src={p.imagem_url}
//                     alt={p.nome}
//                     className="card-img-top"
//                     style={{
//                       width: '100%',
//                       height: '100%',
//                       objectFit: 'cover',
//                       objectPosition: 'top',
//                     }}
//                   />
//                 </div>
//               )}

//               <div className="card-body d-flex flex-column">
//                 <h5 className="card-title">{p.nome}</h5>
//                 <p className="card-text text-muted flex-grow-1">
//                   {p.descricao}
//                 </p>
//                 <strong className="mb-2">R$ {p.preco.toFixed(2)}</strong>

//                 <button
//                   className="btn btn-success mt-auto"
//                   onClick={() => onAddToCart(p.id)}
//                 >
//                   Adicionar ao Carrinho
//                 </button>

//                 {allowComments && (
//                   <button
//                     className="btn btn-outline-primary mt-2"
//                     onClick={() => abrirModalComentario(p)}
//                   >
//                     Comentar
//                   </button>
//                 )}
//               </div>
//             </div>
//           </div>
//         ))}
//       </div>

//       {/* Modal de Comentário */}
//       {showModal && (
//         <div
//           className="modal show d-block"
//           style={{ backgroundColor: 'rgba(0,0,0,0.5)' }}
//         >
//           <div className="modal-dialog modal-dialog-centered">
//             <div className="modal-content">
//               <div className="modal-header">
//                 <h5 className="modal-title">
//                   Adicionar Comentário – {produtoSelecionado?.nome}
//                 </h5>
//                 <button type="button" className="btn-close" onClick={fecharModal}></button>
//               </div>
//               <div className="modal-body">
//                 <textarea
//                   className="form-control"
//                   rows="4"
//                   placeholder="Escreva seu comentário..."
//                   value={comentario}
//                   onChange={(e) => setComentario(e.target.value)}
//                 ></textarea>
//               </div>
//               <div className="modal-footer">
//                 <button className="btn btn-secondary" onClick={fecharModal}>
//                   Cancelar
//                 </button>
//                 <button className="btn btn-primary" onClick={enviarComentario}>
//                   Enviar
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
import { toast } from 'react-toastify';
import api from '../api/api';

export default function CatalogPage({ onAddToCart }) {
  const [produtos, setProdutos] = useState([]);
  const [allowComments, setAllowComments] = useState(false);
  const [showModal, setShowModal] = useState(false);
  const [showComentariosModal, setShowComentariosModal] = useState(false);
  const [comentario, setComentario] = useState('');
  const [rating, setRating] = useState(5);
  const [produtoSelecionado, setProdutoSelecionado] = useState(null);
  const [comentarios, setComentarios] = useState([]);

  useEffect(() => {
    carregarCatalogo();
    verificarComentarios();
  }, []);

  const carregarCatalogo = async () => {
    try {
      const res = await api.get('/catalog');
      setProdutos(res.data);
    } catch {
      toast.error('Erro ao carregar catálogo.');
    }
  };

  const verificarComentarios = async () => {
    try {
      const res = await api.get('/catalog/config');
      setAllowComments(res.data.allowComments);
    } catch {
      console.warn('Não foi possível verificar feature de comentários.');
    }
  };

  const abrirModalComentario = (produto) => {
    setProdutoSelecionado(produto);
    setComentario('');
    setRating(5);
    setShowModal(true);
  };

  const abrirModalVerComentarios = async (produto) => {
    setProdutoSelecionado(produto);
    try {
      const res = await api.get(`/catalog/${produto.id}/comments`);
      setComentarios(res.data);
      setShowComentariosModal(true);
    } catch {
      toast.error('Erro ao carregar comentários.');
    }
  };

  const fecharModal = () => {
    setShowModal(false);
    setShowComentariosModal(false);
    setProdutoSelecionado(null);
  };

  const enviarComentario = async () => {
    const token = localStorage.getItem('token');
    if (!token) {
      toast.warn('Você precisa estar logado para comentar.');
      return;
    }

    if (!comentario.trim()) {
      toast.warn('Digite um comentário antes de enviar.');
      return;
    }

    try {
      const userData = JSON.parse(localStorage.getItem('user')) || { nome: 'Anônimo' };

      await api.post(
        `/catalog/${produtoSelecionado.id}/comments`,
        {
          texto: comentario,
          userName: userData.nome,
          rating: rating
        },
        { headers: { Authorization: `Bearer ${token}` } }
      );

      toast.success('Comentário enviado com sucesso!');
      fecharModal();
    } catch {
      toast.error('Erro ao enviar comentário.');
    }
  };

  return (
    <div className="container mt-4">
      <h3>Catálogo de Camisas</h3>
      <div className="row">
        {produtos.map((p) => (
          <div className="col-md-4 mb-4" key={p.id}>
            <div className="card h-100 shadow-sm border-0">
              {p.imagem_url && (
                <div
                  style={{
                    height: '250px',
                    overflow: 'hidden',
                    borderTopLeftRadius: '0.5rem',
                    borderTopRightRadius: '0.5rem',
                  }}
                >
                  <img
                    src={p.imagem_url}
                    alt={p.nome}
                    className="card-img-top"
                    style={{
                      width: '100%',
                      height: '100%',
                      objectFit: 'cover',
                      objectPosition: 'top',
                    }}
                  />
                </div>
              )}

              <div className="card-body d-flex flex-column">
                <h5 className="card-title">{p.nome}</h5>
                <p className="card-text text-muted flex-grow-1">{p.descricao}</p>
                <strong className="mb-2">R$ {p.preco.toFixed(2)}</strong>

                <button
                  className="btn btn-success mt-auto"
                  onClick={() => onAddToCart(p.id)}
                >
                  Adicionar ao Carrinho
                </button>

                {allowComments && (
                  <div className="mt-2 d-flex flex-column gap-2">
                    <button
                      className="btn btn-outline-primary"
                      onClick={() => abrirModalComentario(p)}
                    >
                      Comentar
                    </button>
                    <button
                      className="btn btn-outline-secondary"
                      onClick={() => abrirModalVerComentarios(p)}
                    >
                      Ver Comentários
                    </button>
                  </div>
                )}
              </div>
            </div>
          </div>
        ))}
      </div>

      {/* Modal de Adicionar Comentário */}
      {showModal && (
        <div
          className="modal show d-block"
          style={{ backgroundColor: 'rgba(0,0,0,0.5)' }}
        >
          <div className="modal-dialog modal-dialog-centered">
            <div className="modal-content">
              <div className="modal-header">
                <h5 className="modal-title">
                  Adicionar Comentário – {produtoSelecionado?.nome}
                </h5>
                <button type="button" className="btn-close" onClick={fecharModal}></button>
              </div>
              <div className="modal-body">
                <label className="form-label fw-medium">Avaliação (1 a 5):</label>
                <select
                  className="form-select mb-3"
                  value={rating}
                  onChange={(e) => setRating(Number(e.target.value))}
                >
                  {[1, 2, 3, 4, 5].map((n) => (
                    <option key={n} value={n}>
                      {n} ⭐
                    </option>
                  ))}
                </select>

                <textarea
                  className="form-control"
                  rows="4"
                  placeholder="Escreva seu comentário..."
                  value={comentario}
                  onChange={(e) => setComentario(e.target.value)}
                ></textarea>
              </div>
              <div className="modal-footer">
                <button className="btn btn-secondary" onClick={fecharModal}>
                  Cancelar
                </button>
                <button className="btn btn-primary" onClick={enviarComentario}>
                  Enviar
                </button>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* Modal de Ver Comentários */}
      {showComentariosModal && (
        <div
          className="modal show d-block"
          style={{ backgroundColor: 'rgba(0,0,0,0.5)' }}
        >
          <div className="modal-dialog modal-dialog-centered">
            <div className="modal-content">
              <div className="modal-header">
                <h5 className="modal-title">
                  Comentários – {produtoSelecionado?.nome}
                </h5>
                <button type="button" className="btn-close" onClick={fecharModal}></button>
              </div>
              <div className="modal-body">
                {comentarios.length === 0 ? (
                  <p className="text-muted text-center">Nenhum comentário ainda.</p>
                ) : (
                  <ul className="list-group">
                    {comentarios.map((c, idx) => (
                      <li key={idx} className="list-group-item">
                        <div className="d-flex justify-content-between align-items-center">
                          <strong>{c.userName}</strong>
                          <span className="text-warning">{'⭐'.repeat(c.rating)}</span>
                        </div>
                        <p className="mb-0 mt-1">{c.texto}</p>
                      </li>
                    ))}
                  </ul>
                )}
              </div>
              <div className="modal-footer">
                <button className="btn btn-secondary" onClick={fecharModal}>
                  Fechar
                </button>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
