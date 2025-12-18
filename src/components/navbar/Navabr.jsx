import React from 'react'
import './Navbar.css'
import img1 from '../../assets/logo.png'
import { Link } from 'react-router-dom'

const Navbar = () => {
  return (
    <div className='Nav'>
     <Link to="/">
      <div className="logo">
        <img src={img1} alt="logo" />

        
        <h1>Code Hero</h1>
      </div>
     </Link>

      <ul>
        <li>
          <Link to="/bizkimmiz">BIZ KIMMIZ?</Link>
        </li>

        <li>
          <Link to="/mijozlar">MIJOZLAR</Link>
        </li>

        <li>
          <Link to="/xizmatlar">XIZMATLAR</Link>
        </li>

        <li>
          <Link to="/prtfolio">PORTFOLIO</Link>
        </li>

        <li>
          <Link to="/yechim">YECHIMLAR</Link>
        </li>

        <li>
          <Link to="/loyha">LOYIHALAR</Link>
        </li>

        <li>
          <Link to="/jamoa">JAMOA</Link>
        </li>

        <li>
          <Link to="/contact">KONTACTLAR</Link>
        </li>
      </ul>

      <button className="lang-btn">UZ ▼</button>
    </div>
  )
}

export default Navbar
