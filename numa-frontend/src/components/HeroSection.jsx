// src/components/HeroSection.jsx
import React from 'react';

const HeroSection = () => {
  return (
    <section className="t-cover" id="hero">
      <div className="t-cover__carrier" style={{
        background: "url('https://static.tildacdn.one/tild6432-3030-4830-b965-326436303963/post.jpg') center center / cover no-repeat",
        height: "100vh"
      }}></div>
      
      <div className="t-container">
        <div className="t-col t-col_12 t-align_center">
          <div className="t-cover__wrapper" style={{ padding: "200px 0" }}>
            <h1 className="t-title">de factum</h1>
            <div className="t-descr">Klinika kattalar va bolalar uchun</div>
            <a href="/checkup.html" className="t-btn">
              <span className="t-btn__text">Check-up xizmatlar</span>
            </a>
          </div>
        </div>
      </div>
    </section>
  );
};

export default HeroSection;
