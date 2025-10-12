
import React, { useState, useEffect, useRef, forwardRef } from 'react';
import { SERVICES } from '../constants';
import type { Service } from '../types';

const ServiceCard: React.FC<{ service: Service }> = ({ service }) => (
  <div className="group relative bg-gradient-to-br from-oxford-blue/80 to-oxford-blue/60 p-6 sm:p-8 rounded-2xl border border-oxford-blue/50 shadow-lg transition-all duration-300 ease-in-out hover:border-baby-blue/80 hover:-translate-y-2 hover:scale-[1.03] hover:shadow-2xl hover:shadow-baby-blue/20 h-full">
    {/* Subtle glow effect */}
    <div className="absolute inset-0 bg-baby-blue/10 rounded-2xl opacity-0 group-hover:opacity-100 transition-opacity duration-300 blur-md"></div>
    
    <div className="relative z-10">
      <div className="mb-6 transition-transform duration-300 ease-in-out group-hover:-translate-y-1.5">
          {service.icon}
      </div>
      <h3 className="font-montserrat text-2xl font-bold text-white mb-2">{service.title}</h3>
      <p className="text-gray-400">{service.description}</p>
    </div>
  </div>
);

const ServicesSection = forwardRef<HTMLElement>((props, ref) => {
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

  return (
    <section id="services" ref={ref} className="py-20 sm:py-28 scroll-mt-20">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8" ref={sectionRef}>
        <div className={`text-center mb-16 transition-all duration-1000 ease-out ${isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'}`}>
          <h2 className="font-playfair text-4xl md:text-5xl font-bold">
            <span className="text-white">Our</span> <span className="text-[#76c4c9]">services</span>
          </h2>
          <p className="mt-4 text-lg text-gray-400 max-w-2xl mx-auto">
            We provide a suite of services to automate, innovate, and elevate your business.
          </p>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {SERVICES.map((service, index) => (
            <div
              key={index}
              className={`transition-all duration-1000 ease-out ${isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'}`}
              style={{ transitionDelay: `${index * 100}ms` }}
            >
              <ServiceCard service={service} />
            </div>
          ))}
        </div>
      </div>
    </section>
  );
});

export default ServicesSection;
