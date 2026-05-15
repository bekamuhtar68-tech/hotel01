import React from 'react';
import { BrowserRouter as Router, Routes, Route, Link } from 'react-router-dom';
import Home from './pages/Home';
import Catalog from './pages/Catalog';
import Profile from './pages/Profile';
import './App.css';

function App() {
  return (
    <Router>
      <nav>
        <div className="logo">NEO_STATE</div>
        <div className="nav-links">
          <Link to="/">ГЛАВНАЯ</Link>
          <Link to="/catalog">КАТАЛОГ</Link>
          <Link to="/profile">КАБИНЕТ</Link>
        </div>
      </nav>
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/catalog" element={<Catalog />} />
        <Route path="/profile" element={<Profile />} />
      </Routes>
      <footer className="footer">
        <div className="footer-section">
          <div className="logo" style={{ marginBottom: '20px' }}>NEO_STATE</div>
          <p>Глобальная экосистема для поиска технологичного жилья по всему миру.</p>
        </div>
        <div className="footer-section">
          <h4>РЕСУРСЫ</h4>
          <p>Документация</p>
          <p>API</p>
        </div>
        <div className="footer-section">
          <h4>ПОДДЕРЖКА</h4>
          <p>Центр помощи</p>
          <p>Конфиденциальность</p>
        </div>
      </footer>
    </Router>
  );
}

export default App;