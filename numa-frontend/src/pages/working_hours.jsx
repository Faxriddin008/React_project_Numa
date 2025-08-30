// src/pages/Contacts.jsx
import React, { useEffect, useState } from "react";
import "./pages_scss/working_hours.scss";

const API_URL = "http://127.0.0.1:8000/api/home/";
const BASE_URL = "http://127.0.0.1:8000";

const WorkHour = () => {
  const [cards, setCards] = useState([]);
  const [sectionBg, setSectionBg] = useState(null);
  const [cardBg, setCardBg] = useState(null);

  useEffect(() => {
    fetch(API_URL)
      .then((res) => res.json())
      .then((data) => {
        // id=4-6 -> card contents
        const filtered = data.filter((item) => item.id >= 4 && item.id <= 6);
        setCards(filtered);

        // id=7 -> section background
        const bg7 = data.find((item) => item.id === 7);
        if (bg7?.image) setSectionBg(BASE_URL + bg7.image);

        // id=8 -> card background
        const bg8 = data.find((item) => item.id === 8);
        if (bg8?.image) setCardBg(BASE_URL + bg8.image);
      })
      .catch((err) => console.error("Xatolik:", err));
  }, []);

  if (cards.length === 0) {
    return <p className="loading">Yuklanmoqda...</p>;
  }

  return (
    <section
      className="contact_sections"
      style={{
        backgroundImage: sectionBg ? `url(${sectionBg})` : "none",
        backgroundSize: "cover",
        backgroundPosition: "center",
      }}
    >
      <div className="contact_cont_list">
        {cards.map((item) => (
          <div
            className="contact_card"
            key={item.id}
            style={{
              backgroundImage: cardBg ? `url(${cardBg})` : "none",
              backgroundSize: "cover",
              backgroundPosition: "center",
            }}
          >
            <h3 className="contact_card_title">{item.title}</h3>
            <p className="contact_text">{item.text}</p>
            {item.image && (
              <img
                src={BASE_URL + item.image}
                alt={item.title}
                className="contact_img"
              />
            )}
          </div>
        ))}
      </div>
    </section>
  );
};

export default WorkHour;
