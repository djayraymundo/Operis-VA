import React from 'react';
import ParticleCanvas from './ParticleCanvas';

const HeroSection: React.FC = () => {
  return (
    <section id="home" className="relative min-h-screen flex items-center justify-center text-center bg-ocean-dark overflow-hidden">
      <ParticleCanvas />

      <div className="container mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <h1 className="text-5xl md:text-8xl lg:text-9xl font-extrabold text-gray-50 leading-tight tracking-tight">
          operis
        </h1>
        <p className="mt-6 max-w-2xl mx-auto text-lg md:text-xl text-ocean-blue-200 font-mono tracking-wider">
          built by experts, delivered at scale
        </p>
      </div>
    </section>
  );
};

export default HeroSection;