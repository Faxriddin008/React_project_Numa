// src/pages/Checkup.jsx
import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import "./pages_scss/checkup.scss";

const API_SERVICES = "http://127.0.0.1:8000/api/checkup/";

const Checkup = () => {
  const navigate = useNavigate();
  const [services, setServices] = useState([]);

  useEffect(() => {
    const fetchData = async () => {
      try {
        const res = await fetch(API_SERVICES);

        if (!res.ok) {
          throw new Error("API dan noto‘g‘ri javob keldi");
        }

        const servicesData = await res.json();
        setServices(servicesData);
      } catch (err) {
        console.error("Ma'lumotlarni olishda xatolik:", err);
      }
    };

    fetchData();
  }, []);

  const handleMoreClick = (route) => {
    navigate(route);
  };

  // id=8 → sahifa background
  const backgroundService = services.find((item) => item.id === 8);

  // id=9 → kartochka background
  const cardBackgroundService = services.find((item) => item.id === 9);

  // faqat id=1–7 → kartochkalarda ko‘rsatish
  const filteredServices = services.filter((item) => item.id >= 1 && item.id <= 7);

  return (
    <section
      className="check_section"
      style={{
        backgroundImage: backgroundService
          ? `url(http://127.0.0.1:8000${backgroundService.image})`
          : "none",
        backgroundSize: "cover",
        backgroundPosition: "center",
      }}
    >
      <div className="check_container">
        <div className="check_cont">
          <h1 className='check_title'>Check-up paketlari</h1>
          <p className='chekc_text'>
            Siz uchun maxsus ishlab chiqilgan diagnostika paketlari sog‘ligingizni to‘liq nazorat qilish, 
            kasalliklarni erta aniqlash va profilaktika choralarini amalga oshirish imkonini beradi.
          </p>

          <div className='check_list'>
            {filteredServices.map((item) => (
              <div
                key={item.id}
                className="check_card"
                onClick={() => handleMoreClick(item.route)}
                style={{
                  cursor: 'pointer',
                  backgroundImage: cardBackgroundService
                    ? `url(http://127.0.0.1:8000${cardBackgroundService.image})`
                    : "none",
                  backgroundSize: "cover",
                  backgroundPosition: "center",
                }}
              >
                <img
                  className='check_foto'
                  src={`http://127.0.0.1:8000${item.image}`}
                  alt={item.title || "Checkup"}
                />
                <h3 className="check_card_title">{item.title || "No title"}</h3>
              </div>
            ))}
          </div>

          <div className="check_div">
            <a href="/contacts" className="check_button_link">
              Ro‘yxatdan o‘tish
            </a>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Checkup;
