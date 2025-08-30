// src/pages/Services.jsx
import React from 'react';

const Services = () => {
  return (
    <section className="t-section" style={{ padding: '60px 20px' }}>
      <div className="t-container">
        <div className="t-col t-col_12 t-align_center">
          <h1>Klinika xizmatlari</h1>
          <p style={{ fontSize: '18px', maxWidth: '800px', margin: '0 auto' }}>
            Bizning klinikamiz sog‘ligingizni to‘liq tekshiruv va davolash uchun barcha asosiy yo‘nalishlarda xizmatlar ko‘rsatadi.
          </p>

          <div className="service-grid" style={{ marginTop: '40px', display: 'grid', gap: '20px', gridTemplateColumns: 'repeat(auto-fit, minmax(250px, 1fr))' }}>
            <div className="service-card">
              <h3>👩‍⚕️ Terapevt ko‘rigi</h3>
              <p>Umumiy salomatlikni baholovchi shifokor maslahatlari</p>
            </div>
            <div className="service-card">
              <h3>🧬 Laboratoriya tahlillari</h3>
              <p>Qon, siydik, DNK, gormon tahlillari va boshqalar</p>
            </div>
            <div className="service-card">
              <h3>🫀 Kardiologiya</h3>
              <p>EKG, ECHO, yurak ritmi monitoringi</p>
            </div>
            <div className="service-card">
              <h3>🧫 Onkologik screening</h3>
              <p>Erta bosqichdagi xavfli o‘sma turlari uchun tekshiruv</p>
            </div>
            <div className="service-card">
              <h3>🔬 Ginekologiya</h3>
              <p>Ayollar salomatligi uchun kompleks xizmatlar</p>
            </div>
            <div className="service-card">
              <h3>👨‍⚕️ Urologiya</h3>
              <p>Erkaklar salomatligi, prostata tekshiruvlari</p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Services;
