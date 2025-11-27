
import React, { forwardRef, useState, useCallback, useEffect } from 'react';
import HireVAModal from './HireVAModal';

const HERO_IMAGES = [
  {
    src: "https://images.unsplash.com/photo-1620712943543-bcc4688e7485?ixlib=rb-4.0.3&auto=format&fit=crop&w=1200&q=80",
    alt: "AI technology concept"
  },
  {
    src: "https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?ixlib=rb-4.0.3&auto=format&fit=crop&w=1200&q=80",
    alt: "Professional working at computer"
  },
  {
    src: "https://images.unsplash.com/photo-1551288049-bebda4e38f71?ixlib=rb-4.0.3&auto=format&fit=crop&w=1200&q=80",
    alt: "Digital dashboard analytics"
  },
  {
    src: "https://images.unsplash.com/photo-1522071820081-009f0129c71c?ixlib=rb-4.0.3&auto=format&fit=crop&w=1200&q=80",
    alt: "Business team collaborating"
  },
];

// Helper component for typing animation
const AnimatedText = ({ text, className = "", delay = 0, speed = 0.05 }: { text: string, className?: string, delay?: number, speed?: number }) => {
  return (
    <span className={`${className} inline-block whitespace-pre-wrap`} aria-hidden="true">
      {text.split('').map((char, index) => (
        <span
          key={index}
          style={{
            opacity: 0,
            animationName: 'typing-reveal',
            animationDuration: '0.10s',
            animationFillMode: 'forwards',
            animationDelay: `${delay + index * speed}s`,
          }}
        >
          {char}
        </span>
      ))}
    </span>
  );
};

const HeroSection = forwardRef<HTMLElement>((props, ref) => {
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [currentImageIndex, setCurrentImageIndex] = useState(0);

  const openModal = useCallback(() => {
    setIsModalOpen(true);
  }, []);

  const closeModal = useCallback(() => {
    setIsModalOpen(false);
  }, []);

  useEffect(() => {
    const interval = setInterval(() => {
      setCurrentImageIndex((prev) => (prev + 1) % HERO_IMAGES.length);
    }, 7000); // Change image every 7 seconds
    return () => clearInterval(interval);
  }, []);

  // Configuration for Typing Animation
  const typeSpeed = 0.05;
  const startDelay = 0.5; // Initial delay before typing starts

  // Text segments
  const line1_1 = "Delegate ";
  const line1_2 = "smarter";
  const line1_3 = ".";

  const line2_1 = "Scale ";
  const line2_2 = "faster";
  const line2_3 = ".";

  const subHeadline = "Operis VAs help you buy back your time with AI-powered systems and world-class executive support";

  // Calculate delays
  const delay1 = startDelay;
  const delay2 = delay1 + line1_1.length * typeSpeed;
  const delay3 = delay2 + line1_2.length * typeSpeed;

  const delay4 = delay3 + line1_3.length * typeSpeed + 0.4; // Pause for new line

  const delay5 = delay4 + line2_1.length * typeSpeed;
  const delay6 = delay5 + line2_2.length * typeSpeed;
  
  const subDelay = delay6 + line2_3.length * typeSpeed + 0.6; // Longer pause before subheadline

  // Function to calculate card styles for the shuffle effect
  const getCardStyle = (index: number) => {
    const totalImages = HERO_IMAGES.length;
    // Calculate relative position in the stack (0 is front, 1 is second, etc.)
    const offset = (index - currentImageIndex + totalImages) % totalImages;

    // Base transition
    const transition = 'all 800ms cubic-bezier(0.4, 0, 0.2, 1)';

    if (offset === 0) {
      // Front Card (Active)
      return {
        zIndex: 30,
        opacity: 1,
        transform: 'scale(1) translateX(0) translateY(0) rotate(0deg)',
        filter: 'brightness(1)',
        transition
      };
    } else if (offset === 1) {
      // Second Card (Waiting)
      return {
        zIndex: 20,
        opacity: 0.9,
        transform: 'scale(0.95) translateX(40px) translateY(-10px) rotate(4deg)',
        filter: 'brightness(0.6)',
        transition
      };
    } else if (offset === 2) {
      // Third Card (Deep Stack)
      return {
        zIndex: 10,
        opacity: 0.6,
        transform: 'scale(0.90) translateX(80px) translateY(-20px) rotate(8deg)',
        filter: 'brightness(0.4)',
        transition
      };
    } else {
      // Exiting/Recycling Card (The one that just left the front)
      return {
        zIndex: 40, // Briefly on top while exiting
        opacity: 0,
        // Mimic flying off to the side
        transform: 'scale(1.1) translateX(150px) translateY(80px) rotate(15deg)',
        filter: 'brightness(1)',
        transition,
        pointerEvents: 'none'
      };
    }
  };

  return (
    <>
      <section ref={ref} id="home" className="relative min-h-screen flex items-center justify-center overflow-hidden pt-24 pb-12 lg:pt-0 lg:pb-0">
        {/* Seamless Background Layers */}
        <div className="absolute inset-0 z-0 opacity-5 pointer-events-none" style={{
            backgroundImage: 'radial-gradient(#CFE3FE 0.5px, transparent 0.5px)',
            backgroundSize: '20px 20px',
        }}></div>
        
        {/* Additional Gradient "Bits" for Atmosphere */}
        <div className="absolute top-1/4 left-1/4 w-72 h-72 bg-baby-blue/10 rounded-full filter blur-3xl opacity-50 animate-blob [animation-delay:-2s] pointer-events-none"></div>
        <div className="absolute bottom-1/4 right-1/4 w-80 h-80 bg-french-bistre/10 rounded-full filter blur-3xl opacity-40 animate-blob [animation-delay:-4s] pointer-events-none"></div>


        <div className="container mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          <div className="flex flex-col lg:flex-row items-center justify-between gap-12 xl:gap-20">
            
            {/* Left Column: Headline & CTA */}
            <div className="w-full lg:w-1/2 text-center lg:text-left z-20">
              <h1 
                className="font-montserrat text-4xl sm:text-5xl md:text-6xl lg:text-7xl xl:text-8xl font-extrabold text-gray-50 leading-tight tracking-tight mb-6 min-h-[1.2em]"
                aria-label="Delegate smarter. Scale faster."
              >
                <span className="block">
                    <AnimatedText text={line1_1} delay={delay1} speed={typeSpeed} />
                    <AnimatedText text={line1_2} className="text-french-bistre" delay={delay2} speed={typeSpeed} />
                    <AnimatedText text={line1_3} delay={delay3} speed={typeSpeed} />
                </span>
                <span className="block">
                    <AnimatedText text={line2_1} delay={delay4} speed={typeSpeed} />
                    <AnimatedText text={line2_2} className="text-french-bistre" delay={delay5} speed={typeSpeed} />
                    <AnimatedText text={line2_3} delay={delay6} speed={typeSpeed} />
                </span>
              </h1>
              <p className="mb-8 text-lg sm:text-xl md:text-2xl text-platinum tracking-wider max-w-2xl mx-auto lg:mx-0 h-16 md:h-auto" aria-label={subHeadline}>
                 <AnimatedText text={subHeadline} delay={subDelay} speed={typeSpeed * 0.5} />
              </p>
              <div 
                className="flex flex-col items-center lg:items-start gap-6"
                style={{ 
                  opacity: 0, 
                  animationName: 'typing-reveal',
                  animationDuration: '0.5s',
                  animationFillMode: 'forwards',
                  animationDelay: `${subDelay + subHeadline.length * (typeSpeed * 0.5) + 0.2}s` 
                }}
              >
                <button
                  onClick={openModal}
                  className="inline-block bg-french-bistre text-oxford-blue font-bold text-lg px-8 py-4 rounded-lg transition-all duration-300 transform hover:scale-110 shadow-lg focus:outline-none focus:ring-4 focus:ring-french-bistre/50 hover:animate-hero-button-glow"
                >
                  Discovery Call
                </button>

                <a 
                  href="#pricing"
                  onClick={(e) => {
                    e.preventDefault();
                    document.getElementById('pricing')?.scrollIntoView({ behavior: 'smooth' });
                  }}
                  className="group flex items-center text-platinum hover:text-baby-blue transition-colors duration-300 text-lg font-medium"
                >
                  See Our Packages 
                  <svg className="w-5 h-5 ml-2 transform transition-transform duration-300 group-hover:translate-x-1" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 8l4 4m0 0l-4 4m4-4H3" />
                  </svg>
                </a>
              </div>
            </div>

            {/* Right Column: Animated Card Stack */}
            <div className="w-full lg:w-1/2 relative z-10 flex items-center justify-center lg:justify-end perspective-1000 mt-12 lg:mt-0">
               {/* Updated container dimensions for much larger cards on big screens */}
               <div className="relative w-[280px] h-[380px] sm:w-[340px] sm:h-[460px] md:w-[420px] md:h-[560px] lg:w-[480px] lg:h-[640px] xl:w-[550px] xl:h-[730px] transition-all duration-300">
                  {HERO_IMAGES.map((img, index) => {
                    const style = getCardStyle(index);
                    return (
                      <div 
                        key={index}
                        className="absolute top-0 left-0 w-full h-full rounded-3xl overflow-hidden bg-oxford-blue"
                        style={style as React.CSSProperties}
                      >
                         <img
                           src={img.src}
                           alt={img.alt}
                           className="w-full h-full object-cover"
                           loading="eager"
                           decoding="async"
                         />
                         {/* Gradient Overlay for depth */}
                         <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent"></div>
                         
                         {/* Card Shine Effect */}
                         <div className="absolute inset-0 bg-gradient-to-tr from-white/10 to-transparent opacity-50 pointer-events-none"></div>
                      </div>
                    );
                  })}
               </div>
               
               {/* Decorative blurred blobs behind the image to ground it */}
               <div className="absolute top-1/2 right-0 md:right-10 w-64 h-64 bg-baby-blue/20 rounded-full filter blur-[80px] -z-10 -translate-y-1/2 animate-pulse-gentle"></div>
            </div>

          </div>
        </div>
      </section>
      <HireVAModal isOpen={isModalOpen} onClose={closeModal} />
    </>
  );
});

export default React.memo(HeroSection);
