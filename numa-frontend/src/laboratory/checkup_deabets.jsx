import React, { useState, useEffect } from "react";
import "./lab_scss/checkup_deabets.scss";

const API_URL = "http://127.0.0.1:8000/api/services/";
const BASE_URL = "http://127.0.0.1:8000";

const CheckupDiabetesStop = () => {
  const [services, setServices] = useState([]);
  const [openIndex, setOpenIndex] = useState(null);

  useEffect(() => {
    fetch(API_URL)
      .then((res) => res.json())
      .then((data) => {
        // Faqat 107–122 oralig‘idagilar
        const filtered = data.filter((item) => item.id >= 107 && item.id <= 148);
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
  const mainSection = services.find((s) => s.id === 107);
  const bgImage = services.find((s) => s.id === 144);
  const labDivBg = services.find((s) => s.id === 148);

  const caseStudies = services.filter((s) => s.id >= 108 && s.id <= 111);
  const conditions = services.filter((s) => s.id >= 112 && s.id <= 117);
  const analyses = services.filter((s) => s.id >= 118 && s.id <= 122);

  return (
    <div
      className="deabet_wrapper"
      style={{
        backgroundImage: bgImage ? `url(${BASE_URL + bgImage.image})` : "none",
      }}
    >
      {/* Asosiy bo‘lim */}
      <section className="deabet_section">
        <div className="deabet_content">
          <div className="deabet_div">
            <h1 className="deabet_title">{mainSection?.name}</h1>
            <p className="deabet_text">{mainSection?.text}</p>
            <a className="deabet_link" href="/contacts">
              Ro'yhatdan o'tish
            </a>
          </div>

          <div
            className="deabet_div_foto"
            style={{
              backgroundImage: labDivBg ? `url(${BASE_URL + labDivBg.image})` : "none",
            }}
          >
            {mainSection?.image && (
              <img
                className="deabet_foto"
                src={BASE_URL + mainSection.image}
                alt={mainSection.name}
              />
            )}
          </div>
        </div>
      </section>

      {/* Haqiqiy holatlar */}
      <section className="deabet_section_two">
        <h2 className="deabet_section_two_title">Haqiqiy holatlar</h2>
        {caseStudies.map((cs) => (
          <p key={cs.id} className="deabet_section_two_text">
            {cs.text}
          </p>
        ))}
      </section>

      {/* Umumiy kasalliklar */}
      <section className="deabet_accordion">
        <h2 className="deabet_accordion_title">
          Tekshiruv zarurligini ko'rsatuvchi umumiy kasalliklar
        </h2>
        {conditions.map((cond) => (
          <div
            key={cond.id}
            className={`deabet_accordion_item ${openIndex === cond.id ? "open" : ""}`}
          >
            <div
              className="deabet_accordion_header"
              onClick={() => toggleAccordion(cond.id)}
            >
              <span>{cond.name}</span>
              <span className="deabet_symbol">
                {openIndex === cond.id ? "–" : "+"}
              </span>
            </div>
            {openIndex === cond.id && cond.text && (
              <ul className="deabet_accordion_content show">
                <li>{cond.text}</li>
              </ul>
            )}
          </div>
        ))}
      </section>

      {/* Analizlar */}
      <section className="deabet_three">
        <h2 className="deabet_three_title">Analiz turlari</h2>
        {analyses.map((an) => (
          <div key={an.id} className="deabet_three_content">
            {an.image && (
              <img
                className="deabet_three_foto"
                src={BASE_URL + an.image}
                alt={an.name}
              />
            )}
            <p className="deabet_three_text">
              {an.name} {an.text && ` – ${an.text}`}
            </p>
          </div>
        ))}
      </section>
    </div>
  );
};

export default CheckupDiabetesStop;
