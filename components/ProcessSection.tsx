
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
        <div className={`relative bg-oxford-blue/40 p-10 flex flex-col h-full rounded-2xl border border-oxford-blue/50 backdrop-blur-sm transition-all duration-300 group-hover:border-baby-blue group-hover:-translate-y-2 group-hover:shadow-2xl group-hover:shadow-baby-blue/20 text-center overflow-hidden`}>
          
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
          
          <h3 className="font-montserrat text-2xl font-bold text-white mb-3">{step.title}</h3>
          <p className="text-gray-400 text-base flex-grow">{step.description}</p>
          
        </div>
    </div>
  );
};


const ProcessSection = forwardRef<HTMLElement>((props, ref) => {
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
      { threshold: 0.1 }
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
  
  const gridLayoutClasses = [
    'lg:col-span-3', // Step 1
    'lg:col-span-3', // Step 2
    'md:col-span-2 lg:col-span-2', // Step 3
    'lg:col-span-2', // Step 4
    'lg:col-span-2', // Step 5
  ];

  return (
    <section id="process" ref={ref} className="py-20 sm:py-28 scroll-mt-20 overflow-hidden">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8" ref={sectionRef}>
        <div className={`text-center mb-20 transition-all duration-1000 ease-out ${isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'}`}>
          <h2 className="font-playfair text-4xl md:text-5xl font-bold">
            <span className="text-white">From</span> <span className="text-[#76c4c9]">Vision to Industry Leadership</span>
          </h2>
          <p className="mt-4 text-lg text-gray-400 max-w-2xl mx-auto">
            Our AI-powered operations flywheel: A streamlined journey to automated success.
          </p>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-6 gap-8">
          {PROCESS_STEPS.map((step, index) => (
            <div 
              key={index} 
              className={`${gridLayoutClasses[index]} transition-all duration-1000 ease-out ${isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'}`}
              style={{ transitionDelay: `${index * 150}ms` }}
            >
              <ProcessStepCard step={step} index={index} />
            </div>
          ))}
        </div>
      </div>
    </section>
  );
});

export default ProcessSection;
