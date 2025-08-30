import React, { useState, useEffect } from "react";
import "./lab_scss/checkup_spring.scss";

const API_URL = "http://127.0.0.1:8000/api/services/";
const BASE_URL = "http://127.0.0.1:8000";

const SpringCheckup = () => {
  const [services, setServices] = useState([]);
  const [openIndex, setOpenIndex] = useState(null);

  useEffect(() => {
    fetch(API_URL)
      .then((res) => res.json())
      .then((data) => {
        const filtered = data.filter((item) => item.id >= 67 && item.id <= 87 || item.id === 145 || item.id === 148);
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

  const mainSection = services.find((s) => s.id >= 67 && s.id <= 87) || services[0];
  const caseStudies = services.slice(1, 5);
  const conditions = services.slice(5, 10);
  const analyses = services.slice(10, 21);

  const bgMain = services.find((s) => s.id === 145);
  const photoBg = services.find((s) => s.id === 148);

  return (
    <div
      className="spring_wrapper"
      style={{
        backgroundImage: bgMain ? `url(${BASE_URL + bgMain.image})` : "none",
      }}
    >
      {/* Asosiy bo‘lim */}
      <div className="spring_section">
        <div className="spring_content">
          <div className="spring_div">
            <h1 className="spring_title">{mainSection.name}</h1>
            <p className="spring_text">{mainSection.text}</p>
            <a className="spring_link" href="/contacts">
              Ro'yhatdan o'tish
            </a>
          </div>

          {mainSection.image && (
            <div
              className="spring_foto"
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
      <div className="spring_section_two">
        <h2 className="spring_section_two_title">Haqiqiy holatlar</h2>
        {caseStudies.map((cs) => (
          <p key={cs.id} className="spring_section_two_text">
            {cs.text}
          </p>
        ))}
      </div>

      {/* Umumiy kasalliklar (accordion) */}
      <div className="spring_accordion">
        <h2 className="spring_accordion_title">
          Tekshiruv zarurligini ko'rsatuvchi umumiy kasalliklar
        </h2>
        {conditions.map((cond, i) => (
          <div
            key={cond.id}
            className={`spring_accordion_item ${openIndex === i ? "open" : ""}`}
          >
            <div
              className="spring_accordion_header"
              onClick={() => toggle(i)}
            >
              <span>{cond.name}</span>
              <span className="symbol">{openIndex === i ? "–" : "+"}</span>
            </div>
            {openIndex === i && cond.text && (
              <ul className="spring_accordion_content">
                <li>{cond.text}</li>
              </ul>
            )}
          </div>
        ))}
      </div>

      {/* Analizlar */}
      <div className="spring_three">
        <h2 className="spring_three_title">Analiz turlari</h2>
        {analyses.map((an) => (
          <div key={an.id} className="spring_three_content">
            {an.image && (
              <img
                className="spring_three_foto"
                src={BASE_URL + an.image}
                alt={an.name}
              />
            )}
            <p className="spring_three_text">
              {an.name} {an.text && ` – ${an.text}`}
            </p>
          </div>
        ))}
      </div>
    </div>
  );
};

export default SpringCheckup;
