// src/pages/MenCheckup50.jsx
import React from 'react';

const MenCheckup50 = () => {
  return (
    <section className="t-section" style={{ padding: '60px 20px' }}>
      <div className="t-container">
        <div className="t-col t-col_12 t-align_center">
          <h1>50 yoshdan oshgan erkaklar uchun Check-up</h1>
          <p style={{ fontSize: '18px', maxWidth: '800px', margin: '0 auto' }}>
            Sog‘ligingizni muntazam tekshirib boring. Ushbu check-up dastur yurak, prostata, qon aylanishi, va boshqa muhim tizimlarni tekshiradi.
          </p>

          <ul style={{ marginTop: '30px', textAlign: 'left', maxWidth: '600px', marginLeft: 'auto', marginRight: 'auto' }}>
            <li>🩺 Terapevt ko‘rigi</li>
            <li>🧪 To‘liq qon tahlili</li>
            <li>🫀 EKG (elektrokardiogramma)</li>
            <li>🧫 PSA testi (prostata tekshiruvi)</li>
            <li>🦴 Vitamin D darajasini aniqlash</li>
          </ul>

          <a href="/contacts" className="t-btn" style={{ marginTop: '30px', display: 'inline-block' }}>
            Qabulga yozilish
          </a>
        </div>
      </div>
    </section>
  );
};

export default MenCheckup50;
