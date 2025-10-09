
import React, { useState, useEffect } from 'react';
import { TESTIMONIALS } from '../constants';

const TestimonialsSection: React.FC = () => {
  const [currentIndex, setCurrentIndex] = useState(0);

  useEffect(() => {
    const timer = setTimeout(() => {
      setCurrentIndex((prevIndex) => (prevIndex + 1) % TESTIMONIALS.length);
    }, 5000);
    return () => clearTimeout(timer);
  }, [currentIndex]);
  
  const goToSlide = (slideIndex: number) => {
    setCurrentIndex(slideIndex);
  };

  return (
    <section id="testimonials" className="py-20 sm:py-28 bg-ocean-blue-950/30 scroll-mt-20">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-extrabold text-white">What Our Clients Say</h2>
          <p className="mt-4 text-lg text-gray-400 max-w-2xl mx-auto">
            Hear from businesses we've helped transform.
          </p>
        </div>
        <div className="relative max-w-3xl mx-auto h-72">
          {TESTIMONIALS.map((testimonial, index) => (
            <div
              key={index}
              className={`absolute w-full transition-opacity duration-700 ease-in-out ${index === currentIndex ? 'opacity-100' : 'opacity-0'}`}
            >
              <div className="bg-ocean-blue-950/50 p-8 rounded-xl border border-ocean-blue-900 shadow-lg text-center">
                <p className="text-xl italic text-gray-300 mb-6">"{testimonial.quote}"</p>
                <div className="font-bold text-white text-lg">{testimonial.name}</div>
                <div className="text-ocean-blue-400">{testimonial.title}, {testimonial.company}</div>
              </div>
            </div>
          ))}
        </div>
        <div className="flex justify-center mt-8 space-x-3">
            {TESTIMONIALS.map((_, index) => (
                <button
                    key={index}
                    onClick={() => goToSlide(index)}
                    className={`w-3 h-3 rounded-full transition ${currentIndex === index ? 'bg-ocean-blue-500' : 'bg-ocean-blue-800 hover:bg-ocean-blue-700'}`}
                    aria-label={`Go to slide ${index + 1}`}
                ></button>
            ))}
        </div>
      </div>
    </section>
  );
};

export default TestimonialsSection;