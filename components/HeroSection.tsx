
import React, { forwardRef } from 'react';

const HeroSection = forwardRef<HTMLElement>((props, ref) => {
  return (
    <section ref={ref} id="home" className="relative min-h-screen flex items-center justify-center text-center bg-transparent">
      {/* ParticleCanvas and Blob are now in App.tsx to extend their visibility */}

      <div className="container mx-auto px-4 sm:px-6 lg:px-8 relative">
        <h1 className="text-5xl sm:text-6xl md:text-8xl lg:text-9xl font-extrabold text-gray-50 leading-tight tracking-tight">
          operis
        </h1>
        <p className="mt-8 max-w-2xl mx-auto text-lg sm:text-xl md:text-2xl text-ocean-blue-200 font-mono tracking-wider">
          AI-powered virtual assistants, delivered at scale
        </p>
      </div>
    </section>
  );
});

export default HeroSection;
