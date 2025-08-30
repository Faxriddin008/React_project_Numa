// src/pages/News.jsx
import React from 'react';

const News = () => {
  return (
    <section className="t-section" style={{ padding: '60px 20px' }}>
      <div className="t-container">
        <div className="t-col t-col_12 t-align_center">
          <h1>Yangiliklar</h1>
          <div className="news-list" style={{ marginTop: '40px' }}>
            <div className="news-item" style={{ marginBottom: '30px' }}>
              <h3>🩺 Yangi xizmatlar: Kardio Check-up</h3>
              <p>
                Endi yurak kasalliklarini erta aniqlash uchun maxsus Check-up paketlar mavjud.
              </p>
            </div>

            <div className="news-item" style={{ marginBottom: '30px' }}>
              <h3>🧪 Laboratoriya imkoniyatlari kengaydi</h3>
              <p>
                Bizning klinikamizda endi DNK tahlillari ham amalga oshirilmoqda.
              </p>
            </div>

            <div className="news-item">
              <h3>📢 Ish vaqtlaridagi o‘zgarishlar</h3>
              <p>
                Yoz mavsumida klinika Dushanbadan Yakshanbagacha soat 9:00 dan 19:00 gacha ishlaydi.
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default News;
