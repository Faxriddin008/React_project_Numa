import React, { useEffect, useState } from 'react';
import "./pages_scss/doctor.scss";

const ExamplePage = () => {
  const [doctors, setDoctors] = useState([]);
  const [services, setServices] = useState([]);
  const [cardBg, setCardBg] = useState(null); // id=11 uchun
  const [containerBg, setContainerBg] = useState(null); // id=12 uchun

  useEffect(() => {
    fetch("http://127.0.0.1:8000/api/doctors/")
      .then(res => res.json())
      .then(data => {
        // id <= 6 bo‘lsa shifokorlar
        const doctorList = data.filter(item => item.id <= 8);
        // id 7–10 bo‘lsa xizmatlar
        const serviceList = data.filter(item => item.id >= 9 && item.id <= 12);
        // id = 11 card foni
        const bgCard = data.find(item => item.id === 15);
        // id = 12 example_container foni
        const bgContainer = data.find(item => item.id === 16);

        setDoctors(doctorList);
        setServices(serviceList);

        if (bgCard && bgCard.image) {
          setCardBg(`http://127.0.0.1:8000${bgCard.image}`);
        }
        if (bgContainer && bgContainer.image) {
          setContainerBg(`http://127.0.0.1:8000${bgContainer.image}`);
        }
      })
      .catch(err => console.error("API error:", err));
  }, []);

  return (
    <div
      className="example_container"
      style={{
        backgroundImage: containerBg ? `url(${containerBg})` : "none",
        backgroundSize: "cover",
        backgroundPosition: "center",
      }}
    >

      {/* Shifokorlar bo‘limi */}
      <section className="doctor_section">
        <h1 className='doctor_title'>Shifokorlar</h1>
        <div className="doctor_inner">
          {doctors.map(doc => (
            <div
              key={doc.id}
              className="doctor_card"
              style={{
                backgroundImage: cardBg ? `url(${cardBg})` : "none",
                backgroundSize: "cover",
                backgroundPosition: "center",
              }}
            >
              <img
                className='card_img'
                src={`http://127.0.0.1:8000${doc.image}`}
                alt={doc.name}
              />
              <h1 className='card_title'>{doc.name}</h1>
              <h3 className="card_text">{doc.position}</h3>
            </div>
          ))}
        </div>
      </section>

      {/* Xizmatlar bo‘limi */}
      <section className="services_container">
        <h2 className='secvice_title'>Xizmatlar</h2>
        <ul className='service_list'>
          {services.map(service => (
            <li
              key={service.id}
              className='service_card'
              style={{
                backgroundImage: cardBg ? `url(${cardBg})` : "none",
                backgroundSize: "cover",
                backgroundPosition: "center",
              }}
            >
              <img
                className='service_uzi_img'
                src={`http://127.0.0.1:8000${service.image}`}
                alt={service.name}
              />
              <h3 className="secvice_card_title">{service.name}</h3>
              <p className="service_text">{service.position}</p>
            </li>
          ))}
        </ul>
      </section>

    </div>
  );
};

export default ExamplePage;
