import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';

export default function Home() {
  const [dateIn, setDateIn] = useState('');
  const [dateOut, setDateOut] = useState('');
  const navigate = useNavigate();

  const handleSearch = () => {
    if (!dateIn || !dateOut) {
      alert("Введите числа!");
      return;
    }
    if (new Date(dateIn) >= new Date(dateOut)) {
      alert("Дата выезда не может быть раньше даты заезда!");
      return;
    }
    navigate('/catalog');
  };

  return (
    <div className="container">
      <div className="booking-section">
        <h1 style={{fontSize: '48px', fontWeight: '800', marginBottom: '20px'}}>Роскошь в каждом мгновении</h1>
        <div className="booking-panel">
          <div className="input-group">
            <label>Заезд</label>
            <input type="date" onChange={(e) => setDateIn(e.target.value)} />
          </div>
          <div className="input-group">
            <label>Выезд</label>
            <input type="date" onChange={(e) => setDateOut(e.target.value)} />
          </div>
          <div className="input-group">
            <label>Гостей</label>
            <input type="number" defaultValue="1" min="1" />
          </div>
          <button className="btn-search" onClick={handleSearch}>Найти</button>
        </div>
      </div>

      <div style={{display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: '30px', marginTop: '60px'}}>
        <div className="feature-card">
          <h3 style={{color: '#4f46e5', marginBottom: '15px'}}>Fast Wi-Fi</h3>
          <p style={{color: '#94a3b8', fontSize: '14px'}}>Бесплатный высокоскоростной доступ на всей территории отеля.</p>
        </div>
        <div className="feature-card">
          <h3 style={{color: '#4f46e5', marginBottom: '15px'}}>24/7 Service</h3>
          <p style={{color: '#94a3b8', fontSize: '14px'}}>Наша команда готова помочь вам в любое время суток.</p>
        </div>
        <div className="feature-card">
          <h3 style={{color: '#4f46e5', marginBottom: '15px'}}>Premium SPA</h3>
          <p style={{color: '#94a3b8', fontSize: '14px'}}>Бассейн, сауна и массаж включены в стоимость проживания.</p>
        </div>
      </div>

      <div style={{marginTop: '80px', padding: '60px', background: 'linear-gradient(90deg, #4f46e5 0%, #7c3aed 100%)', borderRadius: '30px', textAlign: 'center'}}>
        <h2 style={{fontSize: '32px', marginBottom: '15px'}}>Лучший выбор в Найт СИТИ</h2>
        <p style={{maxWidth: '700px', margin: '0 auto', opacity: '0.9'}}>Мы гарантируем безупречный сервис, уют и безопасность для каждого гостя. Забронируйте отдых своей мечты уже сегодня.</p>
      </div>
    </div>
  );
}