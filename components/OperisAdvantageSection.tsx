
import React, { useState, useEffect, useRef, forwardRef } from 'react';

// --- Visual Components for Advantages ---

const SpeedVisual = ({ isVisible }: { isVisible: boolean }) => (
  <div className="w-full h-full flex items-center justify-center">
    <svg viewBox="0 0 100 60" className="w-48 h-auto overflow-visible group-hover:[&>line]:!rotate-[80deg]">
      <defs>
        <filter id="glow" x="-50%" y="-50%" width="200%" height="200%">
          <feGaussianBlur stdDeviation="3" result="coloredBlur"/>
          <feMerge>
            <feMergeNode in="coloredBlur"/>
            <feMergeNode in="SourceGraphic"/>
          </feMerge>
        </filter>
      </defs>
      <path d="M10 50 A 40 40 0 0 1 90 50" stroke="#CFE3FE" strokeOpacity="0.2" strokeWidth="3" fill="none" />
      <path d="M10 50 A 40 40 0 0 1 90 50" stroke="#CFE3FE" strokeWidth="3" fill="none"
            strokeDasharray="125.6" strokeDashoffset="125.6"
            className={`${isVisible ? 'animate-gauge-fill' : ''} transition-all duration-300 group-hover:stroke-french-bistre`} filter="url(#glow)"/>
      <line x1="50" y1="50" x2="15" y2="50" stroke="white" strokeWidth="2"
            className={`${isVisible ? 'animate-gauge-needle' : ''} transition-transform duration-500 ease-out`} style={{ transformOrigin: '50px 50px', transform: 'rotate(-90deg)' }}/>
      <circle cx="50" cy="50" r="3" fill="#CFE3FE" />
    </svg>
  </div>
);

const EaseVisual = ({ isVisible }: { isVisible: boolean }) => (
    <div className="w-full h-full flex items-center justify-center">
      <div className={`relative transition-all duration-300 group-hover:scale-110 ${isVisible ? 'opacity-100' : 'opacity-0'}`}>
        <svg xmlns="http://www.w3.org/2000/svg" className="w-32 h-32 text-baby-blue animate-float" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
            <path d="M20 9V6a2 2 0 0 0-2-2H6a2 2 0 0 0-2 2v3"/>
            <path d="M2 11h20"/>
            <path d="M3 11v6a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2v-6"/>
            <path d="M4 15h16"/>
            <path d="M5 19v-4"/>
            <path d="M19 19v-4"/>
        </svg>
      </div>
    </div>
);

const LowRiskVisual = ({ isVisible }: { isVisible: boolean }) => (
  <div className="relative w-32 h-36 flex items-center justify-center transition-transform duration-300 group-hover:scale-110">
    <svg viewBox="0 0 24 24" fill="none" className="w-full h-full">
      <path d="M12 2L4 5v6c0 5.55 3.58 10.36 8 11.82 4.42-1.46 8-6.27 8-11.82V5l-8-3z" stroke="#CFE3FE" strokeOpacity="0.4" strokeWidth="1.5" fill="rgba(7, 24, 57, 0.5)" className="transition-all duration-300 group-hover:fill-baby-blue/10" />
      <path d="M9 12l2 2 4-4" stroke="#CFE3FE" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className={`transition-opacity duration-500 ${isVisible ? 'animate-shield-check' : 'opacity-0'}`} />
    </svg>
    <div className={`absolute top-0 left-0 w-full h-1 bg-baby-blue/50 rounded-full shadow-[0_0_10px_#CFE3FE] ${isVisible ? 'animate-shield-scan' : 'opacity-0'}`}></div>
  </div>
);


const AdvantageCard = ({ advantage, index, isVisible }: { advantage: any, index: number, isVisible: boolean }) => {
  return (
    <div className="group h-full flex flex-col transition-transform duration-300 ease-out hover:-translate-y-2">
      <div className="flex-grow h-56 md:h-64 mb-8 flex items-center justify-center bg-black/20 rounded-lg p-4 border border-oxford-blue/30 overflow-hidden transition-all duration-300 group-hover:border-baby-blue/50 group-hover:shadow-2xl group-hover:shadow-baby-blue/10">
        {React.cloneElement(advantage.visual, { isVisible })}
      </div>
      <h3 className="font-playfair text-3xl md:text-4xl text-white mb-4">
        <span className="text-baby-blue/70 mr-3">0{index + 1}.</span>
        {advantage.title}
      </h3>
      <p className="text-gray-400">{advantage.description}</p>
    </div>
  );
};

const OperisAdvantageSection = forwardRef<HTMLElement>((props, ref) => {
  const [isVisible, setIsVisible] = useState(false);
  const sectionRef = useRef<HTMLDivElement>(null);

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
      { threshold: 0.2 }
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
  
  const ADVANTAGES = [
    {
      visual: <SpeedVisual isVisible={isVisible} />,
      title: 'Speed',
      description: 'Get a VA faster than traditional hiring. We match you with a perfect-fit assistant in just 7-10 days.',
    },
    {
      visual: <EaseVisual isVisible={isVisible} />,
      title: 'Ease',
      description: 'We handle everything for you—from sourcing and vetting to training and payroll. You just get the results.',
    },
    {
      visual: <LowRiskVisual isVisible={isVisible} />,
      title: 'Low-Risk',
      description: 'Our VAs are quality-assured and meticulously vetted. Plus, our 6-month Perfect Hire Guarantee ensures you get the best match.',
    }
  ];

  return (
    <>
      <style>{`
        @keyframes gauge-fill-anim {
          to { stroke-dashoffset: 30; }
        }
        @keyframes gauge-needle-anim {
          from { transform: rotate(-90deg); }
          to { transform: rotate(60deg); }
        }
        .animate-gauge-fill { animation: gauge-fill-anim 1.5s 0.2s ease-out forwards; }
        .animate-gauge-needle { animation: gauge-needle-anim 1.5s 0.2s cubic-bezier(0.68, -0.55, 0.27, 1.55) forwards; }

        @keyframes shield-scan-anim {
            0% { transform: translateY(1.5rem); opacity: 0; }
            20% { opacity: 1; }
            60% { opacity: 1; }
            100% { transform: translateY(7rem); opacity: 0; }
        }
        @keyframes shield-check-anim {
            0%, 60% { opacity: 0; transform: scale(0.8); }
            100% { opacity: 1; transform: scale(1); }
        }
        .animate-shield-scan { animation: shield-scan-anim 1.8s ease-in-out forwards; }
        .animate-shield-check { animation: shield-check-anim 1.8s ease-in-out forwards; }
      `}</style>
      <section id="advantage" ref={ref} className="py-20 sm:py-28 scroll-mt-20">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8" ref={sectionRef}>
          <div className={`text-center mb-16 transition-all duration-1000 ease-out ${isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'}`}>
            <h2 className="font-playfair text-4xl md:text-5xl font-bold">
              <span className="text-white">The</span> <span className="text-[#76c4c9]">Operis Advantage</span>
            </h2>
            <p className="mt-4 text-lg text-gray-400 max-w-3xl mx-auto">
              We've engineered a better way to delegate. It's faster, simpler, and more reliable than traditional hiring—guaranteed.
            </p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-x-8 gap-y-12">
            {ADVANTAGES.map((advantage, index) => (
              <div
                key={index}
                className={`transition-all duration-1000 ease-out ${isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'}`}
                style={{ transitionDelay: `${index * 150}ms` }}
              >
                <AdvantageCard advantage={advantage} index={index} isVisible={isVisible} />
              </div>
            ))}
          </div>
        </div>
      </section>
    </>
  );
});

export default OperisAdvantageSection;
