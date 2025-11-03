import { useState, useEffect } from 'react';
import { toast } from 'react-toastify';
import api from '../api/api';

export default function AdminConfigPage() {
  const [features, setFeatures] = useState({
    catalog: { allowComments: true },
    payment: { discountEnabled: true }
  });
  const [novoProduto, setNovoProduto] = useState({
    nome: '',
    preco: '',
    descricao: '',
    esporte: '',
    imagem_url: ''
  });
  const [produtos, setProdutos] = useState([]);

const carregar = async () => {
  try {
    const { data: catalogData } = await api.get('/catalog/config');
    const { data: paymentData } = await api.get('/payment/config');

    setFeatures({
      catalog: { allowComments: catalogData.allowComments },
      payment: { discountEnabled: paymentData.discountEnabled }
    });

    const catalogo = await api.get('/catalog');
    setProdutos(catalogo.data);
  } catch (err) {
    toast.error(`Erro ao carregar configurações. ${err}`);
  }
};

  useEffect(() => {
    carregar();
  }, []);

const salvar = async () => {
  try {
    await api.put('/catalog/config', { allowComments: features.catalog.allowComments });
    await api.put('/payment/config', { discountEnabled: features.payment.discountEnabled });
    toast.success('Configurações salvas com sucesso!');
  } catch (err) {
    toast.error('Erro ao salvar configurações.');
  }
};

  const adicionarProduto = async () => {
    try {
      await api.post('/catalog', novoProduto);
      toast.success('Produto adicionado!');
      setNovoProduto({ nome: '', preco: '', descricao: '', esporte: '', imagem_url: '' });
      carregar();
    } catch (err) {
      toast.error('Erro ao adicionar produto.');
    }
  };

  const removerProduto = async (id) => {
    if (!window.confirm('Tem certeza que deseja remover este produto?')) return;
    try {
      await api.delete(`/catalog/item/${id}`);
      toast.success('Produto removido.');
      carregar();
    } catch (err) {
      toast.error('Erro ao remover produto.');
    }
  };

  return (
    <div className="container mt-4">
      <h3>Painel de Configuração</h3>

      {/* Variabilidade */}
      <div className="card p-3 mb-4">
        <h5>Variabilidades</h5>
        <div className="form-check form-switch">
          <input
            className="form-check-input"
            type="checkbox"
            id="allowComments"
            checked={features.catalog.allowComments}
            onChange={(e) =>
              setFeatures({
                ...features,
                catalog: { ...features.catalog, allowComments: e.target.checked }
              })
            }
          />
          <label className="form-check-label" htmlFor="allowComments">
            Permitir Comentários
          </label>
        </div>

        <div className="form-check form-switch mt-2">
          <input
            className="form-check-input"
            type="checkbox"
            id="discountEnabled"
            checked={features.payment.discountEnabled}
            onChange={(e) =>
              setFeatures({
                ...features,
                payment: { ...features.payment, discountEnabled: e.target.checked }
              })
            }
          />
          <label className="form-check-label" htmlFor="discountEnabled">
            Ativar Desconto
          </label>
        </div>

        <button className="btn btn-primary mt-3" onClick={salvar}>
          Salvar Configurações
        </button>
      </div>

      {/* Produtos */}
      <div className="card p-3">
        <h5>Gerenciar Produtos</h5>
        <div className="mb-3">
          <input
            className="form-control mb-2"
            placeholder="Nome"
            value={novoProduto.nome}
            onChange={(e) => setNovoProduto({ ...novoProduto, nome: e.target.value })}
          />
          <input
            className="form-control mb-2"
            placeholder="Preço"
            type="number"
            value={novoProduto.preco}
            onChange={(e) => setNovoProduto({ ...novoProduto, preco: e.target.value })}
          />
          <input
            className="form-control mb-2"
            placeholder="Esporte"
            value={novoProduto.esporte}
            onChange={(e) => setNovoProduto({ ...novoProduto, esporte: e.target.value })}
          />
          <input
            className="form-control mb-2"
            placeholder="URL da Imagem"
            value={novoProduto.imagem_url}
            onChange={(e) => setNovoProduto({ ...novoProduto, imagem_url: e.target.value })}
          />
          <textarea
            className="form-control mb-2"
            placeholder="Descrição"
            value={novoProduto.descricao}
            onChange={(e) => setNovoProduto({ ...novoProduto, descricao: e.target.value })}
          />
          <button className="btn btn-success w-100" onClick={adicionarProduto}>
            Adicionar Produto
          </button>
        </div>

        <ul className="list-group">
          {produtos.map((p) => (
            <li key={p.id} className="list-group-item d-flex justify-content-between align-items-center">
              {p.nome} — R$ {p.preco.toFixed(2)}
              <button className="btn btn-danger btn-sm" onClick={() => removerProduto(p.id)}>
                Remover
              </button>
            </li>
          ))}
        </ul>
      </div>
    </div>
  );
}
