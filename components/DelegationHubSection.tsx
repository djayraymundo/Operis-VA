

import React, { useState, useEffect, useRef, forwardRef } from 'react';

// Icons for the section
const ChaosIcon = () => (
    <svg className="w-6 h-6 text-red-400" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
        <path strokeLinecap="round" strokeLinejoin="round" d="M12 8v4m0 4h.01M4.93 4.93l1.414 1.414M17.657 17.657l1.414 1.414M4.93 19.07l1.414-1.414M17.657 6.343l1.414-1.414m-4.243 4.243L12 12m0 0l-2.828 2.828" />
    </svg>
);

const RocketIcon = () => (
    <svg className="w-6 h-6 text-teal-400" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
        <path strokeLinecap="round" strokeLinejoin="round" d="M13 10V3L4 14h7v7l9-11h-7z" />
    </svg>
);

const TemplateIcon = () => (
    <svg className="w-7 h-7" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" /></svg>
);

const BotIcon = () => (
    <svg className="w-7 h-7" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 6V4m0 16v-2m8-8h2M4 12H2m15.364 6.364l1.414 1.414M4.222 4.222l1.414 1.414m12.728 0l-1.414 1.414M5.636 18.364l-1.414 1.414M12 18a6 6 0 100-12 6 6 0 000 12z" /></svg>
);

const AutomatorIcon = () => (
    <svg className="w-7 h-7" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 16v1a3 3 0 003 3h10a3 3 0 003-3v-1m-4-8l-4-4m0 0L8 8m4-4v12" /></svg>
);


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
        { threshold: 0.1 }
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

    const struggles = [
        "Task Overload",
        "Scattered Workflows",
        "Constant Notifications",
        "Manual SOPs"
    ];

    const solutions = [
        "Seamless Delegation",
        "AI-Organized Days",
        "Hours Reclaimed Weekly",
        "Automated Playbooks"
    ];

    const hubFeatures = [
        { icon: <TemplateIcon />, name: "Smart Templates" },
        { icon: <BotIcon />, name: "Onboarding Bots" },
        { icon: <AutomatorIcon />, name: "Task Automators" }
    ];

    return (
        <section id="delegation" ref={ref} className="py-20 sm:py-28 scroll-mt-20 overflow-hidden">
            <div className="container mx-auto px-4 sm:px-6 lg:px-8" ref={sectionRef}>
                <div className={`text-center mb-16 transition-all duration-1000 ease-out ${isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'}`}>
                    <h2 className="font-montserrat text-4xl md:text-5xl font-extrabold text-white">Delegate to Dominate.</h2>
                    <p className="mt-4 text-lg text-gray-400 max-w-3xl mx-auto">
                        Step out of the operational whirlwind. Our AI-powered Delegation Hub is your command center for reclaiming time and scaling intelligence.
                    </p>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mb-20">
                    {/* Struggles */}
                    <div className={`bg-oxford-blue/30 border border-red-500/20 rounded-xl p-8 transition-all duration-1000 ease-out ${isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'}`} style={{ transitionDelay: '200ms' }}>
                        <h3 className="font-montserrat text-2xl font-bold text-red-400 mb-6">The Whirlwind</h3>
                        <ul className="space-y-4">
                            {struggles.map((item, index) => (
                                <li key={index} className="flex items-center text-gray-300 text-lg">
                                    <ChaosIcon />
                                    <span className="ml-3">{item}</span>
                                </li>
                            ))}
                        </ul>
                    </div>

                    {/* Solutions */}
                    <div className={`bg-oxford-blue/30 border border-teal-500/20 rounded-xl p-8 transition-all duration-1000 ease-out ${isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'}`} style={{ transitionDelay: '400ms' }}>
                        <h3 className="font-montserrat text-2xl font-bold text-teal-400 mb-6">The Transformation</h3>
                        <ul className="space-y-4">
                            {solutions.map((item, index) => (
                                <li key={index} className="flex items-center text-gray-300 text-lg">
                                    <RocketIcon />
                                    <span className="ml-3">{item}</span>
                                </li>
                            ))}
                        </ul>
                    </div>
                </div>
            </div>
        </section>
    );
});

export default DelegationHubSection;