import React, { forwardRef, useState, useCallback } from 'react';
import HireVAModal from './HireVAModal';

const HeroSection = forwardRef<HTMLElement>((props, ref) => {
  const [isModalOpen, setIsModalOpen] = useState(false);

  const openModal = useCallback(() => {
    setIsModalOpen(true);
  }, []);

  const closeModal = useCallback(() => {
    setIsModalOpen(false);
  }, []);

  return (
    <>
      <section ref={ref} id="home" className="relative min-h-screen flex items-center justify-center text-center overflow-hidden">
        {/* Seamless Background Layers */}
        {/* Dot pattern */}
        <div className="absolute inset-0 z-0 opacity-5 pointer-events-none" style={{
            backgroundImage: 'radial-gradient(#CFE3FE 0.5px, transparent 0.5px)',
            backgroundSize: '20px 20px',
        }}></div>
        {/* Vignette effect to focus the center, allowing App.tsx background to show through */}
        <div className="absolute inset-0 z-0 bg-[radial-gradient(ellipse_at_center,transparent_20%,black)]"></div>
        
        {/* Main Halo - updated with theme colors and rotation */}
        <div className="absolute inset-0 z-0 flex items-center justify-center overflow-hidden [perspective:1000px]">
          <div 
            className="absolute w-[75vmin] h-[75vmin] rounded-full animate-halo-rotate-pulse filter blur-3xl"
            style={{
              background: 'conic-gradient(from 0deg at 50% 50%, rgba(7, 24, 57, 0.4) 0%, rgba(159, 129, 81, 0.5) 30%, rgba(207, 227, 254, 0.4) 60%, rgba(7, 24, 57, 0.4) 100%)'
            }}
          ></div>
        </div>

        {/* Additional Gradient "Bits" for Atmosphere */}
        <div className="absolute top-1/4 left-1/4 w-72 h-72 bg-baby-blue/10 rounded-full filter blur-3xl opacity-50 animate-blob [animation-delay:-2s] pointer-events-none"></div>
        <div className="absolute bottom-1/4 right-1/4 w-80 h-80 bg-french-bistre/10 rounded-full filter blur-3xl opacity-40 animate-blob [animation-delay:-4s] pointer-events-none"></div>


        <div className="container mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          <h1 className="font-montserrat text-5xl sm:text-6xl md:text-8xl lg:text-9xl font-extrabold text-gray-50 leading-tight tracking-tight">
            More time.<br />
            Less stress.<br />
            Greater growth.
          </h1>
          <p className="mt-4 max-w-2xl mx-auto text-lg sm:text-xl md:text-2xl text-platinum tracking-wider">
            AI-powered virtual assistants, delivered at scale
          </p>
          <div className="mt-8">
            <button
              onClick={openModal}
              className="inline-block bg-french-bistre text-oxford-blue font-bold text-lg px-8 py-4 rounded-lg transition-all duration-300 transform hover:scale-110 shadow-lg focus:outline-none focus:ring-4 focus:ring-french-bistre/50 hover:animate-hero-button-glow"
            >
              Hire a VA
            </button>
          </div>
        </div>
      </section>
      <HireVAModal isOpen={isModalOpen} onClose={closeModal} />
    </>
  );
});

export default React.memo(HeroSection);