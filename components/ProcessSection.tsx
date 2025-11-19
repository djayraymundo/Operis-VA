
import React, { useState, useEffect, useRef, forwardRef } from 'react';
import { PROCESS_STEPS } from '../constants';
import type { ProcessStep } from '../types';


const ProcessStepCard: React.FC<{ step: ProcessStep; index: number }> = ({ step, index }) => {
  const isLeaderStep = index === 4;

  return (
    <div className="w-full h-full p-4 md:p-0">
        <div className={`relative w-full h-full bg-gradient-to-br from-oxford-blue/90 via-[#0a1f4d] to-black/90 backdrop-blur-xl p-8 md:p-12 flex flex-col items-center justify-center rounded-3xl border border-white/10 shadow-2xl transition-all duration-500 text-center overflow-hidden group hover:border-baby-blue/30`}>
          
          {/* Background accent */}
          <div className="absolute top-0 left-0 w-full h-full overflow-hidden pointer-events-none">
             <div className="absolute top-[-50%] left-[-50%] w-[200%] h-[200%] bg-[radial-gradient(circle_at_50%_50%,rgba(207,227,254,0.05),transparent_50%)] opacity-0 group-hover:opacity-100 transition-opacity duration-700"></div>
          </div>

          <div className="relative mb-8 flex-shrink-0">
             {/* Icon Container */}
            <div className={`relative flex items-center justify-center w-32 h-32 md:w-40 md:h-40 bg-oxford-blue/50 rounded-full border border-white/10 group-hover:border-baby-blue/50 transition-colors duration-500 shadow-lg shadow-black/50`}>
              {isLeaderStep && (
                  <div className="absolute inset-0 z-0">
                    <div className="w-full h-full rounded-full border border-dashed border-french-bistre/60 animate-spin-globe [animation-duration:20s]"></div>
                    <div className="absolute inset-3 w-[calc(100%-1.5rem)] h-[calc(100%-1.5rem)] rounded-full border border-dotted border-baby-blue/40 animate-spin-globe [animation-direction:reverse] [animation-duration:15s]"></div>
                  </div>
              )}
              {/* Icon Glow */}
              <div className="absolute inset-0 bg-baby-blue/20 rounded-full blur-xl opacity-0 group-hover:opacity-100 transition-opacity duration-500"></div>
              
              {/* Icon with scale transform to increase size without modifying constants */}
              <div className="relative z-10 text-baby-blue transform scale-110 md:scale-125 transition-transform duration-500 group-hover:scale-[1.4] group-hover:text-white">
                {step.icon}
              </div>
            </div>
            <div className="absolute -bottom-4 left-1/2 -translate-x-1/2 bg-oxford-blue px-4 py-1 rounded-full border border-white/10 text-xs font-mono text-gray-400 tracking-widest uppercase">
                Step 0{index + 1}
            </div>
          </div>
          
          <div className="flex flex-col items-center max-w-2xl">
            <h3 className="font-playfair text-3xl md:text-5xl font-bold text-white mb-6 tracking-tight">{step.title}</h3>
            <p className="font-sans text-gray-300 text-lg md:text-xl leading-relaxed font-light">{step.description}</p>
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
        const offsetTop = -rect.top;
        const scrollHeight = rect.height - window.innerHeight;
        
        let progress = 0;
        if (scrollHeight > 0) {
            progress = Math.max(0, Math.min(1, offsetTop / scrollHeight));
        }

        const cardCount = PROCESS_STEPS.length;
        // Map progress to card index with a small buffer for the last card
        const newActiveIndex = Math.min(cardCount - 1, Math.floor(progress * (cardCount + 0.5)));
        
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
    // const isFuture = index > activeCardIndex;
    
    let transform = '';
    let opacity = 0;
    let filter = 'none';
    const zIndex = index;

    if (isActive) {
        transform = 'translate3d(0, 0, 0) scale(1)';
        opacity = 1;
        filter = 'blur(0px)';
    } else if (isPast) {
        const distance = activeCardIndex - index;
        // Stack them slightly visible behind the main card with a blur
        const translateY = -20 * distance; // move up 20px per step
        const scale = 1 - (distance * 0.05); // scale down 5% per step
        transform = `translate3d(0, ${translateY}px, -${distance * 50}px) scale(${scale})`;
        opacity = Math.max(0, 1 - (distance * 0.3)); // fade out
        filter = `blur(${distance * 4}px) brightness(${1 - distance * 0.1})`;
    } else { // Future
        transform = 'translate3d(0, 120vh, 0) scale(0.9)';
        opacity = 0;
    }

    return {
      transform,
      opacity,
      zIndex,
      filter,
      transition: 'all 0.8s cubic-bezier(0.2, 0.8, 0.2, 1)', // Smooth easing
      position: 'absolute',
      width: '100%',
      height: '100%',
      top: 0,
      left: 0,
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
    <div ref={handleSectionRef} id="process" className="relative w-full bg-black" style={{ height: '400vh' }}>
      <div className="sticky top-0 h-screen w-full flex flex-col items-center justify-center overflow-hidden">
        
        {/* Background Ambience */}
        <div className="absolute inset-0 pointer-events-none">
             <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[80vw] h-[80vw] bg-oxford-blue/20 rounded-full filter blur-[100px] opacity-50"></div>
        </div>

        <div className="relative z-10 w-full max-w-7xl px-4 sm:px-6 lg:px-8 flex flex-col h-full py-8 sm:py-12">
          
          {/* Header Section */}
          <div className={`text-center mb-4 md:mb-8 transition-all duration-500 ${activeCardIndex > 0 ? 'opacity-50 scale-95' : 'opacity-100 scale-100'}`}>
             <h2 className="font-playfair text-4xl md:text-6xl font-bold text-white mb-2">
               From Vision to <span className="text-french-bistre italic">Victory</span>
             </h2>
             <p className="text-gray-400 text-sm md:text-base font-raleway tracking-widest uppercase">Your Journey to Automation</p>
          </div>

          {/* Cards Container */}
          <div className="relative w-full max-w-4xl mx-auto flex-grow max-h-[500px] md:max-h-[600px] [perspective:1000px]">
            {PROCESS_STEPS.map((step, index) => (
              <div key={index} style={getCardStyle(index)} className="will-change-transform">
                <ProcessStepCard step={step} index={index} />
              </div>
            ))}
          </div>
          
          {/* Progress Indicators */}
           <div className="absolute right-8 top-1/2 -translate-y-1/2 hidden lg:flex flex-col gap-4">
              {PROCESS_STEPS.map((_, i) => (
                  <div 
                    key={i} 
                    className={`w-2 h-2 rounded-full transition-all duration-300 ${i === activeCardIndex ? 'bg-baby-blue h-8' : 'bg-gray-700'}`}
                  />
              ))}
           </div>

        </div>
      </div>
    </div>
  );
});

export default ProcessSection;
