import React, { useState, useEffect } from 'react';
import { LuMenu, LuX, LuShoppingBag } from 'react-icons/lu';
import './Navbar.css';

const Navbar = () => {
  const [isScrolled, setIsScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 50);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <nav className={`navbar ${isScrolled ? 'scrolled' : ''}`}>
      <div className="navbar-container container">
        <div className="navbar-logo">
          DRAGON PIPE
        </div>
        
        <div className="navbar-links">
          <a href="#shop">Catálogo</a>
          <a href="#academy">Academia</a>
          <a href="#contact">Contacto</a>
        </div>
        
        <div className="navbar-actions">
          <button className="btn-secondary">Asesoría WhatsApp</button>
        </div>
      </div>
    </nav>
  );
};

export default Navbar;
