import { BrowserRouter, Routes, Route, Link } from 'react-router-dom';
import { useState } from 'react';
import 'bootstrap/dist/css/bootstrap.min.css';
import LoginPage from './pages/LoginPage';
import CatalogPage from './pages/CatalogPage';
import CartPage from './pages/CartPage';
import PaymentPage from './pages/PaymentPage';
import api from './api/api';
import { ToastContainer, toast } from 'react-toastify';
import 'react-toastify/dist/ReactToastify.css';
import AdminConfigPage from './pages/AdminConfigPage';


export default function App() {
  const [user, setUser] = useState(null);

  const onAddToCart = async (produtoId) => {
  try {
    await api.post('/cart', { produtoId, quantidade: 1 });
    toast.success('Produto adicionado ao carrinho!');
  } catch (err) {
    if (err.response?.status === 401) {
      toast.warn('Você precisa estar logado para adicionar ao carrinho.');
    } else {
      toast.error('Erro ao adicionar produto ao carrinho.');
    }
  }
};

  return (
    <BrowserRouter>
      <nav className="navbar navbar-expand-lg navbar-light bg-light px-4">
        <Link to="/" className="navbar-brand">EcomCamisas</Link>
        <div className="navbar-nav">
          <Link to="/" className="nav-link">Catálogo</Link>
          <Link to="/cart" className="nav-link">Carrinho</Link>
          <Link to="/payment" className="nav-link">Pagamento</Link>
          {user?.role === 'admin' && <Link to="/admin" className="nav-link">Configurações</Link>}
          {!user && <Link to="/login" className="nav-link">Login</Link>}
        </div>
      </nav>

      <Routes>
        <Route path="/" element={<CatalogPage onAddToCart={onAddToCart} />} />
        <Route path="/admin" element={<AdminConfigPage />} />
        <Route path="/cart" element={<CartPage />} />
        <Route path="/payment" element={<PaymentPage />} />
        <Route path="/login" element={<LoginPage onLogin={setUser} />} />

      </Routes>
      <ToastContainer position="top-right" autoClose={3000} />
    </BrowserRouter>
  );
}
