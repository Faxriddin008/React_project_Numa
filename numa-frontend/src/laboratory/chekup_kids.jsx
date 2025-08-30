import React, { useState, useEffect } from "react";
import "./lab_scss/checkup_kids.scss";

const API_URL = "http://127.0.0.1:8000/api/services/";
const BASE_URL = "http://127.0.0.1:8000";

const KidsCheckup = () => {
  const [services, setServices] = useState([]);
  const [openIndex, setOpenIndex] = useState(null);

  useEffect(() => {
    fetch(API_URL)
      .then((res) => res.json())
      .then((data) => {
        const filtered = data.filter(
          (item) =>
            (item.id >= 88 && item.id <= 122) || item.id === 145 || item.id === 148
        );
        setServices(filtered);
      })
      .catch((err) => console.error("API xatosi:", err));
  }, []);

  const toggle = (index) => {
    setOpenIndex(openIndex === index ? null : index);
  };

  if (services.length === 0) {
    return <p className="loading">Yuklanmoqda...</p>;
  }

  const mainSection = services[0];
  const caseStudies = services.slice(1, 5);
  const conditions = services.slice(5, 11);
  const analyses = services.slice(11, 19);

  const bgMain = services.find((s) => s.id === 145);
  const photoBg = services.find((s) => s.id === 148);

  return (
    <div
      className="kids_wrapper"
      style={{
        backgroundImage: bgMain ? `url(${BASE_URL + bgMain.image})` : "none",
      }}
    >
      {/* Asosiy bo‘lim */}
      <div className="kids_section">
        <div className="kids_content">
          <div className="kids_div">
            <h1 className="kids_title">{mainSection.name}</h1>
            <p className="kids_text">{mainSection.text}</p>
            <a className="kids_link" href="/contacts">
              Ro'yhatdan o'tish
            </a>
          </div>

          {mainSection.image && (
            <div
              className="kids_foto"
              style={{
                backgroundImage: photoBg ? `url(${BASE_URL + photoBg.image})` : "none",
              }}
            >
              <img 
                src={BASE_URL + mainSection.image}
                alt={mainSection.name}
              />
            </div>
          )}
        </div>
      </div>

      {/* Haqiqiy holatlar */}
      <div className="kids_section_two">
        <h2 className="kids_section_two_title">Haqiqiy holatlar</h2>
        {caseStudies.map((cs) => (
          <p key={cs.id} className="kids_section_two_text">
            {cs.text}
          </p>
        ))}
      </div>

      {/* Umumiy kasalliklar (accordion) */}
      <div className="kids_accordion">
        <h2 className="kids_accordion_title">
          Tekshiruv zarurligini ko'rsatuvchi umumiy kasalliklar
        </h2>
        {conditions.map((cond, i) => (
          <div
            key={cond.id}
            className={`kids_accordion_item ${openIndex === i ? "open" : ""}`}
          >
            <div className="kids_accordion_header" onClick={() => toggle(i)}>
              <span>{cond.name}</span>
              <span className="kids_symbol">{openIndex === i ? "–" : "+"}</span>
            </div>
            {openIndex === i && cond.text && (
              <ul className="kids_accordion_content">
                <li>{cond.text}</li>
              </ul>
            )}
          </div>
        ))}
      </div>

      {/* Analizlar */}
      <div className="kids_three">
        <h2 className="kids_three_title">Analiz turlari</h2>
        {analyses.map((an) => (
          <div key={an.id} className="kids_three_content">
            {an.image && (
              <img
                className="kids_three_foto"
                src={BASE_URL + an.image}
                alt={an.name}
              />
            )}
            <p className="kids_three_text">
              {an.name} {an.text && ` – ${an.text}`}
            </p>
          </div>
        ))}
      </div>
    </div>
  );
};

export default KidsCheckup;
