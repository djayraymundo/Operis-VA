
import React, { useState, useEffect, useRef, forwardRef } from 'react';
import { TESTIMONIALS } from '../constants';
import type { Testimonial } from '../types';

const TestimonialCard: React.FC<{ testimonial: Testimonial }> = ({ testimonial }) => (
  <div className="flex-shrink-0 w-[90vw] md:w-[60vw] lg:w-[40vw] xl:w-[32rem] bg-oxford-blue/50 p-8 rounded-2xl border border-oxford-blue/50 shadow-lg mx-4 transition-all duration-300 ease-in-out hover:scale-[1.03] hover:shadow-baby-blue/20">
    <p className="font-playfair text-xl lg:text-2xl italic text-gray-300 mb-8 h-40">
      "{testimonial.quote}"
    </p>
    <div className="flex items-center justify-between">
      <div className="flex items-center">
        {testimonial.profilePic}
        <div className="ml-4">
          <div className="font-raleway font-bold text-white text-lg">{testimonial.name}</div>
          <div className="font-raleway text-baby-blue">{testimonial.title}</div>
        </div>
      </div>
      <div className="opacity-60">
        {testimonial.companyLogo}
      </div>
    </div>
  </div>
);


const TestimonialsSection = forwardRef<HTMLElement>((props, ref) => {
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
  
  // We duplicate the testimonials to create a seamless looping effect
  const duplicatedTestimonials = [...TESTIMONIALS, ...TESTIMONIALS];

  return (
    <section id="testimonials" ref={ref} className="py-24 sm:py-32 scroll-mt-20 overflow-hidden">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8" ref={sectionRef}>
        <div className={`text-center mb-16 transition-all duration-1000 ease-out ${isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'}`}>
          <h2 className="font-playfair text-4xl md:text-5xl font-bold">
            <span className="text-white">What</span> <span className="text-[#76c4c9]">Our Clients Say</span>
          </h2>
          <p className="mt-4 text-lg text-gray-400 max-w-2xl mx-auto">
            Hear from businesses we've helped transform.
          </p>
        </div>
      </div>
      <div className={`relative w-full transition-opacity duration-1000 ease-out ${isVisible ? 'opacity-100' : 'opacity-0'}`} style={{ transitionDelay: '200ms' }}>
        {/* The marquee container */}
        <div className="flex animate-marquee w-max">
          {duplicatedTestimonials.map((testimonial, index) => (
            <TestimonialCard key={index} testimonial={testimonial} />
          ))}
        </div>
      </div>
    </section>
  );
});

export default TestimonialsSection;
