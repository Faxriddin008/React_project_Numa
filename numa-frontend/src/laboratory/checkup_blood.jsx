import React, { useState, useEffect } from "react";
import "./lab_scss/checkup_blood.scss";
import { useNavigate } from "react-router-dom";

const API_URL = "http://127.0.0.1:8000/api/services/";
const BASE_URL = "http://127.0.0.1:8000";

const MensCheckup = () => {
  const [services, setServices] = useState([]);
  const [openIndex, setOpenIndex] = useState(null);

  useEffect(() => {
    fetch(API_URL)
      .then((res) => res.json())
      .then((data) => {
        const filtered = data.filter(
          (item) => item.id <= 22 || item.id === 144 || item.id === 148
        );
        setServices(filtered);
      })
      .catch((err) => console.error("Xatolik:", err));
  }, []);

  const toggleAccordion = (index) => {
    setOpenIndex(openIndex === index ? null : index);
  };

  if (services.length === 0) {
    return <p className="loading">Yuklanmoqda...</p>;
  }

  // Ma’lumotlarni ajratish
  const mainSection = services.find((s) => s.id === 1);
  const bgImage = services.find((s) => s.id === 144);
  const labDivBg = services.find((s) => s.id === 148);

  const caseStudies = services.filter((s) => s.id >= 2 && s.id <= 5);
  const conditions = services.filter((s) => s.id >= 6 && s.id <= 11);
  const analyses = services.filter((s) => s.id >= 12 && s.id <= 22);

  return (
    <div
      className="lab_wrapper"
      style={{
        backgroundImage: bgImage ? `url(${BASE_URL + bgImage.image})` : "none",
      }}
    >
      {/* Asosiy bo‘lim */}
      <section className="lab_section">
        <div className="lab_content">
          <div className="lab_div">
            <h1 className="checkup_title">{mainSection?.name}</h1>
            <p className="checkup_text">{mainSection?.text}</p>
            <a className="lab_link" href="/contacts">
              Ro'yhatdan o'tish
            </a>
          </div>

          {/* O‘ng tarafdagi rasm */}
          <div
            className="lab_div_foto"
            style={{
              backgroundImage: labDivBg ? `url(${BASE_URL + labDivBg.image})` : "none",
            }}
          >
            {mainSection?.image && (
              <img
                className="lab_foto"
                src={BASE_URL + mainSection.image}
                alt={mainSection.name}
              />
            )}
          </div>
        </div>
      </section>

      {/* Haqiqiy holatlar */}
      <section className="lab_section_two">
        <h2 className="lab_section_two_title">Haqiqiy holatlar</h2>
        {caseStudies.map((cs) => (
          <p key={cs.id} className="lab_section_two_text">
            {cs.text}
          </p>
        ))}
      </section>

      {/* Umumiy kasalliklar (Accordion) */}
      <section className="accordion">
        <h2 className="accordion_title">
          Tekshiruv zarurligini ko'rsatuvchi umumiy kasalliklar
        </h2>
        {conditions.map((cond, i) => (
          <div
            key={cond.id}
            className={`accordion-item ${openIndex === i ? "open" : ""}`}
          >
            <div
              className="accordion-header"
              onClick={() => toggleAccordion(i)}
            >
              <span>{cond.name}</span>
              <span className="symbol">{openIndex === i ? "–" : "+"}</span>
            </div>
            {openIndex === i && cond.text && (
              <ul className="accordion-content">
                <li>{cond.text}</li>
              </ul>
            )}
          </div>
        ))}
      </section>

      {/* Analizlar */}
      <section className="lab_three">
        <h2 className="lab_three_title">Analiz turlari</h2>
        {analyses.map((an) => (
          <div key={an.id} className="lab_three_content">
            {an.image && (
              <img
                className="lab_three_foto"
                src={BASE_URL + an.image}
                alt={an.name}
              />
            )}
            <p className="lab_three_text">
              {an.name} {an.text && ` – ${an.text}`}
            </p>
          </div>
        ))}
      </section>
    </div>
  );
};

export default MensCheckup;
