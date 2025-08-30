// src/components/Footer.jsx
import React from "react";
import "../scss/footer.scss"; // SCSS fayl alohida pastda


const Footer = () => {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="site_footer">
      <div className="footer_container">
        <div className="footer_logo_section">
          <h2 className="footer_logo">Numa Diagnostics</h2>
          <p className="footer_desc">
            Zamonaviy texnologiyalar asosida diagnostika va sog‘liqni tiklash markazi.
          </p>
        </div>

        <div className="footer_cont">
          <h3 className="footer_cont_title">Bo‘limlar</h3>
          <ul className="footer_ul">
            <li ><a className="footer_link" href="/">Bosh sahifa</a></li>
            <li ><a className="footer_link" href="/about">Biz haqimizda</a></li>
            <li ><a className="footer_link" href="/doctor">Doctorlar</a></li>
            <li ><a className="footer_link" href="/checkup">Checkup</a></li>
            <li ><a className="footer_link" href="/contacts">Kontaktlar</a></li>
          </ul>
        </div>

        <div className="footer_contact">
          <h3 className="footer_cont_title">Kontakt</h3>
          <div className="footer_foo">
          <p className="footer_contact_text">Elbek ko‘chasi, 31-uy <br /> Zo‘r TV yonida, Toshkent</p>
          <p className="footer_contact_text"><a className="footer_contact_link social_link" href="tel:+998901234567">+998 55 777 77 77</a></p>
          <p className="footer_contact_text"><a className="footer_contact_link social_link" href="mailto:info@numa.uz">info@numa.uz</a></p>
          </div>
        </div>

        <div className="footer_social">
          <h3 className="footer_cont_title">Ijtimoiy tarmoqlar</h3>
          <div className="social_icons">
            <a className="social_link" href="https://www.instagram.com/numa.diagnostics?utm_source=ig_web_button_share_sheet&igsh=ZDNlZDc0MzIxNw=="> Telegram</a>
            <a className="social_link" href="https://www.instagram.com/numa.diagnostics?utm_source=ig_web_button_share_sheet&igsh=ZDNlZDc0MzIxNw=="> Instagram</a>
            <a className="social_link" href="https://www.instagram.com/numa.diagnostics?utm_source=ig_web_button_share_sheet&igsh=ZDNlZDc0MzIxNw=="> Facebook</a>
          </div>
        </div>
      </div>

      <div className="footer_bottom">
        <p>&copy; {currentYear} Numa Diagnostics. Barcha huquqlar himoyalangan.</p>
      </div>
    </footer>
  );
};

export default Footer;
