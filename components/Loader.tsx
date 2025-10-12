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
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[50rem] h-[50rem] bg-baby-blue/30 rounded-full filter blur-3xl opacity-40 animate-blob"></div>
        <div className="absolute top-1/2 left-1/2 -translate-x-1/4 -translate-y-1/4 w-[40rem] h-[40rem] bg-french-bistre/20 rounded-full filter blur-3xl opacity-30 animate-blob [animation-delay:-3s]"></div>
      </div>

      {/* Loading Content */}
      <div className="relative z-10">
        {/* Base Layer */}
        <div className="flex items-center gap-4">
          <img 
            src="https://github.com/djayraymundo/opeislogos/blob/cbf020b5027de58fa4cc6a952a85e3e61dd4aca2/2White.png?raw=true" 
            alt="Operis Logo" 
            className="h-16 md:h-24 opacity-30" 
          />
          <span className="text-7xl md:text-9xl font-extrabold tracking-widest text-oxford-blue">
            OPERIS
          </span>
        </div>
        
        {/* Animated Overlay Layer */}
        <div 
          className="absolute top-0 left-0 h-full w-full overflow-hidden animate-fill-bar"
          aria-hidden="true"
        >
          <div className="flex items-center gap-4">
            <img 
              src="https://github.com/djayraymundo/opeislogos/blob/cbf020b5027de58fa4cc6a952a85e3e61dd4aca2/2White.png?raw=true" 
              alt="" 
              className="h-16 md:h-24"
            />
            <span className="text-7xl md:text-9xl font-extrabold tracking-widest text-baby-blue">
              OPERIS
            </span>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Loader;