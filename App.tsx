
import React, { useState, useEffect } from 'react';
import Header from './components/Header';
import HeroSection from './components/HeroSection';
import PromoSection from './components/PromoSection';
import ServicesSection from './components/ServicesSection';
import ProcessSection from './components/ProcessSection';
import DelegationHubSection from './components/DelegationHubSection';
import IntegrationsSection from './components/IntegrationsSection';
import TestimonialsSection from './components/TestimonialsSection';
import FAQSection from './components/FAQSection';
import ContactSection from './components/ContactSection';
import Footer from './components/Footer';
import Chatbot from './components/Chatbot';
import Cursor from './components/Cursor';
import Loader from './components/Loader';
import ParticleCanvas from './components/ParticleCanvas';

function App() {
  const [isLoaded, setIsLoaded] = useState(false);
  const [showLoader, setShowLoader] = useState(true);

  useEffect(() => {
    // Start fading in the main content after the loader's fill animation is complete
    const loadTimer = setTimeout(() => {
      setIsLoaded(true);
    }, 1500);

    // Remove the loader from the DOM after its fade-out animation is complete
    const removeLoaderTimer = setTimeout(() => {
      setShowLoader(false);
    }, 2000); // This matches the 1.5s delay + 0.5s duration of the loader's fade-out animation

    return () => {
      clearTimeout(loadTimer);
      clearTimeout(removeLoaderTimer);
    };
  }, []);


  return (
    <div className="relative bg-ocean-dark">
      {showLoader && <Loader />}
      
      {/* Background Animations */}
      <div className="absolute top-0 left-0 w-full h-[150vh] z-0 overflow-hidden pointer-events-none">
        <ParticleCanvas />
        <div className="absolute top-[50vh] left-1/2 w-72 h-72 md:w-[500px] md:h-[500px] -translate-x-1/2 -translate-y-1/2">
          <div className="w-full h-full bg-purple-600/20 rounded-full animate-blob filter blur-3xl opacity-40"></div>
          <div className="absolute inset-0 bg-ocean-blue-800/15 rounded-full animate-blob [animation-delay:-3s] filter blur-3xl opacity-40 mix-blend-lighten"></div>
          <div className="absolute inset-0 bg-teal-500/15 rounded-full animate-blob [animation-delay:-1.5s] filter blur-3xl opacity-40 mix-blend-lighten"></div>
        </div>
      </div>

      <div className={`relative z-10 transition-opacity duration-1000 ease-out ${isLoaded ? 'opacity-100' : 'opacity-0'}`}>
        <Cursor />
        <Header />
        <main>
          <HeroSection />
          <PromoSection />
          <ServicesSection />
          <ProcessSection />
          <DelegationHubSection />
          <IntegrationsSection />
          <TestimonialsSection />
          <FAQSection />
          <ContactSection />
        </main>
        <Footer />
        <Chatbot />
      </div>
    </div>
  );
}

export default App;
