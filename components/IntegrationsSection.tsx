
import React, { useState, useEffect, useRef } from 'react';
import { INTEGRATION_EXAMPLES } from '../constants';

const FramerIcon = ({ className }: { className?: string }) => (
    <svg viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg" className={`text-white ${className}`}>
        <path d="M12 12L6 6H18L12 12Z" fill="currentColor"/>
        <path d="M6 6L12 12V18L6 12V6Z" fill="currentColor"/>
    </svg>
);
const AirtableIcon = ({ className }: { className?: string }) => (
    <svg viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg" className={className} >
        <path d="M2.33333 11.2348L9.93939 17.6515L11.8333 14.2879L6.13636 9.5303L2.33333 11.2348Z" fill="#FBB13C"/>
        <path d="M12.1667 14.2879L17.8636 9.5303L21.6667 11.2348L14.0606 17.6515L12.1667 14.2879Z" fill="#FE6A69"/>
        <path d="M12 2L3 7.04545L12 12.0909L21 7.04545L12 2Z" fill="#40C2F2"/>
    </svg>
);
const OpenAIIcon = ({ className }: { className?: string }) => (
    <svg viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg" className={`text-white ${className}`}>
        <path d="M16.143 2.05a.734.734 0 0 0-.528.223L4.54 13.348a.734.734 0 0 0-.223.527v4.61a.734.734 0 0 0 .734.734h4.61a.734.734 0 0 0 .527-.223l11.076-11.075a.734.734 0 0 0 0-1.054l-4.61-4.61a.734.734 0 0 0-.528-.223zM8.336 17.472a1.468 1.468 0 1 1 0-2.936 1.468 1.468 0 0 1 0 2.936zm4.838-5.753l-.917.917-2.73-2.73.918-.917a.367.367 0 0 1 .52 0l2.21 2.21a.367.367 0 0 1 0 .52z" fill="currentColor" />
    </svg>
);


const IntegrationsSection: React.FC = () => {
  const [currentIndex, setCurrentIndex] = useState(0);
  const [isVisible, setIsVisible] = useState(false);
  const sectionRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const interval = setInterval(() => {
      setCurrentIndex((prevIndex) => (prevIndex + 1) % INTEGRATION_EXAMPLES.length);
    }, 3500);

    return () => clearInterval(interval);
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

  return (
    <section id="integrations" ref={sectionRef} className="py-20 sm:py-28 scroll-mt-20">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className={`text-center mb-16 transition-all duration-1000 ease-out ${isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'}`}>
          <h2 className="text-4xl md:text-5xl font-extrabold text-white">Integrations</h2>
          <p className="mt-4 text-lg text-gray-400 max-w-2xl mx-auto">
            We connect with the tools you already use to create seamless, powerful workflows.
          </p>
        </div>
        <div className={`flex justify-center items-center space-x-8 md:space-x-12 transition-all duration-1000 ease-out ${isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'}`} style={{ transitionDelay: '200ms' }}>
          <FramerIcon className="w-12 h-12 md:w-16 md:h-16" />
          <AirtableIcon className="w-12 h-12 md:w-16 md:h-16" />
          <OpenAIIcon className="w-12 h-12 md:w-16 md:h-16" />
        </div>
        <div className={`mt-12 text-center h-16 relative transition-all duration-1000 ease-out ${isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'}`} style={{ transitionDelay: '400ms' }}>
          {INTEGRATION_EXAMPLES.map((example, index) => (
            <p
              key={index}
              className={`absolute w-full left-0 transition-opacity duration-700 text-ocean-blue-300 text-lg md:text-xl ${currentIndex === index ? 'opacity-100' : 'opacity-0'}`}
            >
              {example}
            </p>
          ))}
        </div>
      </div>
    </section>
  );
};

export default IntegrationsSection;