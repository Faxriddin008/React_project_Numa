import React, { useEffect, useState } from "react";
import Slider from "react-slick";
import "./pages_scss/doctorSlider.scss";
import foto_next from "../img/next.png";

// 👉 Tugma komponentlari
const NextArrow = ({ onClick }) => (
  <div className="custom-arrow next-arrow" onClick={onClick}>
    <img className="custom_arrow_img" src={foto_next} alt="next" />
  </div>
);

const PrevArrow = ({ onClick }) => (
  <div className="custom-arrow prev-arrow" onClick={onClick}>
    <img className="custom_arrow_img_two" src={foto_next} alt="prev" />
  </div>
);

const DoctorSlider = () => {
  const [doctors, setDoctors] = useState([]);
  const [sectionBg, setSectionBg] = useState(null); // umumiy fon (id=14)
  const [cardBg, setCardBg] = useState(null);       // hexagon fon (id=11)

  useEffect(() => {
    fetch("http://127.0.0.1:8000/api/doctors/")
      .then((res) => res.json())
      .then((data) => {
        // faqat kerakli doctorlarni chiqaramiz
        const filtered = data.filter((item) => item.id >= 1 && item.id <= 4);
        setDoctors(filtered);

        const bg14 = data.find((it) => it.id === 14);
        if (bg14?.image) setSectionBg(`http://127.0.0.1:8000${bg14.image}`);

        const bg11 = data.find((it) => it.id === 11);
        if (bg11?.image) setCardBg(`http://127.0.0.1:8000${bg11.image}`);
      })
      .catch((err) => console.error("Doctors fetch error:", err));
  }, []);

  const settings = {
    dots: false,
    infinite: true,
    autoplay: true,
    autoplaySpeed: 2500,
    speed: 600,
    slidesToShow: 3,
    slidesToScroll: 1,
    arrows: true,
    nextArrow: <NextArrow />,
    prevArrow: <PrevArrow />,
    responsive: [
      { breakpoint: 1024, settings: { slidesToShow: 2 } },
      { breakpoint: 768, settings: { slidesToShow: 1 } },
    ],
  };

  return (
    <section
      className="doctor_slider_section"
      style={{ backgroundImage: sectionBg ? `url(${sectionBg})` : "none" }}
    >
      <h2 className="doctor_slider_heading">SHIFOKORLAR</h2>

      <div className="doctor_slider_wrapper">
        <Slider {...settings} className="doctor_slider">
          {doctors.map((doc) => (
            <div
              key={doc.id}
              className="doctor_card"
              style={{ backgroundImage: cardBg ? `url(${cardBg})` : "none" }}
            >
              <img
                src={`http://127.0.0.1:8000${doc.image}`}
                alt={doc.name}
                className="doctor_img"
              />
              <div className="doctor_info">
                <h3 className="doctor_name">{doc.name}</h3>
                <p className="doctor_title">{doc.position}</p>
              </div>
            </div>
          ))}
        </Slider>
      </div>

      <div className="all_doctors_btn_wrapper">
        <a className="all_doctors_btn" href="/doctor">Barcha shifokorlar</a>
      </div>
    </section>
  );
};

export default DoctorSlider;
