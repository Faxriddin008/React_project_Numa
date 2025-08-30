// src/components/Navbar.jsx
import React from 'react';
import { Link } from 'react-router-dom';
import "../scss/navbar.scss";
import logo from '../img/numa_logo.png';
// import ToggleTheme from "./ToggleTheme";
const Navbar = () => {
  return (
    <header className="shadow bg-white fixed top-0 w-full z-50">
      <nav className="navbar">
      <div className="navbar_container">
        <div className="logo_container">
          <img className='navbar_logo' src={logo} alt="Logo" width={100} />
        <Link to="/" className="nav_logo_link">Numa Diagnostics</Link>
        </div>
        <nav className="flex gap-4 text-gray-700 font-medium navbar_links">
          {/* <ToggleTheme /> */}
          <a className='navbar_link' href="/">Bosh sahifa</a>
          <a className='navbar_link' href="/about">Biz haqimizda</a>
          <a className='navbar_link' href="/doctor">Doctor</a>
          <a className='navbar_link' href="/Checkup">Check-up</a>
          <a className='navbar_link' href="/contacts">Kontaktlar</a>

        </nav>
      </div>
      </nav>
    </header>
  );
};

export default Navbar;
