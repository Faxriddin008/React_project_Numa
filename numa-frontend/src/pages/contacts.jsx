import React, { useState, useEffect } from 'react';
import "./pages_scss/contacts.scss";
import Location from './location';

const Contacts = () => {
  const [formData, setFormData] = useState({
    name: '',
    phone: '',
    region: ''
  });

  const [message, setMessage] = useState('');
  const [contactLinks, setContactLinks] = useState([]);
  const [bgImage, setBgImage] = useState(null); // id=4 fon rasmi
  const [cardBgImage, setCardBgImage] = useState(null); // id=5 kartalar foni

  // 📌 Backenddan kontakt linklarni olish
  useEffect(() => {
    fetch("http://127.0.0.1:8000/api/contact_title/")
      .then(res => res.json())
      .then(data => {
        setContactLinks(data);

        // id=4 → section foni
        const bgItem = data.find(item => item.id === 4);
        if (bgItem?.image) setBgImage(`http://127.0.0.1:8000${bgItem.image}`);

        // id=5 → kartochkalar foni
        const cardBg = data.find(item => item.id === 5);
        if (cardBg?.image) setCardBgImage(`http://127.0.0.1:8000${cardBg.image}`);
      })
      .catch(err => console.error("Xatolik:", err));
  }, []);

  const handleChange = (e) => {
    setFormData(prev => ({ ...prev, [e.target.name]: e.target.value }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setMessage('');

    // 📌 Backendga faqat raqamli phone yuborish
    const payload = {
      ...formData,
      phone: formData.phone.replace(/\D/g, '') // bo‘sh joylarni va boshqa belgilarni olib tashlash
    };

    try {
      const response = await fetch("http://127.0.0.1:8000/api/contact/", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(payload)
      });

      if (response.ok) {
        setMessage("Xabar yuborildi!");
        setFormData({ name: '', phone: '', region: '' });
      } else {
        const errorData = await response.json();
        console.log("Validation errors:", errorData);
        setMessage("Xatolik yuz berdi!");
      }
    } catch (error) {
      console.error("Tarmoq xatosi:", error);
      setMessage("Tarmoq bilan bog'liq xato!");
    }
  };

  return (
    <section 
      className={`contact_section ${bgImage ? "with-bg" : ""}`}
      style={bgImage ? { backgroundImage: `url(${bgImage})` } : {}}
    >
      <div className="contact_container">
        <h1 className="contact_title">Kontaktlar</h1>
        <div className='contact_cont_list'>
          {/* 📌 Backenddan kelgan linklarni chiqarish */}
          {contactLinks.map(item => (
            item.title && item.links ? (
              <a 
                key={item.id} 
                href={item.links} 
                className="contact_cards"
                style={cardBgImage ? {
                  backgroundImage: `url(${cardBgImage})`,
                  backgroundSize: "cover",
                  backgroundPosition: "center"
                } : {}}
                target="_blank" 
                rel="noopener noreferrer"
              >
                {item.title}
              </a>
            ) : null
          ))}

          {/* qo‘shimcha aloqa kartasi */}
          <a 
            href='tel:+998557777777' 
            className="contact_cards"
            style={cardBgImage ? {
              backgroundImage: `url(${cardBgImage})`,
              backgroundSize: "cover",
              backgroundPosition: "center"
            } : {}}
          >
            Aloqa uchun
          </a>
        </div>
      </div>

      <div className="contact_form">
        <h2 className="contact_form_title">Bizga xabar qoldiring</h2>

        <form className="cont_form grid gap-4" onSubmit={handleSubmit}>
          <input
            type="text"
            name="name"
            placeholder="Ismingizni kiriting"
            className="cont_form_input border px-4 py-2 rounded"
            required
            value={formData.name}
            onChange={handleChange}
          />

          <input
            type="tel"
            name="phone"
            placeholder="99 999 99 99"
            className="cont_form_input border px-4 py-2 rounded"
            required
            value={formData.phone}
            onChange={(e) => {
              let value = e.target.value.replace(/\D/g, "");
              if (value.length > 2 && value.length <= 5) value = value.replace(/(\d{2})(\d+)/, "$1 $2");
              else if (value.length > 5 && value.length <= 7) value = value.replace(/(\d{2})(\d{3})(\d+)/, "$1 $2 $3");
              else if (value.length > 7) value = value.replace(/(\d{2})(\d{3})(\d{2})(\d+)/, "$1 $2 $3 $4");
              setFormData({ ...formData, phone: value });
            }}
            maxLength={12}
          />

          <select
            name="region"
            className="cont_form_input border px-4 py-2 rounded"
            required
            value={formData.region}
            onChange={handleChange}
          >
            <option value="">Qaysi viloyatdan...</option>
            <option value="Toshkent shahar">Toshkent shahar</option>
            <option value="Toshkent">Toshkent</option>
            <option value="Samarqand">Samarqand</option>
            <option value="Farg'ona">Farg'ona</option>
            <option value="Andijon">Andijon</option>
            <option value="Namangan">Namangan</option>
            <option value="Buxoro">Buxoro</option>
            <option value="Xorazm">Xorazm</option>
            <option value="Navoiy">Navoiy</option>
            <option value="Qashqadaryo">Qashqadaryo</option>
            <option value="Surxondaryo">Surxondaryo</option>
            <option value="Jizzax">Jizzax</option>
            <option value="Sirdaryo">Sirdaryo</option>
            <option value="Qoraqalpog'iston">Qoraqalpog'iston</option>
          </select>

          <button
            type="submit"
            className="contact_button bg-blue-600 text-white py-2 px-6 rounded hover:bg-blue-700"
          >
            Yuborish
          </button>

          {message && <p className="text-green-600">{message}</p>}
        </form>
      </div>

      <Location />
    </section>
  );
};

export default Contacts;
