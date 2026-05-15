import React from 'react';

const rooms = [
  { id: 1, name: 'Void Capsule', price: '12 500', img: 'https://images.unsplash.com/photo-1590490360182-c33d57733427?w=600' },
  { id: 2, name: 'Cloud Pavilion', price: '35 500', img: 'https://images.unsplash.com/photo-1512917774080-9991f1c4c750?w=600' },
  { id: 3, name: 'Deep Forest Cabin', price: '25 000', img: 'https://images.unsplash.com/photo-1449156001437-af504c6735bb?w=600' },
  { id: 4, name: 'Neon Loft', price: '50 000', img: 'https://images.unsplash.com/photo-1573333235954-6657e5446481?w=600' },
  { id: 5, name: 'Oceanic Sphere', price: '45 500', img: 'https://images.unsplash.com/photo-1445019980597-93fa8acb246c?w=600' },
  { id: 6, name: 'Mirage Suite', price: '28 000', img: 'https://images.unsplash.com/photo-1540518614846-7eded433c457?w=600' }
];

export default function Catalog() {
  return (
    <div className="container">
      <h2 style={{ marginBottom: '40px', fontSize: '32px' }}>Каталог номеров</h2>
      <div className="room-grid">
        {rooms.map(r => (
          <div key={r.id} className="room-card">
            <div className="room-thumb" style={{ backgroundImage: `url(${r.img})` }}></div>
            <div className="room-info">
              <h3>{r.name}</h3>
              <div className="price">{r.price} ₸ <span>/ сутки</span></div>
              <button className="btn-search" style={{ width: '100%', marginTop: '20px', padding: '12px' }}>Детали</button>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}