import React from "react";
import "./Xizmatlar.css";

export default function Xizmatlar() {
  return (
    <section className="services">
      <div className="services-container">
        <h2 className="services-title">XIZMATLAR</h2>
        <span className="services-line"></span>

        <div className="services-grid">
          <div className="service-card">
            <h3>📊 Dasturiy ta'minotni amalga oshirish (integratsiya)</h3>
            <p>
              Biz dasturiy ta'minotni joriy etish va sozlashga yordam beramiz.
              Biznes jarayonlaringizni chuqur o‘rganib, ehtiyojingizga mos
              yechimlarni taklif qilamiz.
            </p>
            <ul>
              <li>CRM</li>
              <li>Warehouse system</li>
              <li>Replenishment + MRP</li>
            </ul>
            <button>Qo‘shimcha ma’lumot</button>
          </div>

          <div className="service-card">
            <h3>{`</>`} DT yaratish</h3>
            <p>
              Sizga mos dastur yo‘qmi? Muammo emas. Biz B2C/B2B sohalarida
              individual dasturiy ta'minotlar ishlab chiqamiz.
            </p>
            <ul>
              <li>CRM</li>
              <li>ERP</li>
              <li>BRM tizimlar</li>
              <li>Buxgalteriya va E-hujjat aylanishi</li>
            </ul>
            <button>Qo‘shimcha ma’lumot</button>
          </div>
        </div>
      </div>
    </section>
  );
}