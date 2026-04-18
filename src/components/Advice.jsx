import React from 'react';
import './Advice.css';
import { LuBookOpen, LuCircleCheck, LuMessageCircle, LuMapPin, LuPhone, LuMessageSquare } from 'react-icons/lu';

const Advice = () => {
  return (
    <section className="advice" id="academy">
      <div className="container">
        <div className="advice-grid">
          <div className="advice-content">
            <h2 className="section-title">Nuestra Filosofía</h2>
            <p className="advice-description">
              Creemos en el **consumo consciente**. Más que una tienda, somos tus asesores personales para elevar tu experiencia con seguridad y conocimiento.
            </p>
            
            <ul className="advice-features">
              <li className="advice-feature">
                <div className="feature-icon">
                  <LuBookOpen size={24} />
                </div>
                <div className="feature-text">
                  <h3>Academia Dragon Pipe</h3>
                  <p>Aprende sobre el mantenimiento de tus piezas, técnicas de limpieza y las ventajas de la vaporización.</p>
                </div>
              </li>
              <li className="advice-feature">
                <div className="feature-icon">
                  <LuCircleCheck size={24} />
                </div>
                <div className="feature-text">
                  <h3>Calidad Garantizada</h3>
                  <p>Seleccionamos solo las mejores marcas del mercado, como RAW, Storz & Bickel y cristalería de alta resistencia.</p>
                </div>
              </li>
              <li className="advice-feature">
                <div className="feature-icon">
                  <LuMessageCircle size={24} />
                </div>
                <div className="feature-text">
                  <h3>Atención Personalizada</h3>
                  <p>¿No sabes por dónde empezar? Escríbenos directamente y te ayudaremos a elegir el equipo ideal para ti.</p>
                </div>
              </li>
            </ul>
            
            <button className="btn-primary">Consultar por WhatsApp</button>
          </div>
          
          <div className="advice-visual">
            <div className="advice-glass-panel glass-panel">
              <div className="glass-content">
                <h3 className="glass-title">Te Asesoramos</h3>
                <ul className="glass-contact">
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
                <div className="glass-badge">PREMIUM SHOP</div>
              </div>
            </div>
            <div className="smoke-animation"></div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Advice;
