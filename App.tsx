
import React, { useState, useEffect, useRef, useCallback } from 'react';
import Header from './components/Header';
import HeroSection from './components/HeroSection';
import PromoSection from './components/PromoSection';
import OperisDifferenceSection from './components/OperisDifferenceSection';
import ProcessSection from './components/ProcessSection';
import DelegationHubSection from './components/DelegationHubSection';
import IntegrationsSection from './components/IntegrationsSection';
import TestimonialsSection from './components/TestimonialsSection';
import PricingSection from './components/PricingSection';
import FreeValueSection from './components/FreeValueSection';
import FinalCTASection from './components/FinalCTASection';
import Footer from './components/Footer';
import Cursor from './components/Cursor';
import Loader from './components/Loader';
import BlogPage from './components/BlogPage';
import BlogPostDetail from './components/BlogPostDetail';
import CareersPage from './components/CareersPage';
import FAQPage from './components/FAQPage';

const PALETTES = {
  home: {
    blob1: 'bg-baby-blue/15',
    blob2: 'bg-french-bistre/10',
    blob3: 'bg-platinum/10',
    blob4: 'bg-baby-blue/15',
  },
  difference: {
    blob1: 'bg-baby-blue/20',
    blob2: 'bg-french-bistre/20',
    blob3: 'bg-oxford-blue/30',
    blob4: 'bg-platinum/10',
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
  value: {
    blob1: 'bg-french-bistre/20',
    blob2: 'bg-platinum/15',
    blob3: 'bg-baby-blue/10',
    blob4: 'bg-french-bistre/10',
  },
  testimonials: {
    blob1: 'bg-french-bistre/20',
    blob2: 'bg-baby-blue/15',
    blob3: 'bg-platinum/20',
    blob4: 'bg-french-bistre/15',
  },
  pricing: {
    blob1: 'bg-baby-blue/20',
    blob2: 'bg-french-bistre/15',
    blob3: 'bg-platinum/15',
    blob4: 'bg-baby-blue/10',
  },
  finalCta: {
    blob1: 'bg-french-bistre/25',
    blob2: 'bg-baby-blue/20',
    blob3: 'bg-oxford-blue/30',
    blob4: 'bg-platinum/15',
  },
  careers: {
    blob1: 'bg-platinum/25',
    blob2: 'bg-french-bistre/20',
    blob3: 'bg-baby-blue/15',
    blob4: 'bg-platinum/20',
  },
  faq: {
    blob1: 'bg-baby-blue/20',
    blob2: 'bg-french-bistre/15',
    blob3: 'bg-platinum/15',
    blob4: 'bg-baby-blue/10',
  }
};


function App() {
  const [isLoaded, setIsLoaded] = useState(false);
  const [showLoader, setShowLoader] = useState(true);
  const [activePalette, setActivePalette] = useState(PALETTES.home);
  const [activeView, setActiveView] = useState<{ page: 'home' | 'blog' | 'careers' | 'faq'; postId: number | null }>({ page: 'home', postId: null });

  const heroRef = useRef<HTMLElement>(null);
  const promoRef = useRef<HTMLElement>(null);
  const differenceRef = useRef<HTMLElement>(null);
  const processRef = useRef<HTMLElement>(null);
  const integrationsRef = useRef<HTMLElement>(null);
  const delegationRef = useRef<HTMLElement>(null);
  const valueRef = useRef<HTMLElement>(null);
  const testimonialsRef = useRef<HTMLElement>(null);
  const pricingRef = useRef<HTMLElement>(null);
  const finalCtaRef = useRef<HTMLElement>(null);

  const navigate = useCallback((page: 'home' | 'blog' | 'careers' | 'faq', postId: number | null = null) => {
    setActiveView({ page, postId });
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }, []);

  const handleNavigateToPage = useCallback((page: 'home' | 'blog' | 'careers' | 'faq') => {
    navigate(page);
  }, [navigate]);
  
  const handleNavigateToSection = useCallback((selector: string) => {
    const element = document.querySelector(selector);
    if (window.location.pathname !== '/' && !document.querySelector('#home')) {
         navigate('home');
         setTimeout(() => {
            const el = document.querySelector(selector);
            if (el) el.scrollIntoView({ behavior: 'smooth', block: 'start' });
         }, 100);
    } else {
         if (element) {
            element.scrollIntoView({ behavior: 'smooth', block: 'start' });
         } else {
            navigate('home');
            setTimeout(() => {
                const el = document.querySelector(selector);
                if (el) el.scrollIntoView({ behavior: 'smooth', block: 'start' });
            }, 100);
         }
    }
  }, [navigate]);

  useEffect(() => {
    const loadTimer = setTimeout(() => {
      setIsLoaded(true);
    }, 2500);

    const removeLoaderTimer = setTimeout(() => {
      setShowLoader(false);
    }, 3000);

    return () => {
      clearTimeout(loadTimer);
      clearTimeout(removeLoaderTimer);
    };
  }, []);

  useEffect(() => {
    if (activeView.page === 'careers') {
      setActivePalette(PALETTES.careers);
    } else if (activeView.page === 'faq') {
      setActivePalette(PALETTES.faq);
    } else if (activeView.page === 'blog') {
      setActivePalette(PALETTES.home); 
    }
  }, [activeView.page]);

  useEffect(() => {
    if (activeView.page !== 'home') {
      return;
    }

    const observerCallback = (entries: IntersectionObserverEntry[]) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          const sectionId = entry.target.id;
          switch (sectionId) {
            case 'home':
            case 'pain-points':
              setActivePalette(PALETTES.home);
              break;
            case 'difference':
              setActivePalette(PALETTES.difference);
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
            case 'free-value':
              setActivePalette(PALETTES.value);
              break;
            case 'testimonials':
              setActivePalette(PALETTES.testimonials);
              break;
            case 'pricing':
              setActivePalette(PALETTES.pricing);
              break;
            case 'final-cta':
              setActivePalette(PALETTES.finalCta);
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
      heroRef, promoRef, differenceRef, processRef, pricingRef, integrationsRef, 
      delegationRef, valueRef, testimonialsRef, finalCtaRef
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
  }, [activeView.page]);


  return (
    <div className="relative bg-black">
      {showLoader && <Loader />}
      
      {/* Background Animations */}
      <div className="fixed inset-0 z-0 overflow-hidden pointer-events-none">
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_80%_80%_at_20%_80%,rgba(7,24,57,0.6),transparent)]"></div>
        
        <div className={`absolute -top-[10rem] -left-[25rem] w-[50rem] h-[50rem] ${activePalette.blob1} rounded-full filter blur-3xl opacity-30 mix-blend-lighten transition-colors duration-1000 ease-in-out`}></div>
        <div className={`absolute top-[25vh] -right-[20rem] w-[60rem] h-[60rem] ${activePalette.blob2} rounded-full filter blur-3xl opacity-20 mix-blend-lighten transition-colors duration-1000 ease-in-out`}></div>
        <div className={`absolute bottom-[5rem] -left-[15rem] w-[45rem] h-[45rem] ${activePalette.blob3} rounded-full filter blur-3xl opacity-30 mix-blend-lighten transition-colors duration-1000 ease-in-out`}></div>
        <div className={`absolute -bottom-[15rem] -right-[15rem] w-[40rem] h-[40rem] ${activePalette.blob4} rounded-full filter blur-3xl opacity-25 mix-blend-lighten transition-colors duration-1000 ease-in-out`}></div>
        <div className="absolute top-1/2 left-1/2 -translate-x-1/3 -translate-y-2/3 w-[40rem] h-[40rem] bg-amethyst/10 rounded-full filter blur-3xl opacity-30 mix-blend-lighten animate-blob [animation-delay:-4.5s]"></div>
      </div>

      <div 
        className="relative z-10 transition-opacity duration-1000 ease-out"
        style={{ 
          opacity: isLoaded ? 1 : 0, 
          visibility: isLoaded ? 'visible' : 'hidden' 
        }}
      >
        <Cursor />
        <Header onNavigateToPage={handleNavigateToPage} onNavigateToSection={handleNavigateToSection} />
        <main>
          {activeView.page === 'home' ? (
            <>
              {/* Global Hero Halo */}
              <div className="absolute top-0 left-0 w-full h-[150vh] overflow-visible z-0 pointer-events-none flex justify-center">
                 <div 
                   className="sticky top-[50vh] w-[100vmin] h-[100vmin] -translate-y-1/2 rounded-full animate-halo-rotate-pulse filter blur-[80px] opacity-80"
                   style={{
                     background: 'conic-gradient(from 0deg at 50% 50%, rgba(7, 24, 57, 0.5) 0%, rgba(159, 129, 81, 0.6) 30%, rgba(207, 227, 254, 0.5) 60%, rgba(7, 24, 57, 0.5) 100%)'
                   }}
                 ></div>
              </div>

              <HeroSection ref={heroRef} />
              <PromoSection ref={promoRef} />
              {/* Combined Services & Advantage into Difference Section */}
              <OperisDifferenceSection ref={differenceRef} />
              <ProcessSection ref={processRef} />
              <PricingSection ref={pricingRef} />
              <IntegrationsSection ref={integrationsRef} />
              <DelegationHubSection ref={delegationRef} />
              <FreeValueSection ref={valueRef} />
              <TestimonialsSection ref={testimonialsRef} />
              <FinalCTASection ref={finalCtaRef} />
            </>
          ) : activeView.page === 'careers' ? (
             <CareersPage />
          ) : activeView.page === 'faq' ? (
             <FAQPage />
          ) : activeView.postId ? (
             <BlogPostDetail postId={activeView.postId} onBack={() => navigate('blog')} />
          ) : (
            <BlogPage onPostSelect={(id) => navigate('blog', id)} />
          )}
        </main>
        <Footer onNavigateToPage={handleNavigateToPage} />
      </div>
    </div>
  );
}

export default App;
