import React from "react";
import "./Mijozlar.css";

const logos = [
  { name: "Hubbaby", src: "/logos/hubbaby.png" },
  { name: "Loddy", src: "/logos/loddy.png" },
  { name: "Lyuxgranit", src: "/logos/lyuxgranit.png" },
  { name: "Peksoo Tashkent", src: "/logos/peksoo.png" },
  { name: "Active", src: "/logos/active.png" },
  { name: "Rozmetov", src: "/logos/rozmetov.png" },
];

export default function Mijozlar() {
  return (
    <section className="clients">
      <div className="clients-container">
        <h2 className="clients-title">MIJOZLAR</h2>
        <span className="clients-line"></span>

        <div className="clients-logos">
          {logos.map((logo) => (
            <div className="client-logo" key={logo.name}>
              <img src={logo.src} alt={logo.name} />
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}