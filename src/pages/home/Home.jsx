import React from 'react'
import "./Home.css"

const Home = () => {
  return (
       <div className="hero">
        <div className="overlay">
        <p className="subtitle">
          KOMPANIYANGIZ EHTIYOJLARI UCHUN DASTURIY TA'MINOTNI JORIY ETISH,
          SOZLASH VA ISHLAB CHIQISH
        </p>

        <h1 className="title">BIZNESNI AVTOMATLASHTIRISH</h1>

        <div className="links">
          <a href="#">↳ 1C</a>
          <a href="#">↳ CRM/ERP SYSTEMS</a>
          <a href="#">↳ TMS</a>
          <a href="#">↳ WHAREHOUSE</a>
          <a href="#">↳ REPLENISHMENT + MRP SYSTEM</a>
        </div>

        <div className="middle-links">
          <a href="#">+ LOYIHALAR PORTFELI</a>
          <a href="#">+ SIZ UCHUN DASTURIY TA'MINOT</a>
        </div>
      </div>
    </div>
  )
}

export default Home
