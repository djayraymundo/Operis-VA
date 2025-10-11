
import React, { useState, useEffect, useRef } from 'react';
import { BrowserRouter, Routes, Route } from 'react-router-dom';
import BookingForm from './components/BookingForm';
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
  process: {
    blob1: 'bg-french-bistre/15',
    blob2: 'bg-platinum/15',
    blob3: 'bg-baby-blue/10',
    blob4: 'bg-french-bistre/10',
  },
  integrations: {
    blob1: 'bg-platinum/20',
    blob2: 'bg-baby-blue/15',
    blob3: 'bg-french-bistre/15',
    blob4: 'bg-platinum/10',
  },
  delegation: {
     blob1: 'bg-baby-blue/25',
     blob2: 'bg-french-bistre/15',
     blob3: 'bg-platinum/15',
     blob4: 'bg-baby-blue/20',
  },
  testimonials: {
    blob1: 'bg-french-bistre/20',
    blob2: 'bg-baby-blue/15',
    blob3: 'bg-platinum/20',
    blob4: 'bg-french-bistre/15',
  },
  contact: {
    blob1: 'bg-baby-blue/25',
    blob2: 'bg-platinum/20',
    blob3: 'bg-french-bistre/15',
    blob4: 'bg-baby-blue/20',
  },
};


function App() {
  const [isLoaded, setIsLoaded] = useState(false);
  const [showLoader, setShowLoader] = useState(true);
  const [activePalette, setActivePalette] = useState(PALETTES.home);
  const [showBookingModal, setShowBookingModal] = useState(false);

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
    // Lock body scroll when modal is open
    if (showBookingModal) {
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = '';
    }

    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setShowBookingModal(false);
    };
    window.addEventListener('keydown', onKey);

    return () => {
      window.removeEventListener('keydown', onKey);
      document.body.style.overflow = '';
    };
  }, [showBookingModal]);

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
    <BrowserRouter>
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

        <div className={`relative z-10 transition-opacity duration-1000 ease-out ${isLoaded ? 'opacity-100' : 'opacity-0'}`}>
          <Cursor />
          <Header />
          <main className="pb-80">
            <Routes>
                <Route path="/" element={<>
                  <HeroSection ref={heroRef} onOpenBooking={() => setShowBookingModal(true)} />
                <PromoSection ref={promoRef} />
                <ServicesSection ref={servicesRef} />
                <ProcessSection ref={processRef} />
                <IntegrationsSection ref={integrationsRef} />
                <DelegationHubSection ref={delegationRef} />
                <TestimonialsSection ref={testimonialsRef} />
                <FAQSection ref={faqRef} />
                <ContactSection ref={contactRef} />
              </>} />
              <Route path="/booking" element={<BookingForm />} />
            </Routes>
          </main>
    <Footer />
        </div>
        {/* Booking modal overlay */}
        {showBookingModal && (
          <div className="fixed inset-0 z-50 flex items-center justify-center">
            <div className="absolute inset-0 bg-black/70 backdrop-blur-sm" onClick={() => setShowBookingModal(false)} />
            <div className="relative w-full max-w-4xl mx-4">
              <div className="p-6 max-h-[80vh] overflow-y-auto">
                <BookingForm onClose={() => setShowBookingModal(false)} />
              </div>
            </div>
          </div>
        )}
      </div>
    </BrowserRouter>
  );
}

export default App;
