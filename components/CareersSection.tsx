import React, { useState, useEffect, useRef, forwardRef } from 'react';

// --- Icon Components ---

const TrainingIcon: React.FC = () => (
    <svg xmlns="http://www.w3.org/2000/svg" className="h-10 w-10 text-baby-blue" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5}>
        <path strokeLinecap="round" strokeLinejoin="round" d="M12 6.253v13m0-13C10.832 5.477 9.246 5 7.5 5S4.168 5.477 3 6.253v13C4.168 18.477 5.754 18 7.5 18s3.332.477 4.5 1.253m0-13C13.168 5.477 14.754 5 16.5 5c1.747 0 3.332.477 4.5 1.253v13C19.832 18.477 18.246 18 16.5 18c-1.746 0-3.332.477-4.5 1.253" />
    </svg>
);

const OpportunitiesIcon: React.FC = () => (
    <svg xmlns="http://www.w3.org/2000/svg" className="h-10 w-10 text-baby-blue" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5}>
        <path strokeLinecap="round" strokeLinejoin="round" d="M21 12a9 9 0 01-9 9m9-9a9 9 0 00-9-9m9 9H3m9 9a9 9 0 01-9-9m9 9V3m0 18a9 9 0 009-9M3 12a9 9 0 019-9m0 18a9 9 0 00-9-9" />
    </svg>
);

const CommunityIcon: React.FC = () => (
    <svg xmlns="http://www.w3.org/2000/svg" className="h-10 w-10 text-baby-blue" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5}>
        <path strokeLinecap="round" strokeLinejoin="round" d="M17 20h5v-2a3 3 0 00-5.356-1.857M17 20H7m10 0v-2c0-.656-.126-1.283-.356-1.857M7 20H2v-2a3 3 0 015.356-1.857M7 20v-2c0-.656.126-1.283.356-1.857m0 0a5.002 5.002 0 019.288 0M15 7a3 3 0 11-6 0 3 3 0 016 0zm6 3a2 2 0 11-4 0 2 2 0 014 0zM7 10a2 2 0 11-4 0 2 2 0 014 0z" />
    </svg>
);

const RecognitionIcon: React.FC = () => (
    <svg xmlns="http://www.w3.org/2000/svg" className="h-10 w-10 text-baby-blue" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5}>
        <path strokeLinecap="round" strokeLinejoin="round" d="M9 12l2 2 4-4M7.835 4.697a3.42 3.42 0 001.946-.806 3.42 3.42 0 014.438 0 3.42 3.42 0 001.946.806 3.42 3.42 0 013.138 3.138 3.42 3.42 0 00.806 1.946 3.42 3.42 0 010 4.438 3.42 3.42 0 00-.806 1.946 3.42 3.42 0 01-3.138 3.138 3.42 3.42 0 00-1.946.806 3.42 3.42 0 01-4.438 0 3.42 3.42 0 00-1.946-.806 3.42 3.42 0 01-3.138-3.138 3.42 3.42 0 00-.806-1.946 3.42 3.42 0 010-4.438 3.42 3.42 0 00.806-1.946 3.42 3.42 0 013.138-3.138z" />
    </svg>
);

const IdealCandidateVisual = ({ hoveredIndex }: { hoveredIndex: number | null }) => {
    const traits = [
        { id: 'tech', cx: '25', cy: '25' },
        { id: 'proactive', cx: '75', cy: '25' },
        { id: 'communicator', cx: '25', cy: '75' },
        { id: 'detail', cx: '75', cy: '75' },
    ];

    return (
        <svg viewBox="0 0 100 100" className="w-full h-auto max-w-[200px] mx-auto drop-shadow-[0_0_10px_rgba(207,227,254,0.3)]">
            <defs>
                <radialGradient id="coreGlow" cx="50%" cy="50%" r="50%" fx="50%" fy="50%">
                    <stop offset="0%" style={{ stopColor: '#CFE3FE', stopOpacity: 0.8 }} />
                    <stop offset="100%" style={{ stopColor: '#071839', stopOpacity: 0 }} />
                </radialGradient>
                 <filter id="nodeGlow" x="-50%" y="-50%" width="200%" height="200%">
                    <feGaussianBlur stdDeviation="2.5" result="coloredBlur"/>
                    <feMerge>
                        <feMergeNode in="coloredBlur"/>
                        <feMergeNode in="SourceGraphic"/>
                    </feMerge>
                </filter>
            </defs>

            {/* Connecting Lines */}
            <g>
                {traits.map((trait, index) => (
                    <line key={`line-${trait.id}`} x1="50" y1="50" x2={trait.cx} y2={trait.cy} stroke="#CFE3FE" strokeWidth="0.5"
                        className={`transition-all duration-300 ${hoveredIndex === index ? 'opacity-75' : 'opacity-20'}`} />
                ))}
            </g>

            {/* Central Core */}
            <circle cx="50" cy="50" r="15" fill="url(#coreGlow)" />
            <circle cx="50" cy="50" r="8" fill="#071839" stroke="#CFE3FE" strokeWidth="0.5" />

            {/* Trait Nodes */}
            <g>
                {traits.map((trait, index) => (
                    <circle key={`node-${trait.id}`} cx={trait.cx} cy={trait.cy} r="7"
                        fill={hoveredIndex === index ? '#9F8151' : '#071839'} // French Bistre when active
                        stroke="#CFE3FE" strokeWidth="1"
                        className="transition-all duration-300 ease-in-out"
                        style={{
                            transformOrigin: `${trait.cx}px ${trait.cy}px`,
                            transform: hoveredIndex === index ? 'scale(1.25)' : 'scale(1)',
                            filter: hoveredIndex === index ? 'url(#nodeGlow)' : 'none',
                        }}
                    />
                ))}
            </g>
        </svg>
    );
};


const CareersSection = forwardRef<HTMLElement>((props, ref) => {
    const [isVisible, setIsVisible] = useState(false);
    const sectionRef = useRef<HTMLDivElement>(null);
    const [hoveredTrait, setHoveredTrait] = useState<number | null>(null);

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

    const whyJoinItems = [
        { icon: <TrainingIcon />, title: 'Training & Certification', description: 'World-class skills to set you apart.' },
        { icon: <OpportunitiesIcon />, title: 'Reliable Opportunities', description: 'Work with international clients who value your expertise.' },
        { icon: <CommunityIcon />, title: 'Community & Support', description: 'A family that learns and grows together.' },
        { icon: <RecognitionIcon />, title: 'Recognition', description: 'Awards and milestones that celebrate you.' },
    ];

    const whatWeLookForItems = [
        { title: 'Tech-Savvy', description: "Proficient with modern digital tools, from project management software to AI-powered platforms. You love learning new tech." },
        { title: 'Proactive & Resourceful', description: "You don't wait for instructions. You anticipate needs, solve problems independently, and take initiative." },
        { title: 'Excellent Communicator', description: "Clear, concise, and professional communication is your strength. You can build rapport and collaborate effectively." },
        { title: 'Detail-Oriented', description: "You have a keen eye for accuracy and quality. Nothing gets past you, from typos to inconsistencies in a report." },
    ];

    return (
        <section id="careers" ref={ref} className="py-20 sm:py-28 scroll-mt-20 overflow-hidden">
            <div className="container mx-auto px-4 sm:px-6 lg:px-8" ref={sectionRef}>
                <div className={`max-w-3xl mx-auto text-center transition-all duration-1000 ease-out ${isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'}`}>
                    <h2 className="font-playfair text-4xl md:text-5xl font-bold">
                        <span className="text-white">Grow Your Career with</span> <span className="text-[#76c4c9]">Operis</span>
                    </h2>
                    <p className="mt-4 text-lg text-gray-400">
                        We don’t just find you clients — we help you build a long-term career.
                    </p>
                    <div className="mt-8">
                        <button className="inline-block bg-french-bistre text-oxford-blue font-bold text-lg px-8 py-4 rounded-lg hover:bg-baby-blue transition-all duration-300 transform hover:scale-105 shadow-lg hover:shadow-baby-blue/30 focus:outline-none focus:ring-4 focus:ring-french-bistre/50">
                            Apply Now!
                        </button>
                    </div>
                </div>

                {/* Why Join Operis */}
                <div className="mt-24">
                    <h3 className={`font-montserrat text-3xl font-bold text-white mb-12 text-center transition-all duration-1000 ease-out ${isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'}`} style={{ transitionDelay: '200ms' }}>
                        Why Join Operis?
                    </h3>
                    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8 max-w-6xl mx-auto">
                        {whyJoinItems.map((item, index) => (
                            <div 
                                key={index} 
                                className={`group relative bg-oxford-blue/40 backdrop-blur-sm p-8 rounded-2xl border border-baby-blue/20 text-center flex flex-col items-center transition-all duration-1000 ease-out hover:-translate-y-2 ${isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'}`}
                                style={{ transitionDelay: `${200 + (index + 1) * 100}ms` }}
                            >
                                <div className="absolute inset-0 rounded-2xl border-2 border-transparent group-hover:border-baby-blue transition-all duration-300 pointer-events-none -z-10 [mask-image:linear-gradient(black,transparent)] opacity-0 group-hover:opacity-100">
                                    <div className="absolute inset-0 bg-gradient-to-br from-baby-blue/30 to-transparent blur-md"></div>
                                </div>
                                <div className="mb-6">{item.icon}</div>
                                <h4 className="font-semibold text-white text-xl mb-3">{item.title}</h4>
                                <p className="text-gray-400 text-base">{item.description}</p>
                            </div>
                        ))}
                    </div>
                </div>

                {/* What We Look For */}
                <div className="mt-24">
                    <h3 className={`font-montserrat text-3xl font-bold text-white mb-12 text-center transition-all duration-1000 ease-out ${isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'}`} style={{ transitionDelay: '400ms' }}>
                        Our Ideal Candidate Profile
                    </h3>
                    <div
                        className={`max-w-4xl mx-auto bg-oxford-blue/50 backdrop-blur-sm p-8 md:p-12 rounded-2xl border border-baby-blue/20 transition-all duration-1000 ease-out hover:border-baby-blue/50 hover:shadow-2xl hover:shadow-baby-blue/10 ${isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'}`}
                        style={{ transitionDelay: '500ms' }}
                    >
                        <div className="flex flex-col md:flex-row items-center gap-8 md:gap-12">
                            {/* Left side: Visual */}
                            <div className="w-full md:w-1/3 flex-shrink-0 animate-float [animation-duration:5s]">
                                <IdealCandidateVisual hoveredIndex={hoveredTrait} />
                            </div>
                            {/* Right side: Traits */}
                            <div className="w-full md:w-2/3">
                                <div className="space-y-6">
                                    {whatWeLookForItems.map((item, index) => (
                                        <div
                                            key={index}
                                            onMouseEnter={() => setHoveredTrait(index)}
                                            onMouseLeave={() => setHoveredTrait(null)}
                                            className="p-4 rounded-lg transition-colors duration-300 cursor-pointer -m-4 hover:bg-baby-blue/10"
                                        >
                                            <h4 className="font-montserrat text-xl font-bold text-white mb-2 transition-colors duration-300">{item.title}</h4>
                                            <p className="text-gray-400 text-base">{item.description}</p>
                                        </div>
                                    ))}
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </section>
    );
});

export default CareersSection;
