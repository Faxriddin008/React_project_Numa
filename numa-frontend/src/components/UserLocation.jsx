// src/components/UserLocation.jsx
import React, { useState, useEffect } from "react";

const UserLocation = () => {
  const [location, setLocation] = useState(null);

  useEffect(() => {
    if (!navigator.geolocation) {
      alert("Geolocation qo‘llab-quvvatlanmaydi.");
      return;
    }

    navigator.geolocation.getCurrentPosition(
      (position) => {
        setLocation(position.coords);
      },
      (error) => {
        alert("Joylashuvni olishda xatolik.");
      }
    );
  }, []);

  return (
    <div>
      <h3>Joylashuvingiz:</h3>
      {location ? (
        <p>
          Latitude: {location.latitude}, Longitude: {location.longitude}
        </p>
      ) : (
        <p>Joylashuv olinmoqda...</p>
      )}
    </div>
  );
};

export default UserLocation;
