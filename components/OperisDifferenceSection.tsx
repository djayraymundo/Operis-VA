
import React, { useState, useEffect, useRef, forwardRef } from 'react';

// --- Icons ---

const HubIcon = () => (
  <svg xmlns="http://www.w3.org/2000/svg" className="w-16 h-16 text-baby-blue" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1}>
    <path strokeLinecap="round" strokeLinejoin="round" d="M17 20h5v-2a3 3 0 00-5.356-1.857M17 20H7m10 0v-2c0-.656-.126-1.283-.356-1.857M7 20H2v-2a3 3 0 015.356-1.857M7 20v-2c0-.656.126-1.283.356-1.857m0 0a5.002 5.002 0 019.288 0M15 7a3 3 0 11-6 0 3 3 0 016 0zm6 3a2 2 0 11-4 0 2 2 0 014 0zM7 10a2 2 0 11-4 0 2 2 0 014 0z" />
  </svg>
);

const AcademyIcon = () => (
  <svg xmlns="http://www.w3.org/2000/svg" className="w-16 h-16 text-french-bistre" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1}>
    <path strokeLinecap="round" strokeLinejoin="round" d="M12 14l9-5-9-5-9 5 9 5z" />
    <path strokeLinecap="round" strokeLinejoin="round" d="M12 14l6.16-3.422a12.083 12.083 0 01.665 6.479A11.952 11.952 0 0012 20.055a11.952 11.952 0 00-6.824-2.998 12.078 12.078 0 01.665-6.479L12 14z" />
    <path strokeLinecap="round" strokeLinejoin="round" d="M12 14l9-5-9-5-9 5 9 5zm0 0l6.16-3.422a12.083 12.083 0 01.665 6.479A11.952 11.952 0 0012 20.055a11.952 11.952 0 00-6.824-2.998 12.078 12.078 0 01.665-6.479L12 14zm-4 6v-7.5l4-2.222" />
  </svg>
);

const DigitalIcon = () => (
  <svg xmlns="http://www.w3.org/2000/svg" className="w-16 h-16 text-baby-blue" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1}>
    <path strokeLinecap="round" strokeLinejoin="round" d="M19.428 15.428a2 2 0 00-1.022-.547l-2.384-.477a6 6 0 00-3.86.517l-.318.158a6 6 0 01-3.86.517L6.05 15.21a2 2 0 00-1.806.547M8 4h8l-1 1v5.172a2 2 0 00.586 1.414l5 5c1.26 1.26.367 3.414-1.415 3.414H4.828c-1.782 0-2.674-2.154-1.414-3.414l5-5A2 2 0 009 10.172V5L8 4z" />
  </svg>
);

const CheckMark = () => (
  <svg className="w-5 h-5 text-french-bistre mr-3 flex-shrink-0 mt-0.5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
  </svg>
);

const Pillars = [
  {
    title: "Operis Virtual Hub",
    subtitle: "VA Services",
    icon: <HubIcon />,
    description: "Elite human talent, vetted and matched to your specific business needs.",
    items: [
      "Fractional, part-time, full-time VAs",
      "Executive VAs",
      "Social Media & Marketing VAs",
      "AI-powered VAs (GHL, automations, n8n, Zapier)"
    ],
    accent: "border-baby-blue/30"
  },
  {
    title: "Operis VA Academy",
    subtitle: "Training & Certification",
    icon: <AcademyIcon />,
    description: "Every VA undergoes rigorous training to ensure Day 1 readiness.",
    items: [
      "Advanced AI usage training",
      "Virtual Assistant systems mastery",
      "Productivity workflows",
      "Communication excellence",
      "Certification process before deployment"
    ],
    accent: "border-french-bistre/50 shadow-french-bistre/20",
    isCenter: true
  },
  {
    title: "Operis Digital",
    subtitle: "Automation & AI Agents",
    icon: <DigitalIcon />,
    description: "We build the systems that sleep while you earn.",
    items: [
      "Workflow design & optimization",
      "AI agent creation",
      "Automations for sales, operations, and marketing",
      "SOP and systems building"
    ],
    accent: "border-baby-blue/30"
  }
];

const OperisDifferenceSection = forwardRef<HTMLElement>((props, ref) => {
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
      { threshold: 0.15 }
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
    <section id="difference" ref={ref} className="relative py-24 sm:py-32 scroll-mt-20 overflow-hidden bg-black">
      {/* Dynamic Background */}
      <div className="absolute inset-0 z-0">
          <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[80vw] h-[40vw] bg-oxford-blue/20 rounded-full filter blur-[120px] opacity-40"></div>
          <div className="absolute top-0 left-0 w-full h-full bg-[radial-gradient(circle_at_50%_50%,transparent_10%,rgba(0,0,0,1)_90%)]"></div>
      </div>

      <div className="container mx-auto px-4 sm:px-6 lg:px-8 relative z-10" ref={sectionRef}>
        
        {/* Header */}
        <div className={`text-center mb-20 transition-all duration-1000 ease-out ${isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'}`}>
          <h2 className="font-playfair text-5xl md:text-7xl font-bold mb-6">
            <span className="text-white">The Operis</span> <span className="text-[#9F8151]">Difference</span>
          </h2>
          <p className="text-xl text-gray-400 max-w-2xl mx-auto font-light">
            Your competitive edge. We don't just provide staff; we provide a complete ecosystem for growth.
          </p>
        </div>

        {/* Pillars Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 items-stretch">
          {Pillars.map((pillar, index) => (
            <div 
              key={index}
              className={`
                relative flex flex-col p-8 rounded-3xl backdrop-blur-md transition-all duration-700 group
                ${pillar.isCenter ? 'bg-gradient-to-b from-oxford-blue/60 to-black/80 lg:-mt-6 lg:mb-6 border-2' : 'bg-oxford-blue/30 border'}
                ${pillar.accent}
                hover:shadow-2xl hover:-translate-y-2
                ${isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-20'}
              `}
              style={{ transitionDelay: `${index * 150}ms` }}
            >
              {/* Center Pillar Special Glow */}
              {pillar.isCenter && (
                 <div className="absolute inset-0 bg-french-bistre/5 rounded-3xl filter blur-xl -z-10 group-hover:bg-french-bistre/10 transition-colors duration-500"></div>
              )}

              {/* Icon */}
              <div className="mb-8 p-4 bg-black/40 rounded-2xl w-fit border border-white/5 shadow-inner">
                {pillar.icon}
              </div>

              {/* Content */}
              <div className="mb-2">
                 <h4 className="font-montserrat text-sm font-bold text-gray-400 uppercase tracking-widest mb-2">{pillar.subtitle}</h4>
                 <h3 className="font-playfair text-3xl font-bold text-white mb-4 leading-tight">{pillar.title}</h3>
                 <p className="text-gray-400 mb-8 h-12">{pillar.description}</p>
              </div>

              {/* List */}
              <div className="mt-auto bg-black/20 rounded-xl p-6 border border-white/5">
                <ul className="space-y-4">
                  {pillar.items.map((item, i) => (
                    <li key={i} className="flex items-start text-gray-200 text-sm md:text-base font-medium">
                      <CheckMark />
                      <span className="leading-snug">{item}</span>
                    </li>
                  ))}
                </ul>
              </div>

            </div>
          ))}
        </div>

      </div>
    </section>
  );
});

export default OperisDifferenceSection;
