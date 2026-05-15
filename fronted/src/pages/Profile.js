import React from 'react';

export default function Profile() {
  return (
    <div className="container">
      <div style={{display: 'grid', gridTemplateColumns: '300px 1fr', gap: '40px'}}>
        <div style={{background: 'rgba(255,255,255,0.03)', padding: '30px', borderRadius: '24px', border: '1px solid rgba(255,255,255,0.1)'}}>
          <div style={{width: '100px', height: '100px', borderRadius: '50%', background: '#4f46e5', margin: '0 auto 20px'}}></div>
          <h3 style={{textAlign: 'center'}}>Тестовый Пользователь</h3>
          <p style={{textAlign: 'center', color: '#94a3b8', fontSize: '12px', marginBottom: '30px'}}>ID: 482930</p>
          <div style={{display: 'flex', flexDirection: 'column', gap: '10px'}}>
            <button className="btn-search">Профиль</button>
            <button className="btn-search" style={{background: 'transparent', border: '1px solid rgba(255,255,255,0.1)'}}>Бронирования</button>
            <button className="btn-search" style={{background: 'transparent', color: '#ef4444'}}>Выйти</button>
          </div>
        </div>
        <div style={{display: 'flex', flexDirection: 'column', gap: '30px'}}>
          <div style={{display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '20px'}}>
            <div style={{padding: '25px', background: 'rgba(255,255,255,0.03)', borderRadius: '20px', border: '1px solid rgba(255,255,255,0.05)'}}>
              <p style={{color: '#94a3b8', fontSize: '12px'}}>EMAIL</p>
              <p style={{fontSize: '18px', fontWeight: '600'}}>user@example.com</p>
            </div>
            <div style={{padding: '25px', background: 'rgba(255,255,255,0.03)', borderRadius: '20px', border: '1px solid rgba(255,255,255,0.05)'}}>
              <p style={{color: '#94a3b8', fontSize: '12px'}}>ТЕЛЕФОН</p>
              <p style={{fontSize: '18px', fontWeight: '600'}}>+7 (777) 000-00-00</p>
            </div>
          </div>
          <div style={{padding: '30px', background: 'rgba(255,255,255,0.03)', borderRadius: '20px', border: '1px solid rgba(255,255,255,0.05)'}}>
            <h3 style={{marginBottom: '20px'}}>Бонусные баллы</h3>
            <div style={{fontSize: '42px', fontWeight: '800', color: '#4f46e5'}}>500</div>
          </div>
        </div>
      </div>
    </div>
  );
}