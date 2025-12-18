import React from "react";
import "./Kontaktlar.css";

const Kontaktlar = () => {
  return (
    <div className="contact-page">
      <h2 className="title">KONTAKTLAR</h2>

      {/* Map */}
      <div className="map-box">
        <iframe
          title="map"
          src="https://www.google.com/maps?q=Tashkent&output=embed"
          loading="lazy"
        />
      </div>

      {/* Info cards */}
      <div className="info-grid">
        <div className="info-card">📍 Manzil: Tashkent</div>
        <div className="info-card">📞 Telefon: +998 90 000 00 00</div>
        <div className="info-card">💬 Telegram: @example</div>
        <div className="info-card">📧 Email: info@mail.com</div>
      </div>

      {/* Contact form */}
      <form className="contact-form">
        <h3>Обратная связь</h3>
        <input type="text" placeholder="Ism" />
        <input type="email" placeholder="Email" />
        <input type="tel" placeholder="Telefon" />
        <textarea placeholder="Xabar"></textarea>
        <button type="submit">Yuborish</button>
      </form>
    </div>
  );
};

export default Kontaktlar;
