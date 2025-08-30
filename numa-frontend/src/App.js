
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import AppLayout from './layouts/AppLayout';
import Home from './pages/home';
import About from './pages/about';
import Services from './pages/services';
import Contacts from './pages/contacts';
import Checkup from './pages/checkup';
import News from './pages/news';
import Doctor from './pages/doctor';
import WorkHour from './pages/working_hours';
import CheckupBlood from './laboratory/checkup_blood';
import CheckupKids from './laboratory/chekup_kids';
import CheckupMan from './laboratory/checkup_man';
import CheckupWoman from './laboratory/chekup_woman';
import CheckupFamily from './laboratory/checkup_family';
import CheckupDeabets from './laboratory/checkup_deabets';
import CheckupSpring from './laboratory/checkup_spring';


import "slick-carousel/slick/slick.css"; 
import "slick-carousel/slick/slick-theme.css";




function App() {
  return (
    <Router>
      <Routes>
        <Route element={<AppLayout />}>
          <Route path="/" element={<Home />} />
          <Route path="/about" element={<About />} />
          <Route path="/services" element={<Services />} />
          <Route path="/contacts" element={<Contacts />} />
          <Route path="/Checkup" element={<Checkup />} />
          <Route path="/News" element={<News />} />
          <Route path="/Doctor" element={<Doctor />} />
          <Route path="/CheckupBlood" element={<CheckupBlood />} />
          <Route path="/CheckupKids" element={<CheckupKids />} />
          <Route path="/CheckupMan" element={<CheckupMan />} />
          <Route path="/CheckupWoman" element={<CheckupWoman />} />
          <Route path="/WorkHour" element={<WorkHour />} />
          <Route path="/CheckupFamily" element={<CheckupFamily />} />
          <Route path="/CheckupDeabets" element={<CheckupDeabets />} />
          <Route path="/CheckupSpring" element={<CheckupSpring />} />



          {/* Qo‘shimcha sahifalar */}
        </Route>
      </Routes>
    </Router>
  );
}

export default App;
