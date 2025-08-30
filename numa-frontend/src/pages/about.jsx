import React, { useEffect, useState } from "react";
import axios from "axios";
import "./pages_scss/about.scss";
import Location from "./location";

const API_URL = "http://127.0.0.1:8000/api/about/";
const IMAGE_BASE_URL = "http://127.0.0.1:8000";

const About = () => {
  const [sections, setSections] = useState([]);
  const [loading, setLoading] = useState(true);
  const [openIndex, setOpenIndex] = useState(null);
  const [sectionBg, setSectionBg] = useState(null);
  const [imageBg, setImageBg] = useState(null);

  useEffect(() => {
    const fetchData = async () => {
      try {
        const { data } = await axios.get(API_URL);
        setSections(data);

        // id=8 → section foni
        const bg8 = data.find((item) => item.id === 8);
        if (bg8?.image) setSectionBg(`${IMAGE_BASE_URL}${bg8.image}`);

        // id=9 → about_image foni
        const bg9 = data.find((item) => item.id === 9);
        if (bg9?.image) setImageBg(`${IMAGE_BASE_URL}${bg9.image}`);
      } catch (error) {
        console.error("Ma'lumotni olishda xatolik:", error);
      } finally {
        setLoading(false);
      }
    };

    fetchData();
  }, []);

  const toggle = (i) => {
    setOpenIndex(openIndex === i ? null : i);
  };

  if (loading) {
    return <p className="loading-text">Yuklanmoqda...</p>;
  }

  return (
    <section
      className="body_about"
      style={{
        backgroundImage: sectionBg ? `url(${sectionBg})` : "none",
        backgroundSize: "cover",
        backgroundPosition: "center",
      }}
    >
      {/* ✅ faqat id=1 va 2 chiqariladi */}
      {sections
        .filter((item) => item.id >= 1 && item.id <= 2)
        .map((item, index) => {
          const isEven = index % 2 === 0;
          return (
            <div
              key={item.id}
              className={`about_container ${!isEven ? "about_container_two" : ""}`}
            >
              {isEven ? (
                <>
                  <div className="body_about_cont">
                    <h1 className="body_about_title">{item.title}</h1>
                    <p className="about_text">{item.text}</p>
                  </div>
                  <div
                    className="about_image"
                    style={{
                      backgroundImage: imageBg ? `url(${imageBg})` : "none",
                      backgroundSize: "cover",
                      backgroundPosition: "center",
                    }}
                  >
                    {item.image && (
                      <img
                        src={`${IMAGE_BASE_URL}${item.image}`}
                        alt={item.title || "Biz haqimizda"}
                      />
                    )}
                  </div>
                </>
              ) : (
                <>
                  <div
                    className="about_image"
                    style={{
                      backgroundImage: imageBg ? `url(${imageBg})` : "none",
                      backgroundSize: "cover",
                      backgroundPosition: "center",
                    }}
                  >
                    {item.image && (
                      <img
                        src={`${IMAGE_BASE_URL}${item.image}`}
                        alt={item.title || "Biz haqimizda"}
                      />
                    )}
                  </div>
                  <div className="body_about_cont_two">
                    <h1 className="body_about_title">{item.title}</h1>
                    <p className="about_text">{item.text}</p>
                  </div>
                </>
              )}
            </div>
          );
        })}

      {/* ✅ Accordion faqat id=3 dan 7 gacha */}
      <div className="accordion">
        <h2 className="accordion_title">Bizning Afzalliklarimiz</h2>
        {sections
          .filter((cond) => cond.id >= 3 && cond.id <= 7)
          .map((cond, i) => (
            <div
              key={cond.id}
              className={`accordion-item ${openIndex === i ? "open" : ""}`}
            >
              <div className="accordion-header" onClick={() => toggle(i)}>
                <span>{cond.title}</span>
                <span className="symbol">{openIndex === i ? "–" : "+"}</span>
              </div>
              {openIndex === i && cond.text && (
                <ul className="accordion-content">
                  <li className="accordion_text">{cond.text}</li>
                </ul>
              )}
            </div>
          ))}
      </div>

      <Location />
    </section>
  );
};

export default About;
