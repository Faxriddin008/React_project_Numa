import React from 'react';
import "./pages_scss/home.scss";
import Contacts from "./contacts.jsx";
import DoctorSlider from "./doctorSlider.jsx";
import HomeSlider from './homeSlider.jsx'
import ChekUp from './checkup.jsx'
import WorkHour from './working_hours.jsx'



const Home = () => {
  return (
    <section className="body_section">
      <HomeSlider/>
      <ChekUp/>
      <DoctorSlider/>
      <WorkHour/>
      <Contacts/>
    </section>
  );
};

export default Home;


