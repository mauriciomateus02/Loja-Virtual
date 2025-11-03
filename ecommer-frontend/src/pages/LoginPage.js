import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { toast } from 'react-toastify';
import api from '../api/api';

export default function LoginPage({ onLogin }) {
  const [email, setEmail] = useState('');
  const [senha, setSenha] = useState('');
  const navigate = useNavigate();

  const handleLogin = async (e) => {
    e.preventDefault();

    if (!email || !senha) {
      toast.warn('Preencha todos os campos.');
      return;
    }

    try {
      const { data } = await api.post('/auth/login', { email, senha });
      localStorage.setItem('token', data.token);
      onLogin(data.usuario);

      toast.success(`Bem-vindo, ${data.usuario.nome}!`);
      setTimeout(() => navigate('/'), 1500); // redireciona para o catálogo
    } catch (err) {
      if (err.response?.status === 404) {
        toast.error('Usuário não encontrado.');
      } else if (err.response?.status === 401) {
        toast.error('Senha incorreta.');
      } else {
        toast.error('Erro ao realizar login.');
      }
    }
  };

  return (
    <div className="container mt-5" style={{ maxWidth: 400 }}>
      <h3>Login</h3>
      <form onSubmit={handleLogin}>
        <input
          className="form-control mb-2"
          placeholder="Email"
          type="email"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
        />
        <input
          className="form-control mb-3"
          placeholder="Senha"
          type="password"
          value={senha}
          onChange={(e) => setSenha(e.target.value)}
        />
        <button className="btn btn-primary w-100">Entrar</button>
      </form>
    </div>
  );
}
