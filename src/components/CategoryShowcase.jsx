import React from 'react';
import './CategoryShowcase.css';

const categories = [
  {
    id: 'bongs',
    title: 'Bongs & Pipas',
    description: 'Cristalería premium para una experiencia pura y suave.',
    image: 'https://images.unsplash.com/photo-1596525381831-29e2c6cb51dc?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80' // Placeholder
  },
  {
    id: 'vapes',
    title: 'Dry Herb Vapes',
    description: 'Tecnología avanzada para extracción sin combustión.',
    image: 'https://images.unsplash.com/photo-1628198622158-b63690d7963d?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80' // Placeholder
  },
  {
    id: 'raw',
    title: 'RAW Merch',
    description: 'Papeles, bandejas y accesorios oficiales de la mejor marca.',
    image: 'https://images.unsplash.com/photo-1596525381845-66236b8e217f?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80' // Placeholder
  }
];

const CategoryShowcase = () => {
  return (
    <section className="showcase" id="shop">
      <div className="container">
        <div className="showcase-header">
          <h2 className="section-title">LA COLECCIÓN</h2>
          <p className="section-subtitle">Seleccionado meticulosamente para los conocedores.</p>
        </div>
        
        <div className="category-grid">
          {categories.map((cat) => (
            <div className="category-card" key={cat.id}>
              <div className="card-image-wrapper">
                <img src={cat.image} alt={cat.title} className="card-image" />
                <div className="card-overlay"></div>
              </div>
              <div className="card-content">
                <h3>{cat.title}</h3>
                <p>{cat.description}</p>
                <button className="btn-tertiary">Ver Productos</button>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default CategoryShowcase;
