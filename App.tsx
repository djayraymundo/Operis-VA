
import React, { useState, useEffect, useRef } from 'react';
import Header from './components/Header';
import HeroSection from './components/HeroSection';
import PromoSection from './components/PromoSection';
import ServicesSection from './components/ServicesSection';
import OperisAdvantageSection from './components/OperisAdvantageSection';
import ProcessSection from './components/ProcessSection';
import DelegationHubSection from './components/DelegationHubSection';
import IntegrationsSection from './components/IntegrationsSection';
import TestimonialsSection from './components/TestimonialsSection';
import FAQSection from './components/FAQSection';
import CareersSection from './components/CareersSection';
import ContactSection from './components/ContactSection';
import Footer from './components/Footer';
import Chatbot from './components/Chatbot';
import Cursor from './components/Cursor';
import Loader from './components/Loader';
import ParticleCanvas from './components/ParticleCanvas';

const PALETTES = {
  home: {
    blob1: 'bg-baby-blue/15',
    blob2: 'bg-french-bistre/10',
    blob3: 'bg-platinum/10',
    blob4: 'bg-baby-blue/15',
  },
  services: {
    blob1: 'bg-baby-blue/20',
    blob2: 'bg-platinum/15',
    blob3: 'bg-french-bistre/10',
    blob4: 'bg-baby-blue/15',
  },
  advantage: {
    blob1: 'bg-french-bistre/15',
    blob2: 'bg-platinum/15',
    blob3: 'bg-baby-blue/10',
    blob4: 'bg-french-bistre/10',
  },
  process: {
    blob1: 'bg-platinum/20',
    blob2: 'bg-french-bistre/10',
    blob3: 'bg-baby-blue/15',
    blob4: 'bg-platinum/15',
  },
  delegation: {
     blob1: 'bg-baby-blue/25',
     blob2: 'bg-french-bistre/15',
     blob3: 'bg-platinum/15',
     blob4: 'bg-baby-blue/20',
  },
  integrations: {
    blob1: 'bg-platinum/20',
    blob2: 'bg-baby-blue/15',
    blob3: 'bg-french-bistre/15',
    blob4: 'bg-platinum/10',
  },
  testimonials: {
    blob1: 'bg-french-bistre/20',
    blob2: 'bg-baby-blue/15',
    blob3: 'bg-platinum/20',
    blob4: 'bg-french-bistre/15',
  },
  faq: {
    blob1: 'bg-baby-blue/20',
    blob2: 'bg-platinum/10',
    blob3: 'bg-french-bistre/15',
    blob4: 'bg-baby-blue/10',
  },
  careers: {
    blob1: 'bg-platinum/25',
    blob2: 'bg-french-bistre/20',
    blob3: 'bg-baby-blue/15',
    blob4: 'bg-platinum/20',
  },
  contact: {
    blob1: 'bg-french-bistre/15',
    blob2: 'bg-baby-blue/10',
    blob3: 'bg-platinum/10',
    blob4: 'bg-french-bistre/20',
  },
};


function App() {
  const [isLoaded, setIsLoaded] = useState(false);
  const [showLoader, setShowLoader] = useState(true);
  const [activePalette, setActivePalette] = useState(PALETTES.home);

  const heroRef = useRef<HTMLElement>(null);
  const promoRef = useRef<HTMLElement>(null);
  const servicesRef = useRef<HTMLElement>(null);
  const advantageRef = useRef<HTMLElement>(null);
  const processRef = useRef<HTMLElement>(null);
  const integrationsRef = useRef<HTMLElement>(null);
  const delegationRef = useRef<HTMLElement>(null);
  const testimonialsRef = useRef<HTMLElement>(null);
  const faqRef = useRef<HTMLElement>(null);
  const careersRef = useRef<HTMLElement>(null);
  const contactRef = useRef<HTMLElement>(null);

  useEffect(() => {
    // Start fading in the main content after the loader's animations are complete
    const loadTimer = setTimeout(() => {
      setIsLoaded(true);
    }, 2500);

    // Remove the loader from the DOM after its fade-out animation is complete
    const removeLoaderTimer = setTimeout(() => {
      setShowLoader(false);
    }, 3000); // This matches the 2.5s delay + 0.5s duration of the loader's fade-out animation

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
            case 'advantage':
              setActivePalette(PALETTES.advantage);
              break;
            case 'process':
              setActivePalette(PALETTES.process);
              break;
            case 'delegation':
              setActivePalette(PALETTES.delegation);
              break;
            case 'integrations':
              setActivePalette(PALETTES.integrations);
              break;
            case 'testimonials':
              setActivePalette(PALETTES.testimonials);
              break;
            case 'faq':
              setActivePalette(PALETTES.faq);
              break;
            case 'careers':
              setActivePalette(PALETTES.careers);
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
      heroRef, promoRef, servicesRef, advantageRef, processRef, integrationsRef, 
      delegationRef, testimonialsRef, faqRef, careersRef, contactRef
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
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_80%_80%_at_20%_80%,rgba(7,24,57,0.6),transparent)]"></div>
        <ParticleCanvas />
        <div className={`absolute -top-[10rem] -left-[25rem] w-[50rem] h-[50rem] ${activePalette.blob1} rounded-full filter blur-3xl opacity-30 mix-blend-lighten transition-colors duration-1000 ease-in-out`}></div>
        <div className={`absolute top-[25vh] -right-[20rem] w-[60rem] h-[60rem] ${activePalette.blob2} rounded-full filter blur-3xl opacity-20 mix-blend-lighten transition-colors duration-1000 ease-in-out`}></div>
        <div className={`absolute bottom-[5rem] -left-[15rem] w-[45rem] h-[45rem] ${activePalette.blob3} rounded-full filter blur-3xl opacity-30 mix-blend-lighten transition-colors duration-1000 ease-in-out`}></div>
        <div className={`absolute -bottom-[15rem] -right-[15rem] w-[40rem] h-[40rem] ${activePalette.blob4} rounded-full filter blur-3xl opacity-25 mix-blend-lighten transition-colors duration-1000 ease-in-out`}></div>
      </div>

      <div 
        className="relative z-10 transition-opacity duration-1000 ease-out"
        style={{ 
          opacity: isLoaded ? 1 : 0, 
          visibility: isLoaded ? 'visible' : 'hidden' 
        }}
      >
        <Cursor />
        <Header />
        <main>
          <HeroSection ref={heroRef} />
          <PromoSection ref={promoRef} />
          <ServicesSection ref={servicesRef} />
          <OperisAdvantageSection ref={advantageRef} />
          <ProcessSection ref={processRef} />
          <DelegationHubSection ref={delegationRef} />
          <IntegrationsSection ref={integrationsRef} />
          <TestimonialsSection ref={testimonialsRef} />
          <FAQSection ref={faqRef} />
          <CareersSection ref={careersRef} />
          <ContactSection ref={contactRef} />
        </main>
        <Footer />
        <Chatbot />
      </div>
    </div>
  );
}

export default App;
