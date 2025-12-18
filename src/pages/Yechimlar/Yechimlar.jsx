import React from "react";
import "./Yechimlar.css";

const items = [
  {
    title: "Ma'lumotlarni ko‘rib chiqish va tahlil qilish",
    list: [
      "Savdo hisobotlarini olish",
      "Ombordagi qoldiqni ko‘rish",
      "Aksiyalarni kuzatish",
      "Xodimlar faoliyatini tahlil qilish",
      "Daromadni nazorat qilish",
    ],
  },
  {
    title: "Xodimlarni boshqarish",
    list: [
      "Xodimlar ma'lumotlarini yagona bazada saqlash",
      "Davomatni kuzatish",
      "Samaradorlikni baholash (KPI)",
      "HR jarayonlarini avtomatlashtirish",
    ],
  },
  {
    title: "Sotishni boshqarish",
    list: [
      "Avtomatlashtirilgan savdo aylanishi",
      "Monitoring va hisobotlar",
      "Ofis va savdo jamoasini boshqarish",
    ],
  },
  {
    title: "Moliyaviy menejment",
    list: [
      "Kassa va to‘lovlarni boshqarish",
      "Xarajatlarni nazorat qilish",
      "Hisob-kitoblarni avtomatlashtirish",
    ],
  },
  {
    title: "Ombor hisobi",
    list: [
      "Mahsulotlarni markalash",
      "Saqlashni tashkil qilish",
      "Ichki logistikani boshqarish",
    ],
  },
  {
    title: "Inson omiliga qarshi kurash",
    list: [
      "Xatoliklarning oldini olish",
      "Shaffof nazorat",
      "Moliyaviy yo‘qotishlarni kamaytirish",
    ],
  },
];

export default function Yechimlar() {
  return (
    <section className="problems">
      <div className="problems-container">
        <h2>BIZ YECHADIGAN MUAMMOLAR</h2>
        <span className="line"></span>

        <div className="problems-grid">
          {items.map((item, i) => (
            <div className="problem-card" key={i}>
              <h3>{item.title}</h3>
              <ul>
                {item.list.map((li, idx) => (
                  <li key={idx}>{li}</li>
                ))}
              </ul>
              <button>Batafsil</button>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
