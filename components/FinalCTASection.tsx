
import React, { useState, useEffect, useRef, forwardRef, useCallback } from 'react';
import HireVAModal from './HireVAModal';

const FinalCTASection = forwardRef<HTMLElement>((props, ref) => {
  const [isVisible, setIsVisible] = useState(false);
  const sectionRef = useRef<HTMLDivElement>(null);
  const [isModalOpen, setIsModalOpen] = useState(false);

  const openModal = useCallback(() => {
    setIsModalOpen(true);
  }, []);

  const closeModal = useCallback(() => {
    setIsModalOpen(false);
  }, []);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setIsVisible(true);
          if (sectionRef.current) {
            observer.unobserve(sectionRef.current);
          }
        }
      },
      { threshold: 0.3 }
    );

    const currentRef = sectionRef.current;
    if (currentRef) {
      observer.observe(currentRef);
    }

    return () => {
      if (currentRef) {
        observer.unobserve(currentRef);
      }
    };
  }, []);

  return (
    <section id="final-cta" ref={ref} className="py-24 sm:py-32 relative overflow-hidden bg-black">
      {/* Background Texture & Gradient */}
      <div className="absolute inset-0 bg-gradient-to-t from-oxford-blue/80 via-black to-black z-0"></div>
      <div className="absolute inset-0 opacity-10 pointer-events-none z-0" style={{
            backgroundImage: 'radial-gradient(#CFE3FE 1px, transparent 1px)',
            backgroundSize: '40px 40px',
      }}></div>
      
      {/* Central Glow */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[50vw] h-[50vw] bg-french-bistre/10 rounded-full filter blur-[100px] pointer-events-none z-0 animate-pulse-gentle"></div>

      <div className="container mx-auto px-4 sm:px-6 lg:px-8 relative z-10" ref={sectionRef}>
        <div className={`max-w-5xl mx-auto text-center transition-all duration-1000 ease-out ${isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'}`}>
          
          <h2 className="font-playfair text-4xl sm:text-5xl md:text-6xl font-bold text-white mb-8 leading-tight">
            Your business grows when you stop <br className="hidden md:block" /> doing everything alone.
          </h2>
          
          <p className="font-montserrat text-lg sm:text-xl md:text-2xl text-gray-300 mb-12 font-light max-w-3xl mx-auto leading-relaxed">
            Let Operis build the system — and the team — that buys your time back.
          </p>
          
          <button 
            onClick={openModal}
            className="inline-block bg-french-bistre text-oxford-blue font-bold text-xl px-12 py-5 rounded-full hover:bg-baby-blue hover:scale-105 transition-all duration-300 shadow-[0_0_20px_rgba(159,129,81,0.3)] hover:shadow-[0_0_40px_rgba(207,227,254,0.4)] focus:outline-none focus:ring-4 focus:ring-french-bistre/50"
          >
            Book Your Call
          </button>
        </div>
      </div>
      
      <HireVAModal isOpen={isModalOpen} onClose={closeModal} />
    </section>
  );
});

export default FinalCTASection;
