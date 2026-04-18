import React from 'react';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import CategoryShowcase from './components/CategoryShowcase';
import Advice from './components/Advice';
import Footer from './components/Footer';

function App() {
  return (
    <div className="app">
      <Navbar />
      <Hero />
      <CategoryShowcase />
      <Advice />
      <Footer />
    </div>
  );
}

export default App;
