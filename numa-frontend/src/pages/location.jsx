// src/pages/Location.jsx
import React, { useEffect, useState } from 'react';
import axios from 'axios';
import "./pages_scss/location.scss";

const Location = () => {
  const [location, setLocation] = useState(null);

  useEffect(() => {
    axios.get("http://127.0.0.1:8000/api/about_location/about_location/")
      .then(response => {
        if (response.data.length > 0) {
          setLocation(response.data[0]);
        }
      })
      .catch(error => {
        console.error("Joylashuv ma'lumotini olishda xatolik:", error);
      });
  }, []);

  if (!location) {
    return <p>Joylashuv yuklanmoqda...</p>;
  }

  return (
    <section className="about_cont_location">
      <h2 className="location_title">{location.title}</h2>
      <div
        className='location_iframe'
        dangerouslySetInnerHTML={{ __html: location.map_iframe }}
      />
    </section>
  );
};

export default Location;
