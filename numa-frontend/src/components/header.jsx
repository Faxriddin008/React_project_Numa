// src/components/Header.jsx
import React from 'react';

const Header = () => {
  return (
    <header className="t228">
      <div className="t228__maincontainer">
        <div className="t228__leftside">
          <a href="/">
            <img src="https://static.tildacdn.one/tild3736-3264-4863-b133-393761643035/favicon.ico" alt="Logo" height="40" />
          </a>
        </div>
        <nav className="t228__center">
          <ul>
            <li><a href="/about.html">Biz haqimizda</a></li>
            <li><a href="/checkup.html">Check-up</a></li>
            <li><a href="/contacts.html">Kontaktlar</a></li>
          </ul>
        </nav>
      </div>
    </header>
  );
};

export default Header;
