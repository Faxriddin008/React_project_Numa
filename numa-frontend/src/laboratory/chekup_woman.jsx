import React, { useState, useEffect } from "react";
import "./lab_scss/checkup_woman.scss";

const API_URL = "http://127.0.0.1:8000/api/services/";
const BASE_URL = "http://127.0.0.1:8000";

const WomanCheckup = () => {
  const [services, setServices] = useState([]);
  const [openIndex, setOpenIndex] = useState(null);

  useEffect(() => {
    fetch(API_URL)
      .then((res) => res.json())
      .then((data) => {
        const filtered = data.filter((item) => item.id >= 123 && item.id <= 143 || item.id === 146 || item.id === 148);
        setServices(filtered);
      })
      .catch((err) => console.error("Xatolik:", err));
  }, []);

  const toggle = (index) => {
    setOpenIndex(openIndex === index ? null : index);
  };

  if (services.length === 0) {
    return <p className="loading">Yuklanmoqda...</p>;
  }

  const mainSection = services.find((s) => s.id >= 123 && s.id <= 143) || services[0];
  const caseStudies = services.slice(1, 5);
  const conditions = services.slice(5, 11);
  const analyses = services.slice(11, 21);

  const bgMain = services.find((s) => s.id === 146);
  const photoBg = services.find((s) => s.id === 148);

  return (
    <div
      className="woman_wrapper"
      style={{
        backgroundImage: bgMain ? `url(${BASE_URL + bgMain.image})` : "none",
      }}
    >
      {/* Asosiy bo‘lim */}
      <div className="woman_section">
        <div className="woman_content">
          <div className="woman_div">
            <h1 className="woman_title">{mainSection.name}</h1>
            <p className="woman_text">{mainSection.text}</p>
            <a className="woman_link" href="/contacts">
          Ro'yhatdan o'tish
        </a>
          </div>
          {mainSection.image && (
            <div
              className="deabet_div_foto"
              style={{
                backgroundImage: photoBg ? `url(${BASE_URL + photoBg.image})` : "none",
              }}
            >
              <img className="woman_foto"
                src={BASE_URL + mainSection.image}
                alt={mainSection.name}
              />
            </div>
          )}
        </div>
      </div>

      {/* Haqiqiy holatlar */}
      <div className="woman_section_two">
        <h2 className="woman_section_two_title">Haqiqiy holatlar</h2>
        {caseStudies.map((cs) => (
          <p key={cs.id} className="woman_section_two_text">
            {cs.text}
          </p>
        ))}
        
      </div>

      {/* Umumiy kasalliklar (accordion) */}
      <div className="woman_accordion">
        <h2 className="woman_accordion_title">
          Tekshiruv zarurligini ko'rsatuvchi umumiy kasalliklar
        </h2>
        {conditions.map((cond, i) => (
          <div
            key={cond.id}
            className={`woman_accordion_item ${openIndex === i ? "open" : ""}`}
          >
            <div className="woman_accordion_header" onClick={() => toggle(i)}>
              <span>{cond.name}</span>
              <span className="woman_symbol">{openIndex === i ? "–" : "+"}</span>
            </div>
            {openIndex === i && cond.text && (
              <ul className="woman_accordion_content">
                <li>{cond.text}</li>
              </ul>
            )}
          </div>
        ))}
      </div>

      {/* Analizlar */}
      <div className="woman_three">
        <h2 className="woman_three_title">Analiz turlari</h2>
        {analyses.map((an) => (
          <div key={an.id} className="woman_three_content">
            {an.image && (
              <img
                className="woman_three_foto"
                src={BASE_URL + an.image}
                alt={an.name}
              />
            )}
            <p className="woman_three_text">
              {an.name} {an.text && ` – ${an.text}`}
            </p>
          </div>
        ))}
      </div>
    </div>
  );
};

export default WomanCheckup;
