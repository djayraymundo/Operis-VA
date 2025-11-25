
import React, { useState, useEffect, useRef, forwardRef, useCallback } from 'react';
import { PRICING_PLANS } from '../constants';
import type { PricingPlan } from '../types';
import HireVAModal from './HireVAModal';

const CheckIcon = () => (
  <svg className="w-5 h-5 text-baby-blue mr-3 flex-shrink-0" fill="none" viewBox="0 0 24 24" stroke="currentColor">
    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
  </svg>
);

const PricingCard: React.FC<{ plan: PricingPlan; onSelect: () => void }> = ({ plan, onSelect }) => {
  return (
    <div 
      className={`relative flex flex-col h-full p-8 rounded-2xl border transition-all duration-300 group hover:-translate-y-2 hover:shadow-2xl ${
        plan.isPopular 
          ? 'bg-gradient-to-b from-oxford-blue/90 to-oxford-blue/70 border-baby-blue/50 shadow-xl shadow-baby-blue/10' 
          : 'bg-oxford-blue/50 border-white/10 hover:border-baby-blue/30'
      }`}
    >
      {plan.isPopular && (
        <div className="absolute -top-4 left-1/2 -translate-x-1/2 bg-gradient-to-r from-french-bistre to-[#bfa375] text-oxford-blue text-xs font-bold px-4 py-1.5 rounded-full uppercase tracking-widest shadow-lg">
          Most Popular
        </div>
      )}

      <div className="mb-6 text-center">
        <h3 className="font-playfair text-2xl font-bold text-white mb-3 tracking-wide">{plan.name}</h3>
        <p className="text-gray-400 text-sm leading-relaxed h-16 flex items-center justify-center">
          {plan.description}
        </p>
      </div>

      <div className="flex-grow mb-8">
        <ul className="space-y-4">
          {plan.features.map((feature, idx) => (
            <li key={idx} className="flex items-start text-gray-300 text-sm">
              <CheckIcon />
              <span className="leading-tight">{feature}</span>
            </li>
          ))}
        </ul>
      </div>

      <div className="mt-auto">
        <button
          onClick={onSelect}
          className={`w-full py-3 rounded-lg font-bold text-sm md:text-base transition-all duration-300 ${
            plan.isPopular
              ? 'bg-baby-blue text-oxford-blue hover:bg-white hover:scale-[1.02]'
              : 'bg-transparent border border-baby-blue text-baby-blue hover:bg-baby-blue hover:text-oxford-blue'
          }`}
        >
          {plan.cta || "Get Started"}
        </button>
      </div>
    </div>
  );
};

const PricingSection = forwardRef<HTMLElement>((props, ref) => {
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
    <section id="pricing" ref={ref} className="py-20 sm:py-28 scroll-mt-20 relative overflow-hidden">
       {/* Background effects - subtle glow */}
       <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[60vw] h-[60vw] bg-french-bistre/5 rounded-full filter blur-[100px] -z-10 pointer-events-none"></div>

      <div className="container mx-auto px-4 sm:px-6 lg:px-8" ref={sectionRef}>
        <div className={`text-center mb-16 transition-all duration-1000 ease-out ${isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'}`}>
          <h2 className="font-playfair text-5xl md:text-6xl font-bold">
            <span className="text-white">Simple</span> <span className="text-[#9F8151]">Pricing Plans</span>
          </h2>
          <p className="mt-4 text-lg text-gray-300 max-w-2xl mx-auto">
            Choose the perfect level of support for your business stage. No hidden fees, just results.
          </p>
        </div>

        {/* Updated grid for 4 items: Use lg:grid-cols-2 and xl:grid-cols-4 for better responsiveness */}
        <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-4 gap-6 max-w-[90rem] mx-auto">
          {PRICING_PLANS.map((plan, index) => (
            <div
              key={index}
              className={`transition-all duration-1000 ease-out h-full ${isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'}`}
              style={{ transitionDelay: `${index * 150}ms` }}
            >
              <PricingCard plan={plan} onSelect={openModal} />
            </div>
          ))}
        </div>
      </div>

      <HireVAModal isOpen={isModalOpen} onClose={closeModal} />
    </section>
  );
});

export default PricingSection;
