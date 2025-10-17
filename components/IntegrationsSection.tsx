

import React, { useState, useEffect, useRef, forwardRef } from 'react';

// Fix: Define a type for our icon objects to ensure type consistency.
interface Icon {
  src: string;
  name: string;
  isSvg?: boolean;
}

// A central object to hold all icon data using robust, publicly available logo APIs and CDNs
// Fix: Type the ICONS object with the new Icon interface.
const ICONS: { [key: string]: Icon } = {
  airtable: { src: 'https://logo.clearbit.com/airtable.com', name: 'Airtable' },
  openai: { src: 'https://logo.clearbit.com/openai.com', name: 'OpenAI' },
  zapier: { src: 'https://logo.clearbit.com/zapier.com', name: 'Zapier' },
  notion: { src: 'https://logo.clearbit.com/notion.so', name: 'Notion' },
  slack: { src: 'https://logo.clearbit.com/slack.com', name: 'Slack' },
  google: { src: 'https://logo.clearbit.com/google.com', name: 'Google' },
  outlook: { src: 'https://logo.clearbit.com/outlook.com', name: 'Outlook' },
  n8n: { src: 'https://logo.clearbit.com/n8n.io', name: 'n8n' },
  quickbooks: { src: 'https://logo.clearbit.com/quickbooks.intuit.com', name: 'Quickbooks' },
  // Using a reliable CDN for SVG icons that are not well-supported by Clearbit
  excel: { src: 'https://cdn.jsdelivr.net/npm/simple-icons@latest/icons/microsoftexcel.svg', name: 'Excel', isSvg: true },
  asana: { src: 'https://logo.clearbit.com/asana.com', name: 'Asana' },
  hubspot: { src: 'https://logo.clearbit.com/hubspot.com', name: 'HubSpot' },
  gmail: { src: 'https://logo.clearbit.com/gmail.com', name: 'Gmail' },
  googleDrive: { src: 'https://cdn.jsdelivr.net/npm/simple-icons@latest/icons/googledrive.svg', name: 'Google Drive', isSvg: true },
  trello: { src: 'https://logo.clearbit.com/trello.com', name: 'Trello' },
  clickup: { src: 'https://logo.clearbit.com/clickup.com', name: 'ClickUp' },
  salesforce: { src: 'https://logo.clearbit.com/salesforce.com', name: 'Salesforce' },
  calendly: { src: 'https://logo.clearbit.com/calendly.com', name: 'Calendly' },
  xero: { src: 'https://logo.clearbit.com/xero.com', name: 'Xero' },
  shopify: { src: 'https://logo.clearbit.com/shopify.com', name: 'Shopify' },
  stripe: { src: 'https://logo.clearbit.com/stripe.com', name: 'Stripe' },
  mailchimp: { src: 'https://logo.clearbit.com/mailchimp.com', name: 'Mailchimp' },
};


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
    ICONS.airtable,
    ICONS.openai,
    ICONS.zapier,
    ICONS.notion,
    ICONS.slack,
    ICONS.google,
    ICONS.outlook,
    ICONS.n8n,
    ICONS.quickbooks,
    ICONS.excel,
    ICONS.trello,
  ];

  const iconsRow2 = [
    ICONS.asana,
    ICONS.hubspot,
    ICONS.gmail,
    ICONS.googleDrive,
    ICONS.clickup,
    ICONS.salesforce,
    ICONS.calendly,
    ICONS.xero,
    ICONS.shopify,
    ICONS.stripe,
    ICONS.mailchimp,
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
                   <div className="w-16 h-16 p-2 flex items-center justify-center text-gray-300 transition-transform duration-300 group-hover:scale-110">
                       <img 
                         src={icon.src} 
                         alt={`${icon.name} logo`} 
                         className={`w-full h-full object-contain ${icon.isSvg ? 'invert' : ''}`} 
                       />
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
                   <div className="w-16 h-16 p-2 flex items-center justify-center text-gray-300 transition-transform duration-300 group-hover:scale-110">
                       <img 
                         src={icon.src} 
                         alt={`${icon.name} logo`} 
                         className={`w-full h-full object-contain ${icon.isSvg ? 'invert' : ''}`} 
                       />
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