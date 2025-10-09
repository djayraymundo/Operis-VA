import React from 'react';

const HeroSection: React.FC = () => {
  return (
    <section id="home" className="relative py-24 md:py-36 lg:py-48 text-center bg-grid-white/[0.05]">
      <div className="absolute top-0 left-0 right-0 h-20 z-40 pointer-events-none">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8 h-full flex items-center">
          <a href="#" className="flex-shrink-0 pointer-events-auto">
            <h1 className="text-2xl font-bold text-white">
              Ocean
            </h1>
          </a>
        </div>
      </div>
       <div className="absolute pointer-events-none inset-0 flex items-center justify-center bg-ocean-dark [mask-image:radial-gradient(ellipse_at_center,transparent_20%,black)]"></div>
      <div className="container mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <h1 className="text-4xl md:text-6xl lg:text-7xl font-extrabold text-white leading-tight">
          Ocean – Operations as a Service.
        </h1>
        <p className="mt-6 max-w-2xl mx-auto text-lg md:text-xl text-gray-300">
          Flexible automation and workflow solutions, built by experts, delivered at scale.
        </p>
        <div className="mt-10">
          <a
            href="#contact"
            className="inline-block bg-ocean-blue-600 text-white font-bold text-lg px-8 py-4 rounded-lg hover:bg-ocean-blue-700 transition duration-300 transform hover:scale-105"
          >
            Get Started
          </a>
        </div>
      </div>
    </section>
  );
};

export default HeroSection;