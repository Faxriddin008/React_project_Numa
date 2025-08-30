import React, { useEffect, useState } from "react";
import "./pages_scss/homeSlider.scss";

const API_URL = "http://127.0.0.1:8000/api/home/";
const BASE_URL = "http://127.0.0.1:8000";

const Slider = () => {
  const [slides, setSlides] = useState([]);
  const [currentIndex, setCurrentIndex] = useState(0);

  useEffect(() => {
    fetch(API_URL)
      .then((res) => res.json())
      .then((data) => {
        // faqat id 1–3 oralig‘idagilarni olish
        const filtered = data.filter((item) => item.id >= 1 && item.id <= 3);
        setSlides(filtered);
      })
      .catch((err) => console.error("Xatolik:", err));
  }, []);

  useEffect(() => {
    if (slides.length > 0) {
      const interval = setInterval(() => {
        setCurrentIndex((prevIndex) => (prevIndex + 1) % slides.length);
      }, 8000); // 8 sekund
      return () => clearInterval(interval);
    }
  }, [slides]);

  if (slides.length === 0) {
    return <p className="loading">Yuklanmoqda...</p>;
  }

  return (
    <div className="slider">
      {slides.map((slide, index) => (
        <div
          className={`slide ${index === currentIndex ? "active" : ""}`}
          key={slide.id}
        >
          <img
            src={BASE_URL + slide.image}
            alt={slide.title}
            className="slide-img"
          />
          <div className="slide-content">
            <h1 className="slide_title">{slide.title}</h1>
            <p className="slide_text">{slide.text}</p>
            <a className="slider_button" href="/contacts">
              Biz bilan bog'lanish
            </a>
          </div>
        </div>
      ))}
    </div>
  );
};

export default Slider;
