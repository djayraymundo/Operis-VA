import React from 'react';

const Loader: React.FC = () => {
  return (
    <div 
      id="loader" 
      className="fixed inset-0 z-[10000] flex items-center justify-center bg-gradient-to-br from-oxford-blue to-black animate-loader-fade-out overflow-hidden"
      aria-busy="true"
      aria-live="polite"
    >
      {/* Background Gradient Blobs */}
      <div className="absolute w-full h-full z-0">
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[50rem] h-[50rem] bg-baby-blue/30 rounded-full filter blur-3xl opacity-40 animate-blob"></div>
        <div className="absolute top-1/2 left-1/2 -translate-x-1/4 -translate-y-1/4 w-[40rem] h-[40rem] bg-french-bistre/20 rounded-full filter blur-3xl opacity-30 animate-blob [animation-delay:-3s]"></div>
        <div className="absolute top-1/2 left-1/2 -translate-x-2/3 -translate-y-1/3 w-[45rem] h-[45rem] bg-platinum/20 rounded-full filter blur-3xl opacity-30 animate-blob [animation-delay:-1.5s]"></div>
        <div className="absolute top-1/2 left-1/2 -translate-x-1/3 -translate-y-2/3 w-[40rem] h-[40rem] bg-amethyst/20 rounded-full filter blur-3xl opacity-30 animate-blob [animation-delay:-4.5s]"></div>
      </div>

  {/* Loading Text with logo to the left (centered vertically) */}
  <div className="relative z-10 flex items-center gap-6">
        {/* Inline-sized logo matching text size. Uses em-based sizing so it scales with the font-size. */}
        <img
          src="https://github.com/djayraymundo/opeislogos/blob/cbf020b5027de58fa4cc6a952a85e3e61dd4aca2/2White.png?raw=true"
          alt="Operis logo"
          className="inline-block object-contain align-baseline loader-logo"
          style={{ width: '2.0em', height: '2.0em' }}
          aria-hidden={false}
        />

        <div className="relative text-7xl md:text-9xl font-extrabold tracking-widest text-gray-800 leading-none">
          OPERIS
          <div
            className="absolute top-0 left-0 h-full overflow-hidden text-baby-blue animate-karaoke-loader"
            aria-hidden="true"
          >
            OPERIS
          </div>
        </div>
      </div>

      {/* Local subtle animation for the logo: a gentle float/pulse. Respects prefers-reduced-motion. */}
      <style>{`
        @media (prefers-reduced-motion: no-preference) {
          @keyframes operisLogoFloat {
            0% { transform: translateY(0) scale(1); }
            50% { transform: translateY(-4%) scale(1.02); }
            100% { transform: translateY(0) scale(1); }
          }
          #loader img[alt="Operis logo"] {
            animation: operisLogoFloat 3.5s ease-in-out infinite;
            transform-origin: center;
          }
        }

        /* Slightly larger logo on md+ screens to match bigger text */
        @media (min-width: 768px) {
          #loader img[alt="Operis logo"].loader-logo {
            width: 3.5em !important;
            height: 3.5em !important;
          }
        }

        @media (min-width: 1024px) {
          #loader img[alt="Operis logo"].loader-logo {
            width: 5.0em !important;
            height: 5.0em !important;
          }
        }
      `}</style>
    </div>
  );
};

export default Loader;
