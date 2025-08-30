import React, { useState, useEffect } from "react";
import "./lab_scss/checkup_man.scss";

const API_URL = "http://127.0.0.1:8000/api/services/";
const BASE_URL = "http://127.0.0.1:8000";

const MensCheckup = () => {
  const [services, setServices] = useState([]);
  const [openIndex, setOpenIndex] = useState(null);

  useEffect(() => {
    fetch(API_URL)
      .then((res) => res.json())
      .then((data) => {
        // Faqat 23–43 oralig‘idagilar
        const filtered = data.filter((item) => item.id >= 23 && item.id <= 148);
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
  const mainSection = services.find((s) => s.id === 23);
  const bgImage = services.find((s) => s.id === 145);
  const labDivBg = services.find((s) => s.id === 148);

  const caseStudies = services.filter((s) => s.id >= 24 && s.id <= 27);
  const conditions = services.filter((s) => s.id >= 28 && s.id <= 33);
  const analyses = services.filter((s) => s.id >= 34 && s.id <= 43);

  return (
    <div
      className="man_wrapper"
      style={{
        backgroundImage: bgImage ? `url(${BASE_URL + bgImage.image})` : "none",
      }}
    >
      {/* Asosiy bo‘lim */}
      <section className="man_section">
        <div className="man_content">
          <div className="man_div">
            <h1 className="man_title">{mainSection?.name}</h1>
            <p className="man_text">{mainSection?.text}</p>
            <a className="man_link" href="/contacts">
              Ro'yhatdan o'tish
            </a>
          </div>

          <div
            className="man_div_foto"
            style={{
              backgroundImage: labDivBg ? `url(${BASE_URL + labDivBg.image})` : "none",
            }}
          >
            {mainSection?.image && (
              <img
                className="man_foto"
                src={BASE_URL + mainSection.image}
                alt={mainSection.name}
              />
            )}
          </div>
        </div>
      </section>

      {/* Haqiqiy holatlar */}
      <section className="man_section_two">
        <h2 className="man_section_two_title">Haqiqiy holatlar</h2>
        {caseStudies.map((cs) => (
          <p key={cs.id} className="man_section_two_text">
            {cs.text}
          </p>
        ))}
      </section>

      {/* Umumiy kasalliklar */}
      <section className="man_accordion">
        <h2 className="man_accordion_title">
          Tekshiruv zarurligini ko'rsatuvchi umumiy kasalliklar
        </h2>
        {conditions.map((cond) => (
          <div
            key={cond.id}
            className={`man_accordion_item ${openIndex === cond.id ? "open" : ""}`}
          >
            <div
              className="man_accordion_header"
              onClick={() => toggleAccordion(cond.id)}
            >
              <span>{cond.name}</span>
              <span className="man_symbol">
                {openIndex === cond.id ? "–" : "+"}
              </span>
            </div>
            {openIndex === cond.id && cond.text && (
              <ul className="man_accordion_content show">
                <li>{cond.text}</li>
              </ul>
            )}
          </div>
        ))}
      </section>

      {/* Analizlar */}
      <section className="man_three">
        <h2 className="man_three_title">Analiz turlari</h2>
        {analyses.map((an) => (
          <div key={an.id} className="man_three_content">
            {an.image && (
              <img
                className="man_three_foto"
                src={BASE_URL + an.image}
                alt={an.name}
              />
            )}
            <p className="man_three_text">
              {an.name} {an.text && ` – ${an.text}`}
            </p>
          </div>
        ))}
      </section>
    </div>
  );
};

export default MensCheckup;
