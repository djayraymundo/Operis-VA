import React, { useState, useEffect, useRef, forwardRef } from 'react';

// --- Icon Components ---
const AirtableIcon = ({ className }: { className?: string }) => (
    <svg viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg" className={className} >
        <path d="M2.33333 11.2348L9.93939 17.6515L11.8333 14.2879L6.13636 9.5303L2.33333 11.2348Z" fill="#FBB13C"/>
        <path d="M12.1667 14.2879L17.8636 9.5303L21.6667 11.2348L14.0606 17.6515L12.1667 14.2879Z" fill="#FE6A69"/>
        <path d="M12 2L3 7.04545L12 12.0909L21 7.04545L12 2Z" fill="#40C2F2"/>
    </svg>
);
const OpenAIIcon = ({ className }: { className?: string }) => (
    <svg viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg" className={`text-white ${className}`}>
        <path d="M16.143 2.05a.734.734 0 0 0-.528.223L4.54 13.348a.734.734 0 0 0-.223.527v4.61a.734.734 0 0 0 .734.734h4.61a.734.734 0 0 0 .527-.223l11.076-11.075a.734.734 0 0 0 0-1.054l-4.61-4.61a.734.734 0 0 0-.528-.223zM8.336 17.472a1.468 1.468 0 1 1 0-2.936 1.468 1.468 0 0 1 0 2.936zm4.838-5.753l-.917.917-2.73-2.73.918-.917a.367.367 0 0 1 .52 0l2.21 2.21a.367.367 0 0 1 0 .52z" fill="currentColor" />
    </svg>
);
const ZapierIcon = ({ className }: { className?: string }) => (
  <svg viewBox="0 0 24 24" fill="currentColor" xmlns="http://www.w3.org/2000/svg" className={className}>
    <path d="M22 12H14V16H22V12Z" />
    <path d="M2 8H10V12H2V8Z" />
    <path d="M10 12H2V16H10V12Z" />
    <path d="M22 8H14V12H22V8Z" />
    <path d="M10 2H14V22H10V2Z" />
  </svg>
);
const NotionIcon = ({ className }: { className?: string }) => (
  <svg viewBox="0 0 24 24" fill="currentColor" xmlns="http://www.w3.org/2000/svg" className={className}>
    <path d="M16 3H8C5.23858 3 3 5.23858 3 8V16C3 18.7614 5.23858 21 8 21H16C18.7614 21 21 18.7614 21 16V8C21 5.23858 18.7614 3 16 3ZM8.5 7H11.5V17H8.5V7ZM15.5 7V17H12.5V12.2L12.9 12.5L14.5 14V15H15.5V14L12.5 11.5V7H15.5Z" />
  </svg>
);
const SlackIcon = ({ className }: { className?: string }) => (
  <svg viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg" className={className}>
    <path d="M5.04,15.12c0,1.21-0.97,2.18-2.18,2.18S0.68,16.33,0.68,15.12s0.97-2.18,2.18-2.18h2.18V15.12z" fill="#36C5F0"></path>
    <path d="M6.72,15.12c-1.21,0-2.18-0.97-2.18-2.18S5.51,10.76,6.72,10.76s2.18,0.97,2.18,2.18V15.12z" fill="#2EB67D"></path>
    <path d="M8.88,5.04c-1.21,0-2.18,0.97-2.18,2.18s0.97,2.18,2.18,2.18h2.18V5.04H8.88z" fill="#ECB22E"></path>
    <path d="M8.88,17.28c1.21,0,2.18,0.97,2.18,2.18s-0.97,2.18-2.18,2.18S6.7,20.65,6.7,19.46V17.28H8.88z" fill="#E01E5A"></path>
    <path d="M15.12,8.88c0-1.21,0.97-2.18,2.18-2.18s2.18,0.97,2.18,2.18s-0.97,2.18-2.18,2.18h-2.18V8.88z" fill="#ECB22E"></path>
    <path d="M17.28,8.88c1.21,0,2.18,0.97,2.18,2.18s-0.97,2.18-2.18,2.18S15.1,12.25,15.1,11.06V8.88H17.28z" fill="#E01E5A"></path>
    <path d="M8.88,15.12c1.21,0,2.18,0.97,2.18,2.18s-0.97,2.18-2.18,2.18S6.7,18.5,6.7,17.29v-2.17H8.88z" fill="#36C5F0"></path>
    <path d="M15.12,17.28c-1.21,0-2.18,0.97-2.18,2.18s0.97,2.18,2.18,2.18s2.18-0.97,2.18-2.18v-2.18H15.12z" fill="#2EB67D"></path>
  </svg>
);
const AsanaIcon = ({ className }: { className?: string }) => (
  <svg viewBox="0 0 24 24" fill="currentColor" xmlns="http://www.w3.org/2000/svg" className={className}>
    <circle cx="12" cy="6" r="3" />
    <circle cx="12" cy="18" r="3" />
    <circle cx="6" cy="12" r="3" />
  </svg>
);
const HubSpotIcon = ({ className }: { className?: string }) => (
  <svg viewBox="0 0 24 24" fill="currentColor" xmlns="http://www.w3.org/2000/svg" className={className}>
    <path d="M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2zm-1.21 14.53l-4.24-4.24 1.41-1.41 2.83 2.83 5.66-5.66 1.41 1.41-7.07 7.07z" />
  </svg>
);
const GmailIcon = ({ className }: { className?: string }) => (
    <svg className={className} viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
        <path d="M2 6.5L12 13.5L22 6.5" stroke="#4285F4" strokeWidth="2"/>
        <path d="M2 18V6C2 4.89543 2.89543 4 4 4H20C21.1046 4 22 4.89543 22 6V18C22 19.1046 21.1046 20 20 20H4C2.89543 20 2 19.1046 2 18Z" stroke="#FBBC05" strokeWidth="2"/>
        <path d="M20 5.5L12 12L4 5.5" stroke="#EA4335" strokeWidth="2"/>
        <path d="M2.5 17.5L9 11.5" stroke="#34A853" strokeWidth="2"/>
        <path d="M21.5 17.5L15 11.5" stroke="#34A853" strokeWidth="2"/>
    </svg>
);
const GoogleDriveIcon = ({ className }: { className?: string }) => (
    <svg className={className} viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
        <path d="M7.70999 21.17L12.01 13.91L16.3 21.17H7.70999Z" fill="#34A853"/>
        <path d="M16.3 21.17L23.18 9.5H9.52999L16.3 21.17Z" fill="#FBBC05"/>
        <path d="M9.52999 9.5L5.24999 2.83L16.91 2.83L23.18 9.5H9.52999Z" fill="#4285F4"/>
        <path d="M5.25002 2.83L0.820023 9.5H9.53002L5.25002 2.83Z" fill="#EA4335"/>
    </svg>
);
const GoogleIcon = ({ className }: { className?: string }) => (
    <svg viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg" className={className}>
        <path d="M21.545 11.227h-9.545v3.546h5.455c-.273 1.182-1.091 2.182-2.364 2.91v2.273h2.91c1.727-1.545 2.727-3.818 2.727-6.545 0-.636-.091-1.273-.182-1.818z" fill="#4285F4"/>
        <path d="M12 22c2.636 0 4.818-0.818 6.455-2.273l-2.91-2.273c-.818.545-1.909.909-3.545.909-2.727 0-5.091-1.818-5.909-4.273H3.091v2.364C4.727 19.909 8.091 22 12 22z" fill="#34A853"/>
        <path d="M6.091 13.727c-.182-.545-.273-1.182-.273-1.727s.091-1.182.273-1.727V7.909H3.091c-.636 1.273-1 2.727-1 4.273s.364 3 .909 4.273l3.091-2.364z" fill="#FBBC05"/>
        <path d="M12 5.545c1.455 0 2.727.545 3.727 1.545l2.545-2.545C16.818 2.909 14.636 2 12 2 8.091 2 4.727 4.091 3.091 7.909l3.091 2.364c.818-2.455 3.182-4.273 5.818-4.273z" fill="#EA4335"/>
    </svg>
);
const OutlookIcon = ({ className }: { className?: string }) => (
    <svg viewBox="0 0 24 24" fill="currentColor" xmlns="http://www.w3.org/2000/svg" className={className}>
        <path d="M20,6H12L12,18H20A2,2 0 0,0 22,16V8A2,2 0 0,0 20,6M11,6V18H4A2,2 0 0,1 2,16V8A2,2 0 0,1 4,6H11M13,8.5A1.5,1.5 0 0,1 14.5,7A1.5,1.5 0 0,1 16,8.5A1.5,1.5 0 0,1 14.5,10A1.5,1.5 0 0,1 13,8.5Z" />
    </svg>
);
const N8nIcon = ({ className }: { className?: string }) => (
    <svg viewBox="0 0 24 24" fill="currentColor" xmlns="http://www.w3.org/2000/svg" className={className}>
        <path d="M4 4h3l8 8V4h3v16h-3l-8-8v8H4V4z" />
    </svg>
);
const QuickbooksIcon = ({ className }: { className?: string }) => (
    <svg viewBox="0 0 24 24" fill="currentColor" xmlns="http://www.w3.org/2000/svg" className={className}>
        <path d="M12,2A10,10,0,1,0,22,12,10,10,0,0,0,12,2Zm0,15.5A5.5,5.5,0,1,1,17.5,12,5.5,5.5,0,0,1,12,17.5Zm5-6.25a.75.75,0,0,0-.75-.75h-8.5a.75.75,0,0,0,0,1.5h8.5A.75.75,0,0,0,17,11.25Z"/>
    </svg>
);
const ExcelIcon = ({ className }: { className?: string }) => (
    <svg viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg" className={className}>
        <path d="M2 3h12.5a1.5 1.5 0 011.5 1.5v15a1.5 1.5 0 01-1.5 1.5H2V3z" fill="#185C37"/>
        <path d="M16 3h6v18h-6V3z" fill="#217346"/>
        <path d="M11.9 8.33H9.42l-1.35 2.22-.06.12-.06-.12-1.35-2.22H4.1l2.67 4.29-2.82 4.61h2.46l1.62-2.88.06-.09.06.09 1.62 2.88h2.46l-2.82-4.61L11.9 8.33z" fill="white"/>
    </svg>
);


const IntegrationsSection = forwardRef<HTMLElement>((props, ref) => {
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
  
  const iconsRow1 = [
    { component: <AirtableIcon className="w-full h-full" />, name: 'Airtable' },
    { component: <OpenAIIcon className="w-10 h-10" />, name: 'OpenAI' },
    { component: <ZapierIcon className="w-10 h-10 text-orange-500" />, name: 'Zapier' },
    { component: <NotionIcon className="w-10 h-10 text-white" />, name: 'Notion' },
    { component: <SlackIcon className="w-10 h-10" />, name: 'Slack' },
    { component: <GoogleIcon className="w-10 h-10" />, name: 'Google' },
    { component: <OutlookIcon className="w-10 h-10 text-blue-500" />, name: 'Outlook' },
    { component: <N8nIcon className="w-10 h-10 text-purple-500" />, name: 'n8n' },
    { component: <QuickbooksIcon className="w-10 h-10 text-green-500" />, name: 'Quickbooks' },
    { component: <ExcelIcon className="w-10 h-10" />, name: 'Excel' },
  ];

  const iconsRow2 = [
    { component: <AsanaIcon className="w-10 h-10 text-pink-500" />, name: 'Asana' },
    { component: <HubSpotIcon className="w-10 h-10 text-orange-600" />, name: 'HubSpot' },
    { component: <GmailIcon className="w-10 h-10" />, name: 'Gmail' },
    { component: <GoogleDriveIcon className="w-10 h-10" />, name: 'Google Drive' },
    { component: <AirtableIcon className="w-full h-full" />, name: 'Airtable' },
    { component: <ZapierIcon className="w-10 h-10 text-orange-500" />, name: 'Zapier' },
    { component: <NotionIcon className="w-10 h-10 text-white" />, name: 'Notion' },
    { component: <GoogleIcon className="w-10 h-10" />, name: 'Google' },
    { component: <SlackIcon className="w-10 h-10" />, name: 'Slack' },
    { component: <OpenAIIcon className="w-10 h-10" />, name: 'OpenAI' },
  ];

  const duplicatedIcons1 = [...iconsRow1, ...iconsRow1];
  const duplicatedIcons2 = [...iconsRow2, ...iconsRow2];


  return (
    <section id="integrations" ref={ref} className="py-20 sm:py-28 scroll-mt-20 overflow-hidden">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8" ref={sectionRef}>
        <div className={`text-center mb-16 transition-all duration-1000 ease-out ${isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'}`}>
          <h2 className="font-playfair text-4xl md:text-5xl font-bold">
            <span className="text-white">Integrate</span> <span className="text-[#76c4c9]">Everything</span>
          </h2>
          <p className="mt-4 text-lg text-gray-400 max-w-2xl mx-auto">
            We connect the tools you already love to create powerful, automated workflows that amplify your efficiency.
          </p>
        </div>
        
        <div className={`space-y-8 transition-opacity duration-1000 ease-out ${isVisible ? 'opacity-100' : 'opacity-0'}`} style={{ transitionDelay: '300ms' }}>
          {/* Marquee Row 1 */}
          <div className="relative w-full overflow-hidden [mask-image:linear-gradient(to_right,transparent,white_10%,white_90%,transparent)]">
            <div className="flex animate-marquee w-max">
              {duplicatedIcons1.map((icon, index) => (
                <div key={`r1-${index}`} className="group mx-4 flex-shrink-0 flex items-center justify-center w-28 h-28 bg-oxford-blue/40 rounded-2xl border border-oxford-blue/50 transition-all duration-300 hover:border-baby-blue hover:shadow-xl hover:shadow-baby-blue/15">
                   <div className="w-12 h-12 flex items-center justify-center text-gray-300 transition-transform duration-300 group-hover:scale-110">
                       {icon.component}
                   </div>
                </div>
              ))}
            </div>
          </div>
          
          {/* Marquee Row 2 (opposite direction) */}
          <div className="relative w-full overflow-hidden [mask-image:linear-gradient(to_right,transparent,white_10%,white_90%,transparent)]">
            <div className="flex animate-marquee [animation-direction:reverse] w-max">
              {duplicatedIcons2.map((icon, index) => (
                <div key={`r2-${index}`} className="group mx-4 flex-shrink-0 flex items-center justify-center w-28 h-28 bg-oxford-blue/40 rounded-2xl border border-oxford-blue/50 transition-all duration-300 hover:border-baby-blue hover:shadow-xl hover:shadow-baby-blue/15">
                   <div className="w-12 h-12 flex items-center justify-center text-gray-300 transition-transform duration-300 group-hover:scale-110">
                       {icon.component}
                   </div>
                </div>
              ))}
            </div>
          </div>
        </div>
        
      </div>
    </section>
  );
});

export default IntegrationsSection;