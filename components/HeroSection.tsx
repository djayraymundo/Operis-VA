
import React, { forwardRef } from 'react';

type HeroSectionProps = {
  onOpenBooking?: () => void;
};

const HeroSection = forwardRef<HTMLElement, HeroSectionProps>(({ onOpenBooking }, ref) => {
  return (
    <section ref={ref} id="home" className="relative min-h-screen flex items-center justify-center text-center bg-transparent">
      {/* ParticleCanvas and Blob are now in App.tsx to extend their visibility */}

      <div className="container mx-auto px-4 sm:px-6 lg:px-8 relative">
        <h1 className="font-montserrat text-5xl sm:text-6xl md:text-8xl lg:text-9xl font-extrabold text-gray-50 leading-tight tracking-tight">
          operis
        </h1>
        <p className="mt-8 max-w-2xl mx-auto text-lg sm:text-xl md:text-2xl text-platinum tracking-wider">
          AI-powered virtual assistants, delivered at scale
        </p>
        <div className="mt-8 flex justify-center">
          <button onClick={onOpenBooking} className="inline-block bg-french-bistre hover:bg-baby-blue/90 text-oxford-blue font-bold py-3 px-6 rounded-md shadow-md transition-colors">
            Hire a VA!
          </button>
        </div>
      </div>
    </section>
  );
});

export default HeroSection;