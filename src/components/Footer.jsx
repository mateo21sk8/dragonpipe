import React from 'react';
import { LuInstagram, LuMapPin, LuPhone, LuMessageSquare } from 'react-icons/lu';
import './Footer.css';

const Footer = () => {
  return (
    <footer className="footer" id="contact">
      <div className="container footer-grid">
        <div className="footer-brand">
          <h2 className="footer-logo">DRAGON PIPE</h2>
          <p className="footer-description">
            Elevando la experiencia 420 en Quito. Contenido educativo, asesoría personalizada y parafernalia premium.
          </p>
          <div className="footer-social">
            <a href="https://www.instagram.com/dragonpipecu/" target="_blank" rel="noopener noreferrer">
              <LuInstagram size={24} />
            </a>
            <a href="#" className="whatsapp-link">
              <LuMessageSquare size={24} />
            </a>
          </div>
        </div>
        
        <div className="footer-links">
          <h3>Navegación</h3>
          <ul>
            <li><a href="#shop">Catálogo</a></li>
            <li><a href="#academy">Academia</a></li>
            <li><a href="#contact">Contacto</a></li>
          </ul>
        </div>
        
        <div className="footer-contact">
          <h3>Contacto</h3>
          <ul>
            <li>
              <LuMapPin size={18} className="contact-icon" />
              <span>Av. de los Granados, Quito, Ecuador</span>
            </li>
            <li>
              <LuPhone size={18} className="contact-icon" />
              <span>096 907 4710</span>
            </li>
            <li>
              <LuMessageSquare size={18} className="contact-icon" />
              <span>Te asesoramos por DM o WhatsApp</span>
            </li>
          </ul>
        </div>
      </div>
      
      <div className="footer-bottom">
        <div className="container">
          <p>&copy; {new Date().getFullYear()} Dragon Pipe Smoke Shop. Quito, Ecuador. Todos los derechos reservados.</p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
