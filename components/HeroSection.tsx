
import React, { forwardRef, useState, useCallback, useEffect } from 'react';
import HireVAModal from './HireVAModal';

const HERO_IMAGES = [
  {
    src: "https://images.unsplash.com/photo-1620712943543-bcc4688e7485?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80",
    alt: "AI technology concept"
  },
  {
    src: "https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80",
    alt: "Professional working at computer"
  },
  {
    src: "https://images.unsplash.com/photo-1551288049-bebda4e38f71?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80",
    alt: "Digital dashboard analytics"
  },
  {
    src: "https://images.unsplash.com/photo-1522071820081-009f0129c71c?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80",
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
            animationDuration: '0.05s',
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
    }, 4000); // Change image every 4 seconds
    return () => clearInterval(interval);
  }, []);

  // Configuration for Typing Animation
  const typeSpeed = 0.06;
  const startDelay = 0.5; // Initial delay before typing starts

  // Text segments
  const line1_1 = "More ";
  const line1_2 = "time";
  const line1_3 = ".";

  const line2 = "Less stress.";

  const line3_1 = "Greater ";
  const line3_2 = "growth";
  const line3_3 = ".";

  const subHeadline = "AI-powered virtual assistants, delivered at scale";

  // Calculate delays
  const delay1 = startDelay;
  const delay2 = delay1 + line1_1.length * typeSpeed;
  const delay3 = delay2 + line1_2.length * typeSpeed;

  const delay4 = delay3 + line1_3.length * typeSpeed + 0.4; // + pause for new line

  const delay5 = delay4 + line2.length * typeSpeed + 0.4; // + pause for new line
  
  const delay6 = delay5 + line3_1.length * typeSpeed;
  const delay7 = delay6 + line3_2.length * typeSpeed;

  const subDelay = delay7 + line3_3.length * typeSpeed + 0.8; // Longer pause before subheadline

  return (
    <>
      <section ref={ref} id="home" className="relative min-h-screen flex items-center justify-center overflow-hidden pt-24 pb-12 lg:pt-0 lg:pb-0">
        {/* Seamless Background Layers */}
        <div className="absolute inset-0 z-0 opacity-5 pointer-events-none" style={{
            backgroundImage: 'radial-gradient(#CFE3FE 0.5px, transparent 0.5px)',
            backgroundSize: '20px 20px',
        }}></div>
        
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
          <div className="flex flex-col lg:flex-row items-center justify-between gap-12 xl:gap-20">
            
            {/* Left Column: Headline & CTA */}
            <div className="w-full lg:w-1/2 text-center lg:text-left z-20">
              <h1 
                className="font-montserrat text-4xl sm:text-5xl md:text-6xl lg:text-7xl xl:text-8xl font-extrabold text-gray-50 leading-tight tracking-tight mb-6 min-h-[1.2em]"
                aria-label="More time. Less stress. Greater growth."
              >
                <span className="block">
                    <AnimatedText text={line1_1} delay={delay1} speed={typeSpeed} />
                    <AnimatedText text={line1_2} className="text-french-bistre" delay={delay2} speed={typeSpeed} />
                    <AnimatedText text={line1_3} delay={delay3} speed={typeSpeed} />
                </span>
                <span className="block">
                     <AnimatedText text={line2} delay={delay4} speed={typeSpeed} />
                </span>
                <span className="block">
                    <AnimatedText text={line3_1} delay={delay5} speed={typeSpeed} />
                    <AnimatedText text={line3_2} className="text-french-bistre" delay={delay6} speed={typeSpeed} />
                    <AnimatedText text={line3_3} delay={delay7} speed={typeSpeed} />
                </span>
              </h1>
              <p className="mb-8 text-lg sm:text-xl md:text-2xl text-platinum tracking-wider max-w-2xl mx-auto lg:mx-0 h-8 md:h-auto" aria-label={subHeadline}>
                 <AnimatedText text={subHeadline} delay={subDelay} speed={typeSpeed * 0.6} />
              </p>
              <div 
                style={{ 
                  opacity: 0, 
                  animationName: 'typing-reveal',
                  animationDuration: '0.5s',
                  animationFillMode: 'forwards',
                  animationDelay: `${subDelay + subHeadline.length * (typeSpeed * 0.6) + 0.2}s` 
                }}
              >
                <button
                  onClick={openModal}
                  className="inline-block bg-french-bistre text-oxford-blue font-bold text-lg px-8 py-4 rounded-lg transition-all duration-300 transform hover:scale-110 shadow-lg focus:outline-none focus:ring-4 focus:ring-french-bistre/50 hover:animate-hero-button-glow"
                >
                  Hire a VA
                </button>
              </div>
            </div>

            {/* Right Column: Hero Graphic / Animated Carousel */}
            <div className="w-full lg:w-1/2 relative z-10 flex justify-center lg:justify-end">
               <div className="relative w-full max-w-2xl aspect-[4/3] lg:aspect-square rounded-3xl overflow-hidden shadow-2xl border border-white/10 animate-slide-in-bounce-right transform transition-all hover:scale-[1.02]">
                  
                  {/* Images Carousel */}
                  {HERO_IMAGES.map((img, index) => (
                    <div 
                      key={index}
                      className={`absolute inset-0 transition-opacity duration-1000 ease-in-out ${index === currentImageIndex ? 'opacity-100' : 'opacity-0'}`}
                    >
                       <img
                         src={img.src}
                         alt={img.alt}
                         className="w-full h-full object-cover"
                       />
                       {/* Subtle gradient overlay to blend image with theme */}
                       <div className="absolute inset-0 bg-gradient-to-tr from-oxford-blue/30 via-transparent to-transparent"></div>
                    </div>
                  ))}
               </div>
               
               {/* Decorative blurred blobs behind the image to ground it */}
               <div className="absolute -top-10 -right-10 w-40 h-40 bg-baby-blue/20 rounded-full filter blur-3xl -z-10"></div>
               <div className="absolute -bottom-10 -left-10 w-40 h-40 bg-french-bistre/20 rounded-full filter blur-3xl -z-10"></div>
            </div>

          </div>
        </div>
      </section>
      <HireVAModal isOpen={isModalOpen} onClose={closeModal} />
    </>
  );
});

export default React.memo(HeroSection);
