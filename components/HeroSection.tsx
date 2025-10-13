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
        <div className="container mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          <h1 className="font-montserrat text-5xl sm:text-6xl md:text-8xl lg:text-9xl font-extrabold text-gray-50 leading-tight tracking-tight">
            operis
          </h1>
          <p className="mt-4 max-w-2xl mx-auto text-lg sm:text-xl md:text-2xl text-platinum tracking-wider">
            AI-powered virtual assistants, delivered at scale
          </p>
          <div className="mt-8">
            <button
              onClick={openModal}
              className="inline-block bg-french-bistre text-oxford-blue font-bold text-lg px-8 py-4 rounded-lg hover:bg-baby-blue transition-all duration-300 transform hover:scale-105 shadow-lg hover:shadow-baby-blue/30 focus:outline-none focus:ring-4 focus:ring-french-bistre/50"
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
