import React from 'react'
import './Footer.css'

const Footer = () => {
  return (
    <footer className="footer">
      <div className="footer-top">
        <div className="footer-logo">
          <h2>Cloud Solutions</h2>
        </div>
        
        <div className="footer-info">
          <div className="info-item">
            <span className="label">Manzil:</span>
            <span className="value">Qatortol ko'chasi 2, 23-uy<br />Toshkent sh.</span>
          </div>
          
          <div className="info-item">
            <span className="label">Telefon:</span>
            <span className="value">+998 90 351 7261</span>
          </div>
          
          <div className="info-item">
            <span className="label">Email:</span>
            <span className="value">info@cloud-solutions.uz</span>
          </div>
        </div>
      </div>
      
      <div className="footer-bottom">
        <p>Cloud Solutions ® 2024</p>
      </div>
    </footer>
  )
}

export default Footer