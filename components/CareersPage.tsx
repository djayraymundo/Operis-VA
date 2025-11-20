
import React, { useState, useEffect, useCallback } from 'react';
import ApplyModal from './ApplyModal';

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

// --- New Icons for Candidate Profile ---

const TechIcon: React.FC = () => (
  <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5}>
    <path strokeLinecap="round" strokeLinejoin="round" d="M10 20l4-16m4 4l4 4-4 4M6 16l-4-4 4-4" />
  </svg>
);

const ProactiveIcon: React.FC = () => (
  <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5}>
     <path strokeLinecap="round" strokeLinejoin="round" d="M13 10V3L4 14h7v7l9-11h-7z" />
  </svg>
);

const CommIcon: React.FC = () => (
  <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5}>
    <path strokeLinecap="round" strokeLinejoin="round" d="M8 12h.01M12 12h.01M16 12h.01M21 12c0 4.418-4.03 8-9 8a9.863 9.863 0 01-4.255-.949L3 20l1.395-3.72C3.512 15.042 3 13.574 3 12c0-4.418 4.03-8 9-8s9 3.582 9 8z" />
  </svg>
);

const DetailIcon: React.FC = () => (
  <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5}>
    <path strokeLinecap="round" strokeLinejoin="round" d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0zM10 7v3m0 0v3m0-3h3m-3 0H7" />
  </svg>
);

const AdaptIcon: React.FC = () => (
  <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5}>
    <path strokeLinecap="round" strokeLinejoin="round" d="M4 4v5h.582m15.356 2A8.001 8.001 0 004.582 9m0 0H9m11 11v-5h-.581m0 0a8.003 8.003 0 01-15.357-2m15.357 2H15" />
  </svg>
);

const CareersPage: React.FC = () => {
  const [isModalOpen, setIsModalOpen] = useState(false);

  const openModal = useCallback(() => {
      setIsModalOpen(true);
  }, []);

  const closeModal = useCallback(() => {
      setIsModalOpen(false);
  }, []);

  useEffect(() => {
    window.scrollTo(0, 0);
  }, []);

  const whyJoinItems = [
      { icon: <TrainingIcon />, title: 'Training & Certification', description: 'World-class skills to set you apart.' },
      { icon: <OpportunitiesIcon />, title: 'Reliable Opportunities', description: 'Work with international clients who value your expertise.' },
      { icon: <CommunityIcon />, title: 'Community & Support', description: 'A family that learns and grows together.' },
      { icon: <RecognitionIcon />, title: 'Recognition', description: 'Awards and milestones that celebrate you.' },
  ];

  const whatWeLookForItems = [
      { icon: <TechIcon />, title: 'Tech-Savvy', description: "Proficient with modern digital tools, from project management software to AI-powered platforms. You love learning new tech." },
      { icon: <ProactiveIcon />, title: 'Proactive & Resourceful', description: "You don't wait for instructions. You anticipate needs, solve problems independently, and take initiative." },
      { icon: <CommIcon />, title: 'Excellent Communicator', description: "Clear, concise, and professional communication is your strength. You can build rapport and collaborate effectively." },
      { icon: <DetailIcon />, title: 'Detail-Oriented', description: "You have a keen eye for accuracy and quality. Nothing gets past you, from typos to inconsistencies in a report." },
      { icon: <AdaptIcon />, title: 'Adaptable & Resilient', description: "You thrive in a fast-paced environment, embrace change, and view challenges as opportunities for growth." }
  ];

  const expertiseAreas = [
    {
      title: "Virtual Assistant Services",
      skills: [
        "Inbox & calendar mastery",
        "Meeting prep & follow-up",
        "Communication management",
        "Smart task delegation",
        "SOP documentation"
      ]
    },
    {
      title: "Strategic Content Planning",
      skills: [
        "Content repurposing",
        "Scheduling & publishing",
        "Community engagement",
        "Brand voice consistency",
        "Strategic content planning"
      ]
    },
    {
      title: "AI Tech-Savvy VAs",
      skills: [
        "Leveraging AI for efficiency",
        "AI agent deployment",
        "Custom ChatGPT templates",
        "Data analysis with AI tools",
        "AI-driven research & insights"
      ]
    },
    {
      title: "Automation + AI Systems",
      skills: [
        "Workflow design & optimization",
        "CRM setup & integration",
        "GHL automations",
        "System implementation & maintenance",
        "Process streamlining with AI"
      ]
    }
  ];

  return (
      <>
          <section id="careers-page" className="py-28 sm:py-36 bg-transparent min-h-screen">
              <div className="container mx-auto px-4 sm:px-6 lg:px-8">
                  
                  {/* Hero */}
                  <div className="max-w-3xl mx-auto text-center mb-20">
                      <h1 className="font-playfair text-5xl md:text-7xl font-bold mb-6">
                          <span className="text-white">Join the </span> <span className="text-[#9F8151]">Operis Team</span>
                      </h1>
                      <p className="text-lg sm:text-xl text-platinum tracking-wide mb-8">
                          Grow your career with a forward-thinking agency. We are looking for elite talent to help our clients scale.
                      </p>
                      <button 
                          onClick={openModal}
                          className="inline-block bg-french-bistre text-oxford-blue font-bold text-lg px-10 py-4 rounded-lg hover:bg-baby-blue transition-all duration-300 transform hover:scale-105 shadow-lg hover:shadow-baby-blue/30 focus:outline-none focus:ring-4 focus:ring-french-bistre/50">
                          Apply Now
                      </button>
                  </div>

                  {/* Core Expertise Section (New) */}
                  <div className="mb-24">
                    <h2 className="font-montserrat text-3xl font-bold text-white mb-12 text-center">
                        Our Core VA Expertise
                    </h2>
                    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 max-w-7xl mx-auto">
                      {expertiseAreas.map((area, index) => (
                        <div 
                          key={index}
                          className="bg-oxford-blue/30 backdrop-blur-sm p-6 rounded-xl border border-baby-blue/10 hover:border-baby-blue/30 transition-all duration-300 hover:shadow-lg hover:-translate-y-1"
                        >
                          <h3 className="font-playfair text-xl font-bold text-baby-blue mb-4 min-h-[3rem] flex items-center">
                            {area.title}
                          </h3>
                          <ul className="space-y-3">
                            {area.skills.map((skill, skillIndex) => (
                              <li key={skillIndex} className="flex items-start text-gray-300 text-sm">
                                <svg className="w-4 h-4 text-french-bistre mt-0.5 mr-2 flex-shrink-0" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                                </svg>
                                <span>{skill}</span>
                              </li>
                            ))}
                          </ul>
                        </div>
                      ))}
                    </div>
                  </div>

                  {/* Why Join Operis */}
                  <div className="mb-24">
                      <h2 className="font-montserrat text-3xl font-bold text-white mb-12 text-center">
                        Why Join Operis?
                      </h2>
                      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8 max-w-6xl mx-auto">
                          {whyJoinItems.map((item, index) => (
                              <div 
                                  key={index} 
                                  className="group relative bg-oxford-blue/40 backdrop-blur-sm p-8 rounded-2xl border border-baby-blue/20 text-center flex flex-col items-center transition-all duration-300 hover:-translate-y-2 hover:shadow-xl"
                              >
                                  <div className="mb-6 transform group-hover:scale-110 transition-transform duration-300">{item.icon}</div>
                                  <h4 className="font-semibold text-white text-xl mb-3">{item.title}</h4>
                                  <p className="text-gray-400 text-base">{item.description}</p>
                              </div>
                          ))}
                      </div>
                  </div>
                  
                  {/* What We Look For */}
                  <div className="mb-24">
                      <h3 className="font-montserrat text-3xl font-bold text-white mb-16 text-center">
                          Our Ideal Candidate Profile
                      </h3>
                      <div className="flex flex-wrap justify-center gap-6 max-w-6xl mx-auto">
                          {whatWeLookForItems.map((item, index) => (
                              <div 
                                  key={index}
                                  className="w-full sm:w-[calc(50%-12px)] lg:w-[calc(33.333%-16px)] group bg-oxford-blue/30 backdrop-blur-md p-8 rounded-2xl border border-white/5 hover:border-baby-blue/30 transition-all duration-500 hover:bg-oxford-blue/50 hover:-translate-y-2 hover:shadow-xl hover:shadow-black/20 flex flex-col items-start text-left"
                              >
                                  <div className="w-12 h-12 rounded-xl bg-french-bistre/10 border border-french-bistre/20 flex items-center justify-center mb-6 text-baby-blue group-hover:text-white group-hover:bg-french-bistre group-hover:border-french-bistre transition-all duration-300 shadow-inner">
                                      {item.icon}
                                  </div>
                                  <h4 className="font-playfair text-xl font-bold text-white mb-3 group-hover:text-baby-blue transition-colors">{item.title}</h4>
                                  <p className="text-gray-400 text-sm leading-relaxed">{item.description}</p>
                              </div>
                          ))}
                      </div>
                  </div>

                </div>
          </section>
          <ApplyModal isOpen={isModalOpen} onClose={closeModal} />
      </>
  );
};

export default CareersPage;
