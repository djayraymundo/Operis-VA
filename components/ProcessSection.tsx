

import React, { useState, useEffect, useRef, forwardRef } from 'react';
import { PROCESS_STEPS } from '../constants';
import type { ProcessStep } from '../types';


const ProcessStepCard: React.FC<{ step: ProcessStep; index: number }> = ({ step, index }) => {
  // Special styling for the final "Success" step to make it pop
  const isFinalStep = index === PROCESS_STEPS.length - 1;

  return (
    <div className="w-full h-full flex items-center justify-center p-4 md:p-8">
        <div className={`relative w-full max-w-3xl aspect-[3/4] md:aspect-[16/9] bg-gradient-to-br from-oxford-blue/90 via-[#0a1f4d]/80 to-oxford-blue/90 backdrop-blur-xl p-8 md:p-10 flex flex-col items-center justify-center rounded-[2rem] border border-white/10 shadow-2xl transition-all duration-500 text-center overflow-hidden group hover:border-baby-blue/30`}>
          
          {/* Background accent */}
          <div className="absolute top-0 left-0 w-full h-full overflow-hidden pointer-events-none">
             <div className="absolute top-[-50%] left-[-50%] w-[200%] h-[200%] bg-[radial-gradient(circle_at_50%_50%,rgba(207,227,254,0.05),transparent_50%)] opacity-0 group-hover:opacity-100 transition-opacity duration-700"></div>
          </div>

          <div className="relative mb-8 flex-shrink-0">
             {/* Icon Container */}
            <div className={`relative flex items-center justify-center w-24 h-24 md:w-32 md:h-32 bg-oxford-blue/50 rounded-full border border-white/10 group-hover:border-baby-blue/50 transition-colors duration-500 shadow-lg shadow-black/50`}>
              {isFinalStep && (
                  <div className="absolute inset-0 z-0">
                    <div className="w-full h-full rounded-full border border-dashed border-french-bistre/60 animate-spin-globe [animation-duration:20s]"></div>
                    <div className="absolute inset-3 w-[calc(100%-1.5rem)] h-[calc(100%-1.5rem)] rounded-full border border-dotted border-baby-blue/40 animate-spin-globe [animation-direction:reverse] [animation-duration:15s]"></div>
                  </div>
              )}
              {/* Icon Glow */}
              <div className="absolute inset-0 bg-baby-blue/20 rounded-full blur-xl opacity-0 group-hover:opacity-100 transition-opacity duration-500"></div>
              
              {/* Icon */}
              <div className="relative z-10 text-baby-blue transform scale-90 md:scale-110 transition-transform duration-500 group-hover:scale-125 group-hover:text-white">
                {step.icon}
              </div>
            </div>
            <div className="absolute -bottom-3 left-1/2 -translate-x-1/2 bg-oxford-blue px-3 py-1 rounded-full border border-white/10 text-[10px] md:text-xs font-mono text-gray-400 tracking-widest uppercase shadow-md z-20">
                Step 0{index + 1}
            </div>
          </div>
          
          <div className="flex flex-col items-center max-w-xl z-10">
            <h3 className="font-playfair text-2xl md:text-4xl font-bold text-white mb-4 tracking-tight leading-tight">{step.title}</h3>
            <p className="font-sans text-gray-300 text-base md:text-lg leading-relaxed font-light">{step.description}</p>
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

        const rect = sectionEl.getBoundingClientRect();
        
        // Determine progress based on position of the container relative to viewport
        // We want the cards to switch as the user scrolls through the tall container
        const offsetTop = -rect.top;
        const scrollHeight = rect.height - window.innerHeight;
        
        let progress = 0;
        if (scrollHeight > 0) {
            progress = Math.max(0, Math.min(1, offsetTop / scrollHeight));
        }

        const cardCount = PROCESS_STEPS.length;
        const newActiveIndex = Math.min(cardCount - 1, Math.floor(progress * (cardCount + 0.2)));
        
        if (newActiveIndex !== activeCardIndex) {
             setActiveCardIndex(newActiveIndex);
        }
        
        ticking.current = false;
      });
    };

    window.addEventListener('scroll', handleScroll, { passive: true });
    handleScroll(); 

    return () => window.removeEventListener('scroll', handleScroll);
  }, [activeCardIndex]);

  const getCardStyle = (index: number): React.CSSProperties => {
    const isPast = index < activeCardIndex;
    const isActive = index === activeCardIndex;
    
    let transform = '';
    let opacity = 0;
    let filter = 'none';
    const zIndex = 10 + index; // Ensure proper stacking order
    const pointerEvents = isActive ? 'auto' : 'none';

    if (isActive) {
        transform = 'translate3d(0, 0, 0) scale(1)';
        opacity = 1;
        filter = 'blur(0px)';
    } else if (isPast) {
        const distance = activeCardIndex - index;
        // Cards stack upwards and backwards
        const translateY = -30 * distance; // Move up 30px per step
        const scale = 1 - (distance * 0.08); // Scale down 8% per step
        transform = `translate3d(0, ${translateY}px, -${distance * 100}px) scale(${scale})`;
        opacity = Math.max(0, 1 - (distance * 0.4)); // Fade out
        filter = `blur(${distance * 4}px) brightness(${1 - distance * 0.2})`;
    } else { // Future
        // Cards enter from the bottom
        transform = 'translate3d(0, 100%, 0) scale(0.9)';
        opacity = 0;
        filter = 'blur(10px)';
    }

    return {
      transform,
      opacity,
      zIndex,
      filter,
      pointerEvents,
      transition: 'all 0.8s cubic-bezier(0.16, 1, 0.3, 1)', // Sophisticated easing
      position: 'absolute',
      width: '100%',
      height: '100%',
      top: 0,
      left: 0,
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'center',
    };
  };

  // Combine local ref and forwarded ref
  const handleSectionRef = (el: HTMLDivElement | null) => {
    sectionRef.current = el;
    if (typeof ref === 'function') {
      ref(el);
    } else if (ref) {
      ref.current = el;
    }
  };

  return (
    // Increased height to 450vh to accommodate 6 steps comfortably
    <div ref={handleSectionRef} id="process" className="relative w-full" style={{ height: '450vh' }}>
      <div className="sticky top-0 h-screen w-full flex flex-col items-center justify-center overflow-hidden">
        
        {/* Background Ambience - Removed bg-black, relying on global background or subtle local gradients */}
        <div className="absolute inset-0 pointer-events-none">
             {/* A subtle local glow to ensure text readability if global bg is busy */}
             <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[90vw] h-[90vw] max-w-[800px] max-h-[800px] bg-oxford-blue/30 rounded-full filter blur-[120px] opacity-60"></div>
        </div>

        <div className="relative z-10 w-full max-w-7xl px-4 sm:px-6 lg:px-8 flex flex-col h-full py-12 sm:py-16">
          
          {/* Header Section */}
          <div className={`text-center mb-8 md:mb-12 transition-all duration-700 ease-out ${activeCardIndex > 0 ? 'opacity-0 -translate-y-10 pointer-events-none' : 'opacity-100 translate-y-0'}`} style={{ position: activeCardIndex > 0 ? 'absolute' : 'relative', width: '100%', zIndex: 20 }}>
             <h2 className="font-playfair text-4xl md:text-6xl font-bold text-white mb-3">
               The <span className="text-[#9F8151]">Operis System</span>
             </h2>
             <p className="text-gray-400 text-lg md:text-xl font-light mt-2 max-w-2xl mx-auto">
               What happens after you pay. A simple 4-step model to scale your operations.
             </p>
          </div>

          {/* Cards Container */}
          <div className="relative w-full mx-auto flex-grow perspective-[1000px]">
            {PROCESS_STEPS.map((step, index) => (
              <div key={index} style={getCardStyle(index)} className="will-change-transform">
                <ProcessStepCard step={step} index={index} />
              </div>
            ))}
          </div>
          
          {/* Progress Indicators */}
           <div className="absolute right-4 md:right-8 top-1/2 -translate-y-1/2 hidden lg:flex flex-col gap-3 z-30">
              {PROCESS_STEPS.map((_, i) => (
                  <button
                    key={i} 
                    onClick={() => {
                       // Optional: visual indicator only
                    }}
                    className={`w-2 rounded-full transition-all duration-500 ${i === activeCardIndex ? 'bg-baby-blue h-8 opacity-100' : 'bg-gray-600 h-2 opacity-50 hover:opacity-80'}`}
                    aria-label={`Go to step ${i + 1}`}
                  />
              ))}
           </div>

        </div>
      </div>
    </div>
  );
});

export default ProcessSection;
