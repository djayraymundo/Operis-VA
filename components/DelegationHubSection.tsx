
import React, { useState, useEffect, useRef, forwardRef } from 'react';

// Custom hook for counting animation
const useCountUp = (end: number, duration: number = 2, isVisible: boolean) => {
  const [count, setCount] = useState(0);
  const frameRate = 1000 / 60;
  const totalFrames = Math.round(duration * 1000 / frameRate);
  
  useEffect(() => {
    if (!isVisible) return;
    
    let frame = 0;
    const counter = setInterval(() => {
      frame++;
      const progress = frame / totalFrames;
      // Using ease-out function for a smoother animation
      const easeOutProgress = 1 - Math.pow(1 - progress, 3); 
      setCount(Math.round(end * easeOutProgress));

      if (frame === totalFrames) {
        clearInterval(counter);
        setCount(end); // Ensure it ends on the exact number
      }
    }, frameRate);

    return () => clearInterval(counter);
  }, [end, duration, isVisible]);

  return count;
};

// Stat Card Component
const StatCard: React.FC<{
  value: number;
  label: string;
  prefix?: string;
  suffix?: string;
  isVisible: boolean;
}> = ({ value, label, prefix = '', suffix = '', isVisible }) => {
  const count = useCountUp(value, 2, isVisible);
  
  return (
    <div className="text-center">
      <p className="font-montserrat text-5xl md:text-6xl font-bold text-white tracking-tighter">
        {prefix}
        {count.toLocaleString()}
        {suffix}
      </p>
      <p className="mt-2 text-base text-gray-400 uppercase tracking-widest">{label}</p>
    </div>
  );
};

// Trust Logos
const trustLogos = [
  { src: 'https://logo.clearbit.com/google.com', name: 'Google' },
  { src: 'https://logo.clearbit.com/meta.com', name: 'Meta' },
  { src: 'https://logo.clearbit.com/amazon.com', name: 'Amazon' },
  { src: 'https://logo.clearbit.com/shopify.com', name: 'Shopify' },
  { src: 'https://logo.clearbit.com/salesforce.com', name: 'Salesforce' },
  { src: 'https://logo.clearbit.com/hubspot.com', name: 'HubSpot' },
];


const DelegationHubSection = forwardRef<HTMLElement>((props, ref) => {
    const [isVisible, setIsVisible] = useState(false);
    const sectionRef = useRef<HTMLDivElement>(null);

    useEffect(() => {
        const observer = new IntersectionObserver(
            ([entry]) => {
                if (entry.isIntersecting) {
                    setIsVisible(true);
                    if (sectionRef.current) {
                        observer.unobserve(sectionRef.current);
                    }
                }
            },
            { threshold: 0.2 } // Trigger when 20% is visible
        );

        const currentRef = sectionRef.current;
        if (currentRef) {
            observer.observe(currentRef);
        }

        return () => {
            if (currentRef) {
                observer.unobserve(currentRef);
            }
        };
    }, []);

    return (
        <section id="delegation" ref={ref} className="relative py-20 sm:py-28 scroll-mt-20 overflow-hidden">
            {/* Background AI/Tech pattern */}
            <div className="absolute inset-0 z-0 opacity-10 pointer-events-none" style={{
                backgroundImage: 'radial-gradient(#CFE3FE 0.5px, transparent 0.5px)',
                backgroundSize: '20px 20px',
            }}></div>
            <div className="absolute inset-0 z-0 bg-gradient-to-t from-black via-black/80 to-black pointer-events-none"></div>


            <div className="container mx-auto px-4 sm:px-6 lg:px-8 relative z-10" ref={sectionRef}>
                <div className={`max-w-3xl mx-auto text-center mb-16 transition-all duration-1000 ease-out ${isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'}`}>
                    <h2 className="font-playfair text-5xl md:text-6xl font-bold leading-tight">
                        <span className="text-white">Delegate 80% of </span> <span className="text-[#9F8151]">Your Workload</span>
                    </h2>
                    <p className="mt-6 text-lg text-gray-300">
                        Free up your time to focus on what matters most—scaling your business with elite, AI-powered virtual talent.
                    </p>
                </div>

                {/* Stats Section */}
                <div className={`grid grid-cols-1 md:grid-cols-3 gap-12 mb-20 transition-all duration-1000 ease-out ${isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'}`} style={{ transitionDelay: '200ms' }}>
                    <StatCard isVisible={isVisible} value={150} suffix="+" label="Clients Served" />
                    <StatCard isVisible={isVisible} value={50000} suffix="+" label="Hours Saved for Clients" />
                    <StatCard isVisible={isVisible} value={12} label="Industries Served" />
                </div>

                {/* Trust Signals */}
                <div className={`max-w-5xl mx-auto transition-all duration-1000 ease-out ${isVisible ? 'opacity-100' : 'opacity-0'}`} style={{ transitionDelay: '400ms' }}>
                    <p className="text-center text-gray-400 text-sm uppercase tracking-widest mb-8">Trusted by Industry Leaders & High-Growth Startups</p>
                    <div className="flex flex-wrap items-center justify-center gap-x-12 gap-y-8">
                        {trustLogos.map((logo, index) => (
                            <div 
                                key={index} 
                                className={`transition-all duration-500 ease-out ${isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-5'}`} 
                                style={{ transitionDelay: `${500 + index * 100}ms` }}
                            >
                                <img 
                                    src={logo.src} 
                                    alt={logo.name} 
                                    className="h-8 w-auto filter grayscale opacity-60 hover:grayscale-0 hover:opacity-100 transition-all duration-300"
                                    loading="lazy"
                                    width="100"
                                    height="32"
                                />
                            </div>
                        ))}
                    </div>
                </div>
            </div>
        </section>
    );
});

export default DelegationHubSection;
