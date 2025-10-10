import React from 'react';

const Loader: React.FC = () => {
  return (
    <div 
      id="loader" 
      className="fixed inset-0 z-[10000] flex items-center justify-center bg-black animate-loader-fade-out overflow-hidden"
      aria-busy="true"
      aria-live="polite"
    >
      {/* Background Gradient Blobs */}
      <div className="absolute w-full h-full z-0">
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[50rem] h-[50rem] bg-ocean-blue-700/30 rounded-full filter blur-3xl opacity-40 animate-blob"></div>
        <div className="absolute top-1/2 left-1/2 -translate-x-1/4 -translate-y-1/4 w-[40rem] h-[40rem] bg-purple-600/20 rounded-full filter blur-3xl opacity-30 animate-blob [animation-delay:-3s]"></div>
      </div>

      {/* Loading Text */}
      <div className="relative z-10 text-7xl md:text-9xl font-extrabold tracking-widest text-ocean-blue-950">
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