import React from "react";
import "./Portfolio.css";

const projects = [
  { title: "Avitsenna", desc: "Pharm uchun tizimni joriy etish va konsalting", img: "/portfolio/avitsenna.jpg" },
  { title: "Alicafe", desc: "Distribusiya va ombor nazorati", img: "/portfolio/alicafe.jpg" },
  { title: "Sunlight Group", desc: "Sotuv hisobotlari tizimi", img: "/portfolio/sunlight.jpg" },
  { title: "Lovular", desc: "IT va biznes konsalting", img: "/portfolio/lovular.jpg" },
  { title: "Bayer", desc: "Avtomatlashtirish va BI", img: "/portfolio/bayer.jpg" },
  { title: "Rozmetov", desc: "Mahsulot monitoring tizimi", img: "/portfolio/rozmetov.jpg" },
  { title: "Koinoti nav", desc: "Veb-sayt va SEO", img: "/portfolio/koinoti.jpg" },
  { title: "Serena", desc: "Pharm konsalting", img: "/portfolio/serena.jpg" },
  { title: "Lay's", desc: "IT konsalting", img: "/portfolio/lays.jpg" },
];

export default function Portfolio() {
  return (
    <section className="portfolio">
      <div className="portfolio-container">
        <div className="portfolio-header">
          <h2>PORTFOLIO</h2>
          <span></span>
          <p>Haqiqiy misollarda biznes muammolarini qanday hal qilganimizni ko‘ring.</p>
          <button>Barchasi</button>
        </div>

        <div className="portfolio-grid">
          {projects.map((item, i) => (
            <div className="portfolio-card" key={i}>
              <img src={item.img} alt={item.title} />
              <div className="overlay">
                <h3>{item.title}</h3>
                <p>{item.desc}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}