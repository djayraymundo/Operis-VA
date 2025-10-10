
import React, { useState, useEffect, useRef } from 'react';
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

const PALETTES = {
  home: {
    blob1: 'bg-ocean-blue-700/25',
    blob2: 'bg-purple-600/15',
    blob3: 'bg-teal-500/20',
    blob4: 'bg-ocean-blue-500/20',
  },
  services: {
    blob1: 'bg-sky-700/25',
    blob2: 'bg-cyan-600/20',
    blob3: 'bg-indigo-500/15',
    blob4: 'bg-sky-500/25',
  },
  process: {
    blob1: 'bg-emerald-700/20',
    blob2: 'bg-teal-600/20',
    blob3: 'bg-green-500/15',
    blob4: 'bg-lime-500/20',
  },
  integrations: {
    blob1: 'bg-slate-800/25',
    blob2: 'bg-violet-600/20',
    blob3: 'bg-fuchsia-500/15',
    blob4: 'bg-indigo-500/20',
  },
  delegation: {
     blob1: 'bg-sky-800/25',
     blob2: 'bg-blue-600/20',
     blob3: 'bg-cyan-500/20',
     blob4: 'bg-sky-500/20',
  },
  testimonials: {
    blob1: 'bg-rose-700/20',
    blob2: 'bg-pink-600/15',
    blob3: 'bg-orange-500/20',
    blob4: 'bg-red-500/15',
  },
  contact: {
    blob1: 'bg-indigo-700/25',
    blob2: 'bg-purple-600/20',
    blob3: 'bg-blue-500/20',
    blob4: 'bg-violet-500/25',
  },
};


function App() {
  const [isLoaded, setIsLoaded] = useState(false);
  const [showLoader, setShowLoader] = useState(true);
  const [activePalette, setActivePalette] = useState(PALETTES.home);

  const heroRef = useRef<HTMLElement>(null);
  const promoRef = useRef<HTMLElement>(null);
  const servicesRef = useRef<HTMLElement>(null);
  const processRef = useRef<HTMLElement>(null);
  const integrationsRef = useRef<HTMLElement>(null);
  const delegationRef = useRef<HTMLElement>(null);
  const testimonialsRef = useRef<HTMLElement>(null);
  const faqRef = useRef<HTMLElement>(null);
  const contactRef = useRef<HTMLElement>(null);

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

  useEffect(() => {
    const observerCallback = (entries: IntersectionObserverEntry[]) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          const sectionId = entry.target.id;
          switch (sectionId) {
            case 'home':
            case 'promo':
              setActivePalette(PALETTES.home);
              break;
            case 'services':
              setActivePalette(PALETTES.services);
              break;
            case 'process':
              setActivePalette(PALETTES.process);
              break;
            case 'integrations':
              setActivePalette(PALETTES.integrations);
              break;
            case 'delegation':
              setActivePalette(PALETTES.delegation);
              break;
            case 'testimonials':
              setActivePalette(PALETTES.testimonials);
              break;
            case 'faq':
              setActivePalette(PALETTES.home);
              break;
            case 'contact':
              setActivePalette(PALETTES.contact);
              break;
            default:
              break;
          }
        }
      });
    };

    const observer = new IntersectionObserver(observerCallback, {
      root: null,
      rootMargin: '0px',
      threshold: 0.3,
    });

    const sections = [
      heroRef, promoRef, servicesRef, processRef, integrationsRef, 
      delegationRef, testimonialsRef, faqRef, contactRef
    ];
    
    sections.forEach(ref => {
      if (ref.current) {
        observer.observe(ref.current);
      }
    });

    return () => {
      sections.forEach(ref => {
        if (ref.current) {
          observer.unobserve(ref.current);
        }
      });
    };
  }, []);


  return (
    <div className="relative bg-black">
      {showLoader && <Loader />}
      
      {/* Background Animations */}
      <div className="fixed inset-0 z-0 overflow-hidden pointer-events-none">
        <ParticleCanvas />
        <div className={`absolute -top-[10rem] -left-[25rem] w-[50rem] h-[50rem] ${activePalette.blob1} rounded-full filter blur-3xl opacity-30 mix-blend-lighten transition-colors duration-1000 ease-in-out`}></div>
        <div className={`absolute top-[25vh] -right-[20rem] w-[60rem] h-[60rem] ${activePalette.blob2} rounded-full filter blur-3xl opacity-20 mix-blend-lighten transition-colors duration-1000 ease-in-out`}></div>
        <div className={`absolute bottom-[5rem] -left-[15rem] w-[45rem] h-[45rem] ${activePalette.blob3} rounded-full filter blur-3xl opacity-30 mix-blend-lighten transition-colors duration-1000 ease-in-out`}></div>
        <div className={`absolute -bottom-[15rem] -right-[15rem] w-[40rem] h-[40rem] ${activePalette.blob4} rounded-full filter blur-3xl opacity-25 mix-blend-lighten transition-colors duration-1000 ease-in-out`}></div>
      </div>

      <div className={`relative z-10 transition-opacity duration-1000 ease-out ${isLoaded ? 'opacity-100' : 'opacity-0'}`}>
        <Cursor />
        <Header />
        <main className="pb-80">
          <HeroSection ref={heroRef} />
          <PromoSection ref={promoRef} />
          <ServicesSection ref={servicesRef} />
          <ProcessSection ref={processRef} />
          <IntegrationsSection ref={integrationsRef} />
          <DelegationHubSection ref={delegationRef} />
          <TestimonialsSection ref={testimonialsRef} />
          <FAQSection ref={faqRef} />
          <ContactSection ref={contactRef} />
        </main>
        <Footer />
        <Chatbot />
      </div>
    </div>
  );
}

export default App;
