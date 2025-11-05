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
      <section ref={ref} id="home" className="relative min-h-screen flex items-center justify-center text-center bg-transparent">
        {/* Gradient blurry circle */}
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[25rem] h-[25rem] md:w-[35rem] md:h-[35rem] bg-gradient-to-tr from-red-500/30 via-green-500/20 to-french-bistre/30 rounded-full filter blur-3xl opacity-40 animate-spin-slow"></div>
        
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