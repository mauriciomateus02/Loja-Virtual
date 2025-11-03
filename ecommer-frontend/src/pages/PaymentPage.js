import { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { toast } from 'react-toastify';
import api from '../api/api';

export default function PaymentPage() {
  const [valor, setValor] = useState('');
  const [metodo, setMetodo] = useState('pix');
  const navigate = useNavigate();

  useEffect(() => {
    const token = localStorage.getItem('token');
    if (!token) {
      toast.warn('Você precisa estar logado para acessar a página de pagamento.');
      return navigate('/login');
    }
  }, []);

  const pagar = async () => {
    if (!valor) {
      toast.error('Informe o valor do pagamento.');
      return;
    }

    try {
      const res = await api.post(`/payment/pay/${metodo}`, {
        valor: parseFloat(valor),
        metodo,
      });
      toast.success(`Pagamento aprovado! Transação #${res.data.transacao.id}`);
    } catch (err) {
      console.error(err);
      toast.error('Erro ao processar pagamento.');
    }
  };

  return (
    <div className="container mt-4" style={{ maxWidth: 400 }}>
      <h3>Pagamento</h3>
      <input
        type="number"
        className="form-control mb-2"
        placeholder="Valor"
        value={valor}
        onChange={(e) => setValor(e.target.value)}
      />
      <select
        className="form-select mb-2"
        value={metodo}
        onChange={(e) => setMetodo(e.target.value)}
      >
        <option value="pix">Pix</option>
        <option value="card">Cartão</option>
        <option value="boleto">Boleto</option>
      </select>
      <button className="btn btn-success w-100" onClick={pagar}>
        Pagar
      </button>
    </div>
  );
}
