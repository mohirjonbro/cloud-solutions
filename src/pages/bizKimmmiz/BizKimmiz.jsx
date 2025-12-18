import React from 'react';
import './BizKimmiz.css';
import { Link } from 'react-router-dom';

const BizKimmiz = () => {
  return (
    <div className="biz-kimmiz-container">
      <header className="biz-kimmiz-header">
        <h1>BIZ KIMMIZ?</h1>
      </header>
      
      <main className="biz-kimmiz-content">
        <div className="company-title">
          <h2><span className="company-name">Cloud-Solutions</span> MChJ</h2>
          <p className="tagline">Biznes uchun maksimal dasturiy echimlar</p>
          <p className="sub-tagline">IT xizmatlarini yetkazib berish zanjirida ishonchli hamkor</p>
        </div>
        
        <div className="mission-statement">
          <div className="mission-icon">—</div>
          <div className="mission-content">
            <h3>Biznesingizni IT qaramligidan qutqaring!</h3>
            <p>Sizning noyob mahsulotingiz - abonent to'lovlarisiz va uzoq kutishsiz.</p>
          </div>
        </div>
        
        <div className="benefits-section">
          <div className="benefit-card">
            <div className="benefit-icon">*</div>
            <div className="benefit-content">
              <h4>Sizning mahsulotingiz, sizning qoidalaringiz.</h4>
              <p>Abonent to'lovlari yoki uzoq vaqt qayta ishlash yo'q!</p>
            </div>
          </div>
          
          <div className="benefit-card">
            <div className="benefit-icon">*</div>
            <div className="benefit-content">
              <h4>Biz bilan mahsulotingiz doimo sizning nazoratingiz ostida.</h4>
              <p>Biz eng yaxshi echimlarni ishlab chiqamiz, amalga oshiramiz va taklif qilamiz!</p>
            </div>
          </div>
        </div>
        
        <div className="cta-section">
          <div className="cta-content">
            <h3>O'z biznesingizni rivojlantiring</h3>
            <p>Zamonaviy dasturiy echimlar bilan biznes jarayonlaringizni optimallashtiring.</p>
            <div className="cta-buttons">
              

            <Link to="/xizmatlar">
              <button className="secondary-btn">Xizmatlarimiz</button>
            </Link>

            <Link to="/contact">
              <button className="primary-btn">Bog'lanish</button>
            </Link>
            </div>
          </div>
        </div>
      </main>
    </div>
  );
};

export default BizKimmiz;