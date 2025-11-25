
import React, { useState, useEffect, useRef, forwardRef } from 'react';

// Icons for pain points
const RepeatIcon = () => (
  <svg className="w-8 h-8 text-french-bistre" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5}>
    <path strokeLinecap="round" strokeLinejoin="round" d="M4 4v5h.582m15.356 2A8.001 8.001 0 004.582 9m0 0H9m11 11v-5h-.581m0 0a8.003 8.003 0 01-15.357-2m15.357 2H15" />
  </svg>
);

const NoAutomationIcon = () => (
   <svg className="w-8 h-8 text-french-bistre" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5}>
    <path strokeLinecap="round" strokeLinejoin="round" d="M10.325 4.317c.426-1.756 2.924-1.756 3.35 0a1.724 1.724 0 002.573 1.066c1.543-.94 3.31.826 2.37 2.37a1.724 1.724 0 001.065 2.572c1.756.426 1.756 2.924 0 3.35a1.724 1.724 0 00-1.066 2.573c.94 1.543-.826 3.31-2.37 2.37a1.724 1.724 0 00-2.572 1.065c-.426 1.756-2.924 1.756-3.35 0a1.724 1.724 0 00-2.573-1.066c-1.543.94-3.31-.826-2.37-2.37a1.724 1.724 0 00-1.065-2.572c-1.756-.426-1.756-2.924 0-3.35a1.724 1.724 0 001.066-2.573c-.94-1.543.826-3.31 2.37-2.37.996.608 2.296.07 2.572-1.065z" />
    <path strokeLinecap="round" strokeLinejoin="round" d="M15 12a3 3 0 11-6 0 3 3 0 016 0z" />
  </svg>
);

const BottleneckIcon = () => (
  <svg className="w-8 h-8 text-french-bistre" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5}>
     <path strokeLinecap="round" strokeLinejoin="round" d="M3 4a1 1 0 011-1h16a1 1 0 011 1v2.586a1 1 0 01-.293.707l-6.414 6.414a1 1 0 00-.293.707V17l-4 4v-6.586a1 1 0 00-.293-.707L3.293 7.293A1 1 0 013 6.586V4z" />
  </svg>
);

const MissedOppIcon = () => (
  <svg className="w-8 h-8 text-french-bistre" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5}>
    <path strokeLinecap="round" strokeLinejoin="round" d="M13 17h8m0 0V9m0 8l-8-8-4 4-6-6" />
  </svg>
);

const NoTimeIcon = () => (
  <svg className="w-8 h-8 text-french-bistre" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5}>
     <path strokeLinecap="round" strokeLinejoin="round" d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" />
  </svg>
);

const PAIN_POINTS = [
  { icon: <RepeatIcon />, text: "Doing the same tasks repeatedly" },
  { icon: <NoAutomationIcon />, text: "No automation" },
  { icon: <BottleneckIcon />, text: "Bottlenecked processes" },
  { icon: <MissedOppIcon />, text: "Missing opportunities because of admin overload" },
  { icon: <NoTimeIcon />, text: "No time for revenue-generating work" },
];

const PromoSection = forwardRef<HTMLElement>((props, ref) => {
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
      {
        root: null,
        rootMargin: '0px',
        threshold: 0.3,
      }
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
    <section 
      id="pain-points" 
      ref={ref} 
      className="relative py-24 sm:py-32 overflow-hidden bg-gradient-to-b from-black to-oxford-blue/30 scroll-mt-20"
    >
       {/* Background accent */}
       <div className="absolute top-0 left-0 w-full h-full overflow-hidden pointer-events-none">
          <div className="absolute top-[20%] right-[10%] w-[30rem] h-[30rem] bg-french-bistre/5 rounded-full filter blur-[100px] opacity-30"></div>
       </div>

      <div ref={sectionRef} className="container mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        <div className={`text-center mb-16 transition-all duration-1000 ease-out ${isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'}`}>
          <h2 className="font-playfair text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-bold text-white leading-tight mb-6">
            If you’re drowning in tasks, <br className="hidden md:block" />
            <span className="text-[#9F8151]">it’s not your fault — it’s your system.</span>
          </h2>
          <p className="text-gray-400 text-lg sm:text-xl max-w-2xl mx-auto font-light">
             You didn't start a business to become a full-time admin.
          </p>
        </div>

        <div className="max-w-5xl mx-auto">
            <div className="flex flex-wrap justify-center gap-6">
                {PAIN_POINTS.map((point, index) => (
                    <div 
                        key={index}
                        className={`
                           group flex flex-col items-center justify-center text-center 
                           bg-oxford-blue/40 border border-white/5 p-6 rounded-2xl w-full sm:w-[calc(50%-12px)] lg:w-[calc(33.333%-16px)]
                           hover:bg-oxford-blue/60 hover:border-french-bistre/30 transition-all duration-500 hover:-translate-y-1 hover:shadow-lg
                           ${isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'}
                        `}
                        style={{ transitionDelay: `${index * 150}ms` }}
                    >
                        <div className="mb-4 p-4 bg-french-bistre/10 rounded-full group-hover:bg-french-bistre/20 transition-colors duration-300">
                             {point.icon}
                        </div>
                        <p className="text-gray-200 font-medium text-lg leading-snug">{point.text}</p>
                    </div>
                ))}
            </div>
        </div>

      </div>
    </section>
  );
});

export default PromoSection;
