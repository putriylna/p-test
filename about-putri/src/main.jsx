import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
import Navbar from './components/Navbar.jsx';
import About from './components/About.jsx';
import Portfolio from './components/Portfolio.jsx';
import Footer from './components/Footer.jsx';
import useEffect from './components/useEffect.jsx';


createRoot(document.getElementById('root')).render(
  <StrictMode>
    <Navbar />
    <About /> 
    <Portfolio />
    <Footer />
    <useEffect />
  </StrictMode>,
)
