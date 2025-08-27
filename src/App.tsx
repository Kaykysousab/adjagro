import React from 'react';
import Header from './components/Header';
import HeroSection from './components/HeroSection';
import ProductDescription from './components/ProductDescription';
import FeaturesGrid from './components/FeaturesGrid';
import SprayingSystem from './components/SprayingSystem';
import SpreadingSystem from './components/SpreadingSystem';
import ContactSection from './components/ContactSection';
import Footer from './components/Footer';

function App() {
  return (
    <div className="min-h-screen bg-black text-white overflow-x-hidden">
      <Header />
      <HeroSection />
      <ProductDescription />
      <FeaturesGrid />
      <SprayingSystem />
      <SpreadingSystem />
      <ContactSection />
      <Footer />
    </div>
  );
}

export default App;