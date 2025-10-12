
import React, { useState, useEffect, useRef, forwardRef } from 'react';

// --- Icon Components ---

const RedXIcon: React.FC = () => (
    <svg className="w-6 h-6 text-red-500 flex-shrink-0 mr-4 mt-0.5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2.5}>
        <path strokeLinecap="round" strokeLinejoin="round" d="M6 18L18 6M6 6l12 12" />
    </svg>
);

const GreenCheckIcon: React.FC = () => (
    <div className="w-6 h-6 bg-green-500 rounded-full flex-shrink-0 mr-4 mt-0.5 flex items-center justify-center">
        <svg className="w-4 h-4 text-oxford-blue" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={4}>
            <path strokeLinecap="round" strokeLinejoin="round" d="M5 13l4 4L19 7" />
        </svg>
    </div>
);

// New, thicker, smarter arrow
const ArrowIcon: React.FC = () => (
    <svg className="w-28 h-28 text-white group" viewBox="0 0 64 64" fill="currentColor" xmlns="http://www.w3.org/2000/svg">
        <defs>
            <linearGradient id="arrowGradient" x1="0" y1="0" x2="1" y2="0">
                <stop offset="0%" stopColor="#CFE3FE" stopOpacity="0.8" />
                <stop offset="100%" stopColor="#76c4c9" />
            </linearGradient>
            <filter id="arrowGlow" x="-50%" y="-50%" width="200%" height="200%">
                <feGaussianBlur stdDeviation="3" result="coloredBlur"/>
                <feMerge>
                    <feMergeNode in="coloredBlur"/>
                    <feMergeNode in="SourceGraphic"/>
                </feMerge>
            </filter>
        </defs>
        <path d="M22,19.33V11.2a1.2,1.2,0,0,1,1.8-1L48.2,25.4a1.2,1.2,0,0,1,0,2L23.8,42.6a1.2,1.2,0,0,1-1.8-1V33.47a1.2,1.2,0,0,1,.6-.92L35.8,26.4a1.2,1.2,0,0,0,0-2L22.6,18.41A1.2,1.2,0,0,1,22,19.33Z" 
            fill="url(#arrowGradient)" 
            className="transition-transform duration-300 group-hover:translate-x-2" 
            filter="url(#arrowGlow)"
        />
    </svg>
);

// New, thicker, smarter down arrow for mobile
const DownArrowIcon: React.FC = () => (
    <svg className="w-20 h-20 text-white my-4 group" viewBox="0 0 64 64" fill="currentColor" xmlns="http://www.w3.org/2000/svg">
        <defs>
            <linearGradient id="arrowGradientDown" x1="0" y1="0" x2="0" y2="1">
                <stop offset="0%" stopColor="#CFE3FE" stopOpacity="0.8" />
                <stop offset="100%" stopColor="#76c4c9" />
            </linearGradient>
            <filter id="arrowGlowDown" x="-50%" y="-50%" width="200%" height="200%">
                <feGaussianBlur stdDeviation="3" result="coloredBlur"/>
                <feMerge>
                    <feMergeNode in="coloredBlur"/>
                    <feMergeNode in="SourceGraphic"/>
                </feMerge>
            </filter>
        </defs>
        <g className="transition-transform duration-300 group-hover:translate-y-2">
            <path transform="rotate(90 32 32)" d="M22,19.33V11.2a1.2,1.2,0,0,1,1.8-1L48.2,25.4a1.2,1.2,0,0,1,0,2L23.8,42.6a1.2,1.2,0,0,1-1.8-1V33.47a1.2,1.2,0,0,1,.6-.92L35.8,26.4a1.2,1.2,0,0,0,0-2L22.6,18.41A1.2,1.2,0,0,1,22,19.33Z" 
                fill="url(#arrowGradientDown)" 
                filter="url(#arrowGlowDown)"
            />
        </g>
    </svg>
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

    const overwhelmedPoints = [
        "Wearing all the hats — CEO, admin, marketer, customer support.",
        "Working 12+ hours a day, still feeling behind.",
        "Inbox overflowing with unread messages.",
        "Missed deadlines, forgotten tasks, and zero white space.",
        "Burnout creeping in — creativity drained."
    ];

    const thrivingPoints = [
        "Focused on high-level decisions, not to-do lists.",
        "Gained back 10+ hours a week.",
        "Inbox managed, calendar organized.",
        "Systems in place — team knows what to do, when to do it.",
        "Clarity, confidence, and space to grow your business (and breathe)."
    ];

    return (
        <section id="delegation" ref={ref} className="py-20 sm:py-28 scroll-mt-20 overflow-hidden">
            <div className="container mx-auto px-4 sm:px-6 lg:px-8" ref={sectionRef}>
                <div className={`text-center mb-16 transition-all duration-1000 ease-out ${isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'}`}>
                    <h2 className="font-playfair text-4xl md:text-5xl font-bold">
                        <span className="text-white">Delegate</span> <span className="text-[#76c4c9]">to Dominate</span>
                    </h2>
                    <p className="mt-4 text-lg text-gray-400 max-w-2xl mx-auto">
                        The #1 success habit of top entrepreneurs is mastering delegation. See the transformation.
                    </p>
                </div>

                <div className="flex flex-col md:grid md:grid-cols-[1fr_auto_1fr] md:gap-8 items-center justify-items-center">
                    {/* Before Card */}
                    <div className={`w-full max-w-md bg-oxford-blue/60 backdrop-blur-sm border border-oxford-blue/50 rounded-xl shadow-lg overflow-hidden transition-all duration-1000 ease-out ${isVisible ? 'opacity-100 translate-x-0' : 'opacity-0 -translate-x-10'}`} style={{ transitionDelay: '200ms' }}>
                        <img src="https://images.unsplash.com/photo-1554415707-6e8cfc93fe23?q=80&w=800&auto=format&fit=crop" alt="A stressed entrepreneur with her head in her hands at her desk" className="w-full h-56 object-cover" />
                        <div className="p-8">
                            <h3 className="text-xl font-bold text-center text-white mb-6">The Life of an Overwhelmed Entrepreneur</h3>
                            <ul className="space-y-4">
                                {overwhelmedPoints.map((point, index) => (
                                    <li key={index} className="flex items-start text-gray-300">
                                        <RedXIcon />
                                        <span>{point}</span>
                                    </li>
                                ))}
                            </ul>
                        </div>
                    </div>

                    {/* Arrow Icons */}
                    <div className={`transition-opacity duration-1000 ease-out ${isVisible ? 'opacity-100 scale-100' : 'opacity-0 scale-75'}`} style={{ transitionDelay: '400ms' }}>
                        <div className="hidden md:block">
                            <ArrowIcon />
                        </div>
                        <div className="md:hidden">
                            <DownArrowIcon />
                        </div>
                    </div>

                     {/* After Card */}
                     <div className={`w-full max-w-md bg-oxford-blue/60 backdrop-blur-sm border border-oxford-blue/50 rounded-xl shadow-lg overflow-hidden transition-all duration-1000 ease-out ${isVisible ? 'opacity-100 translate-x-0' : 'opacity-0 translate-x-10'}`} style={{ transitionDelay: '600ms' }}>
                        <img src="https://images.unsplash.com/photo-1522202176988-66273c2fd55f?q=80&w=800&auto=format&fit=crop" alt="Focused, thriving CEO with their team" className="w-full h-56 object-cover" />
                        <div className="p-8">
                            <h3 className="text-xl font-bold text-center text-white mb-6">The Life of a Focused, Thriving CEO</h3>
                            <ul className="space-y-4">
                                {thrivingPoints.map((point, index) => (
                                    <li key={index} className="flex items-start text-gray-300">
                                        <GreenCheckIcon />
                                        <span>{point}</span>
                                    </li>
                                ))}
                            </ul>
                        </div>
                    </div>
                </div>
            </div>
        </section>
    );
});

export default DelegationHubSection;
