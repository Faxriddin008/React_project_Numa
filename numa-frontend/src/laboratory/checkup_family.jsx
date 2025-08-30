import React, { useState, useEffect } from "react";
import "./lab_scss/checkup_family.scss";

const API_URL = "http://127.0.0.1:8000/api/services/";
const BASE_URL = "http://127.0.0.1:8000";

const FamilyCheckup = () => {
  const [services, setServices] = useState([]);
  const [openIndex, setOpenIndex] = useState(null);

  useEffect(() => {
    fetch(API_URL)
      .then((res) => res.json())
      .then((data) => {
        const filtered = data.filter((item) => item.id >= 44 && item.id <= 148);
        setServices(filtered);
      })
      .catch((err) => console.error("Xatolik:", err));
  }, []);

  const toggleAccordion = (id) => {
    setOpenIndex(openIndex === id ? null : id);
  };

  if (services.length === 0) {
    return <p className="loading">Yuklanmoqda...</p>;
  }

  // Ma’lumotlarni ajratish
  const mainSection = services[0];
  const bgImage = services.find((s) => s.id === 147); // orqa fon
  const divBg = services.find((s) => s.id === 148);   // div fon

  const caseStudies = services.slice(1, 5);
  const conditions = services.slice(5, 11);
  const analyses = services.slice(11, 23);

  return (
    <div
      className="family_wrapper"
      style={{
        backgroundImage: bgImage ? `url(${BASE_URL + bgImage.image})` : "none",
      }}
    >
      {/* Asosiy bo‘lim */}
      <div className="family_section">
        <div className="family_content">
          <div className="family_div">
            <h1 className="checkup_title">{mainSection.name}</h1>
            <p className="checkup_text">{mainSection.text}</p>
            <a className="family_link" href="/contacts">
          Ro'yhatdan o'tish
        </a>
          </div>
          <div
            className="img_foto_family"
            style={{
              backgroundImage: divBg ? `url(${BASE_URL + divBg.image})` : "none",
            }}
          >
            {mainSection.image && (
              <img
                src={BASE_URL + mainSection.image}
                alt={mainSection.name}
              />
            )}
          </div>
        </div>
      </div>

      {/* Haqiqiy holatlar */}
      <div className="family_section_two">
        <h2 className="family_section_two_title">Haqiqiy holatlar</h2>
        {caseStudies.map((cs) => (
          <p key={cs.id} className="family_section_two_text">
            {cs.text}
          </p>
        ))}
        
      </div>

      {/* Umumiy kasalliklar */}
      <div className="family_accordion">
        <h2 className="family_accordion_title">
          Tekshiruv zarurligini ko'rsatuvchi umumiy kasalliklar
        </h2>
        {conditions.map((cond) => (
          <div
            key={cond.id}
            className={`family_accordion_item ${openIndex === cond.id ? "open" : ""}`}
          >
            <div
              className="family_accordion_header"
              onClick={() => toggleAccordion(cond.id)}
            >
              <span>{cond.name}</span>
              <span className="symbol">{openIndex === cond.id ? "–" : "+"}</span>
            </div>
            {openIndex === cond.id && cond.text && (
              <ul className="family_accordion_content">
                <li>{cond.text}</li>
              </ul>
            )}
          </div>
        ))}
      </div>

      {/* Analizlar */}
      <div className="family_three">
        <h2 className="family_three_title">Analiz turlari</h2>
        {analyses.map((an) => (
          <div key={an.id} className="family_three_content">
            {an.image && (
              <img
                className="family_three_foto"
                src={BASE_URL + an.image}
                alt={an.name}
              />
            )}
            <p className="family_three_text">
              {an.name} {an.text && ` – ${an.text}`}
            </p>
          </div>
        ))}
      </div>
    </div>
  );
};

export default FamilyCheckup;
