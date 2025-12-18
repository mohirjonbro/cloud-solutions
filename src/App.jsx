import React from 'react'
import { Routes, Route } from 'react-router-dom'
import Navbar from './components/navbar/Navabr' // Navabr -> Navbar deb tuzatish kerak
import Footer from './components/footer/Footer'
import Home from './pages/home/Home'
import BizKimmiz from './pages/bizKimmmiz/BizKimmiz'
import Mijozlar from './pages/Mijozlar/Mijozlar'
import Xizmatlar from './pages/xizmatlar/Xizmatlar'
import Portfolio from './pages/PORTFOLIO/Portfolio'
import Yechimlar from './pages/Yechimlar/Yechimlar'
import Loyihalar from './pages/Loyihalar/Loyihalar'
import Jamoa from './pages/Jamoa/Jamoa'
import Kontaktlar from './pages/Kontaktlar4/Kontaktlar'
import './App.css'

const App = () => {
  return (
    <div className="app-container">
      <Navbar />
      
      <main className="main-content">
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/bizkimmiz" element={<BizKimmiz />} />
          <Route path="/mijozlar" element={<Mijozlar />} />
          <Route path="/xizmatlar" element={<Xizmatlar />} />
          <Route path="/prtfolio" element={<Portfolio />} />
          <Route path="/yechim" element={<Yechimlar />} />
          <Route path="/loyha" element={<Loyihalar />} />
          <Route path="/jamoa" element={<Jamoa />} />
          <Route path="/contact" element={<Kontaktlar />} />
        </Routes>
      </main>
      
      <Footer />
    </div>
  )
}

export default App