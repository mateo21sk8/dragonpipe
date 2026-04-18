import React from 'react';
import './Hero.css';
import heroBg from '../assets/hero-bg.png';

const Hero = () => {
  return (
    <section className="hero">
      <div className="hero-background">
        <img src={heroBg} alt="Smoke background" className="hero-img" />
        <div className="hero-overlay"></div>
      </div>
      
      <div className="container hero-content">
        <div className="hero-text-content">
          <p className="hero-subtitle">Consumo Consciente</p>
          <h1 className="hero-title">
            ELEVA TU<br />
            <span className="text-gradient">EXPERIENCIA</span>
          </h1>
          <p className="hero-description">
            Parafernalia premium y accesorios 420. No somos solo una tienda, somos tu guía en el mundo del humo con asesoría personalizada en Quito.
          </p>
          <div className="hero-actions">
            <button className="btn-primary">Explorar Catálogo</button>
            <button className="btn-secondary">Saber Más</button>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Hero;
