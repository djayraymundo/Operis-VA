
import React, { useState, useEffect, useRef, forwardRef } from 'react';

// Icons
const PlayIcon = () => (
  <svg className="w-16 h-16 text-white fill-current opacity-90 group-hover:opacity-100 group-hover:scale-110 transition-all duration-300" viewBox="0 0 24 24">
    <path d="M8 5v14l11-7z" />
  </svg>
);

const CheckIcon = () => (
  <svg className="w-5 h-5 text-baby-blue mt-0.5 flex-shrink-0" fill="none" viewBox="0 0 24 24" stroke="currentColor">
    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
  </svg>
);

const BoltIcon = () => (
  <svg className="w-5 h-5 text-french-bistre mt-0.5 flex-shrink-0" fill="none" viewBox="0 0 24 24" stroke="currentColor">
    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 10V3L4 14h7v7l9-11h-7z" />
  </svg>
);

const DELEGATION_TASKS = [
  "Inbox Management & Filtering",
  "Calendar Scheduling & Confirmations",
  "Data Entry & CRM Updates",
  "Social Media Posting & Engagement",
  "Travel & Itinerary Planning",
  "Invoicing & Basic Bookkeeping",
  "Meeting Minutes & Action Items",
  "Customer Support First Response",
  "Lead Generation Research",
  "Personal Appointments & Errands"
];

const AUTOMATION_STEPS = [
  "Map out your manual workflows step-by-step.",
  "Identify repetitive triggers (e.g., 'New Lead').",
  "Connect tools using Zapier or Make (n8n).",
  "Automate the 'boring' middle (data transfer).",
  "Set up auto-responders for instant gratification.",
  "Create a central dashboard for monitoring."
];

const FreeValueSection = forwardRef<HTMLElement>((props, ref) => {
  const [isVisible, setIsVisible] = useState(false);
  const [activeTab, setActiveTab] = useState<'delegation' | 'automation'>('delegation');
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
      { threshold: 0.2 }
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
    <section id="free-value" ref={ref} className="py-24 sm:py-32 scroll-mt-20 relative overflow-hidden bg-oxford-blue/20">
      {/* Decorative Background */}
      <div className="absolute top-0 right-0 w-[50%] h-full bg-gradient-to-l from-oxford-blue/40 to-transparent pointer-events-none"></div>

      <div className="container mx-auto px-4 sm:px-6 lg:px-8 relative z-10" ref={sectionRef}>
        
        <div className={`text-center mb-16 transition-all duration-1000 ease-out ${isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'}`}>
          <h2 className="font-playfair text-4xl md:text-5xl font-bold text-white mb-4">
            Expert Insights: <span className="text-[#9F8151]">Free Training</span>
          </h2>
          <p className="text-gray-400 text-lg max-w-2xl mx-auto">
            You don't need another generic PDF. Here is the exact blueprint we use to help CEOs buy back their time.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-stretch">
          
          {/* Left Column: Video Placeholder */}
          <div 
            className={`relative group rounded-3xl overflow-hidden shadow-2xl border border-white/10 transition-all duration-1000 ease-out h-full flex flex-col ${isVisible ? 'opacity-100 translate-x-0' : 'opacity-0 -translate-x-10'}`}
          >
            <div className="aspect-video bg-gray-900 relative flex-shrink-0">
              {/* Thumbnail Image */}
              <img 
                src="https://images.unsplash.com/photo-1557804506-669a67965ba0?ixlib=rb-4.0.3&auto=format&fit=crop&w=1200&q=80" 
                alt="Mini Training Thumbnail" 
                className="w-full h-full object-cover opacity-60 group-hover:opacity-40 transition-opacity duration-500"
              />
              
              {/* Overlay Content */}
              <div className="absolute inset-0 flex flex-col items-center justify-center p-6 text-center">
                 <div className="w-20 h-20 bg-french-bistre/80 rounded-full flex items-center justify-center backdrop-blur-sm mb-4 cursor-pointer group-hover:bg-french-bistre transition-colors shadow-lg shadow-french-bistre/20">
                    <PlayIcon />
                 </div>
                 <h3 className="font-montserrat text-2xl font-bold text-white mb-2">How to Buy Back 20 Hours/Week</h3>
                 <p className="text-gray-300 text-sm bg-black/50 px-3 py-1 rounded-full backdrop-blur-md">Mini-Masterclass • 5:42</p>
              </div>
            </div>
            
            {/* Bottom Bar - Flex grow ensures it fills height if right side is taller */}
            <div className="bg-oxford-blue/90 p-8 border-t border-white/5 backdrop-blur-md flex-grow flex items-center">
                <p className="text-gray-300 text-sm leading-relaxed">
                   <strong>In this video:</strong> We break down the "Time Audit" method used by 7-figure founders to identify low-leverage tasks and hand them off without chaos.
                </p>
            </div>
          </div>

          {/* Right Column: Interactive Value Tabs */}
          <div 
             className={`transition-all duration-1000 ease-out delay-200 h-full flex flex-col ${isVisible ? 'opacity-100 translate-x-0' : 'opacity-0 translate-x-10'}`}
          >
            <div className="bg-oxford-blue/40 rounded-3xl border border-white/10 p-2 flex mb-6 flex-shrink-0">
                <button 
                  onClick={() => setActiveTab('delegation')}
                  className={`flex-1 py-3 text-sm md:text-base font-bold rounded-2xl transition-all duration-300 ${activeTab === 'delegation' ? 'bg-baby-blue text-oxford-blue shadow-lg' : 'text-gray-400 hover:text-white hover:bg-white/5'}`}
                >
                   Top 10 Tasks to Delegate
                </button>
                <button 
                  onClick={() => setActiveTab('automation')}
                   className={`flex-1 py-3 text-sm md:text-base font-bold rounded-2xl transition-all duration-300 ${activeTab === 'automation' ? 'bg-french-bistre text-white shadow-lg' : 'text-gray-400 hover:text-white hover:bg-white/5'}`}
                >
                   Automation Starter Guide
                </button>
            </div>

            <div className="bg-oxford-blue/30 rounded-3xl border border-white/5 p-8 flex-grow flex flex-col justify-center">
                {activeTab === 'delegation' ? (
                   <div className="animate-[fade-in_0.5s_ease-out]">
                      <h3 className="font-playfair text-2xl text-white mb-2">Clear Your Plate</h3>
                      <p className="text-gray-400 text-sm mb-6">These are the first 10 things you should hand off to see immediate relief.</p>
                      <ul className="space-y-3">
                         {DELEGATION_TASKS.map((task, idx) => (
                             <li key={idx} className="flex items-start text-gray-200">
                                <CheckIcon />
                                <span className="ml-3 text-sm md:text-base">{task}</span>
                             </li>
                         ))}
                      </ul>
                   </div>
                ) : (
                    <div className="animate-[fade-in_0.5s_ease-out]">
                      <h3 className="font-playfair text-2xl text-white mb-2">Automation Made Simple</h3>
                      <p className="text-gray-400 text-sm mb-6">Stop doing robot work. Here is the framework to automate your busy work.</p>
                      <ul className="space-y-4">
                         {AUTOMATION_STEPS.map((step, idx) => (
                             <li key={idx} className="flex items-start text-gray-200">
                                <BoltIcon />
                                <span className="ml-3 text-sm md:text-base">{step}</span>
                             </li>
                         ))}
                      </ul>
                       <div className="mt-8 p-4 bg-french-bistre/10 rounded-xl border border-french-bistre/20">
                          <p className="text-sm text-french-bistre font-medium">
                             💡 Pro Tip: Don't automate a bad process. Delegate it first to refine it, THEN automate it.
                          </p>
                       </div>
                   </div>
                )}
            </div>
            
          </div>

        </div>
      </div>
    </section>
  );
});

export default FreeValueSection;
