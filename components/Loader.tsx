import React from 'react';

const Loader: React.FC = () => {
  return (
    <div 
      id="loader" 
      className="fixed inset-0 z-[10000] flex items-center justify-center bg-ocean-dark animate-loader-fade-out"
      aria-busy="true"
      aria-live="polite"
    >
      <div className="relative text-7xl md:text-9xl font-extrabold tracking-widest text-gray-800">
        OPERIS
        <div 
          className="absolute top-0 left-0 h-full overflow-hidden text-ocean-blue-400 animate-fill-bar"
          aria-hidden="true"
        >
          OPERIS
        </div>
      </div>
    </div>
  );
};

export default Loader;