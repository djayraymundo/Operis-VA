
import React, { useState, useEffect, useRef, forwardRef } from 'react';
import { PROCESS_STEPS } from '../constants';
import type { ProcessStep } from '../types';


const ProcessStepCard: React.FC<{ step: ProcessStep; index: number }> = ({ step, index }) => {
  const isFirstStep = index === 0;
  const isRequestStep = index === 1;
  const isBuildStep = index === 2;
  const isTestStep = index === 3;
  const isLeaderStep = index === 4;

  let iconHoverEffect = '';
  if (isFirstStep) iconHoverEffect = 'group-hover:rotate-12';
  if (isRequestStep) iconHoverEffect = 'group-hover:-translate-y-1.5';
  if (isBuildStep) iconHoverEffect = 'group-hover:animate-spin';
  if (isTestStep) iconHoverEffect = 'group-hover:scale-110';

  return (
    <div className="relative z-10 w-full h-full group">
        <div className={`relative bg-gradient-to-br from-oxford-blue to-black p-10 flex flex-col h-full rounded-2xl border border-oxford-blue/50 transition-all duration-300 group-hover:border-baby-blue group-hover:-translate-y-2 group-hover:shadow-2xl group-hover:shadow-baby-blue/20 text-center overflow-hidden`}>
          
          <div className="flex justify-center mb-6">
            <div className={`relative flex items-center justify-center w-28 h-28 bg-black/50 border-2 border-oxford-blue/50 rounded-full text-baby-blue group-hover:border-baby-blue transition-colors duration-300 ${isTestStep ? 'animate-pulse-border' : ''}`}>
              {isLeaderStep && (
                  <div className="absolute inset-0 z-0">
                    <div className="w-full h-full rounded-full border border-dashed border-french-bistre animate-spin-globe [animation-duration:20s]"></div>
                    <div className="absolute inset-2 w-[calc(100%-1rem)] h-[calc(100%-1rem)] rounded-full border border-dotted border-oxford-blue animate-spin-globe [animation-direction:reverse] [animation-duration:15s]"></div>
                  </div>
              )}
              <div className={`relative z-10 transition-transform duration-300 ${iconHoverEffect}`}>
                {step.icon}
              </div>
            </div>
          </div>
          
          <div className="flex flex-col flex-grow justify-center">
            <h3 className="font-playfair text-4xl font-bold text-white mb-3">{step.title}</h3>
            <p className="text-gray-400 text-xl">{step.description}</p>
          </div>
          
        </div>
    </div>
  );
};


const ProcessSection = forwardRef<HTMLElement>((props, ref) => {
  const [activeCardIndex, setActiveCardIndex] = useState(0);
  const sectionRef = useRef<HTMLDivElement>(null);
  const ticking = useRef(false);

  useEffect(() => {
    const handleScroll = () => {
      if (ticking.current) return;
      ticking.current = true;

      window.requestAnimationFrame(() => {
        const sectionEl = sectionRef.current;
        if (!sectionEl) {
          ticking.current = false;
          return;
        }

        const sectionRect = sectionEl.getBoundingClientRect();
        const totalScrollDistance = sectionRect.height - window.innerHeight;
        
        let progress = 0;
        if (sectionRect.top <= 0) {
          progress = Math.min(1, Math.abs(sectionRect.top) / totalScrollDistance);
        }
        
        if (sectionRect.bottom < window.innerHeight) {
          progress = 1;
        }

        const cardCount = PROCESS_STEPS.length;
        const newActiveIndex = Math.min(cardCount - 1, Math.floor(progress * cardCount));
        setActiveCardIndex(newActiveIndex);
        
        ticking.current = false;
      });
    };

    window.addEventListener('scroll', handleScroll, { passive: true });
    handleScroll(); // Initial check

    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const getCardStyle = (index: number): React.CSSProperties => {
    const isVisible = activeCardIndex >= index;
    const distance = activeCardIndex - index;

    // Cards start off-screen at the bottom and animate up
    let transform = 'translateY(100vh) scale(0.8)';
    let opacity = 0;

    if (isVisible) {
      opacity = 1;
      // Cards behind the active one are pushed up and scaled down
      transform = `translateY(-${distance * 40}px) scale(${1 - distance * 0.05})`;
    }

    return {
      transform,
      opacity,
      // Higher index means the card is on top
      zIndex: index,
      transition: 'transform 0.6s cubic-bezier(0.19, 1, 0.22, 1), opacity 0.6s cubic-bezier(0.19, 1, 0.22, 1)',
      willChange: 'transform, opacity',
      position: 'absolute',
      width: '100%',
      height: '100%',
    };
  };

  // Combine local ref for scroll calculations and the forwarded ref for App-level observers
  const handleSectionRef = (el: HTMLDivElement | null) => {
    sectionRef.current = el;
    if (typeof ref === 'function') {
      ref(el);
    } else if (ref) {
      ref.current = el;
    }
  };

  return (
    <div ref={handleSectionRef} id="process" className="relative scroll-mt-20" style={{ height: '300vh' }}>
      <section className="sticky top-20 h-[calc(100vh-5rem)] py-20 sm:py-28 overflow-hidden">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8 h-full flex flex-col items-center">
          <div className="text-center mb-16 max-w-4xl">
            <h2 className="font-playfair text-5xl md:text-6xl font-bold">
              <span className="text-white">From</span> <span className="text-[#9F8151]">Vision to Industry Leadership</span>
            </h2>
          </div>
          <div className="relative flex-1 [perspective:1000px] w-full max-w-5xl" style={{ height: '650px' }}>
            {PROCESS_STEPS.map((step, index) => (
              <div key={index} style={getCardStyle(index)}>
                <ProcessStepCard step={step} index={index} />
              </div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
});

export default ProcessSection;
