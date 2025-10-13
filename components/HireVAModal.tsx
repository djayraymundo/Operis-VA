import React, { useState, useEffect } from 'react';
import ReactDOM from 'react-dom';
import { SERVICES } from '../constants';

interface HireVAModalProps {
  isOpen: boolean;
  onClose: () => void;
}

// IMPORTANT: Replace this with the NEW Web App URL you get after re-deploying your script.
const APPS_SCRIPT_URL = 'https://script.google.com/macros/s/AKfycbykLpOU-wRTTR-0bQPXOLzN3-ErAywL6WCl7UuJQflJM3wr6TvUO0JPMkSD1zU3EDVz/exec';

const HireVAModal: React.FC<HireVAModalProps> = ({ isOpen, onClose }) => {
  const [formData, setFormData] = useState({
    name: '',
    company: '',
    email: '',
    phone: '',
    industry: '',
    hasUsedVA: '',
    businessDuration: '',
    delegateTasks: '',
    challenges: '',
    goals: '',
    hoursNeeded: '',
    budget: '',
    communicationPref: '',
    startDate: '',
    anythingElse: '',
    vaExperienceLevel: '',
    discountCode: '',
    referralSource: '',
    services: [] as string[],
  });
  const [submitted, setSubmitted] = useState(false);
  const [isProcessing, setIsProcessing] = useState(false);
  const [modalRoot, setModalRoot] = useState<HTMLElement | null>(null);


  useEffect(() => {
    // We need to find the element in the DOM after the component mounts,
    // as it won't be available during server-side rendering.
    setModalRoot(document.getElementById('modal-root'));

    const handleEsc = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        onClose();
      }
    };
    window.addEventListener('keydown', handleEsc);

    return () => {
        window.removeEventListener('keydown', handleEsc);
    };
  }, [onClose]);

  useEffect(() => {
    if (isOpen) {
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = 'auto';
    }
    // Cleanup style on unmount
    return () => {
        document.body.style.overflow = 'auto';
    };
  }, [isOpen]);


  useEffect(() => {
    if (!isOpen) {
        // Delay reset to allow closing animation
        setTimeout(() => {
            setSubmitted(false);
            setFormData({
                name: '', company: '', email: '', phone: '', industry: '',
                hasUsedVA: '', businessDuration: '', delegateTasks: '',
                challenges: '', goals: '', hoursNeeded: '', budget: '',
                communicationPref: '', startDate: '', anythingElse: '',
                vaExperienceLevel: '', discountCode: '', referralSource: '',
                services: []
            });
        }, 300); // Match animation duration
    }
  }, [isOpen]);

  const handleServiceToggle = (serviceTitle: string) => {
    setFormData(prev => {
      const services = prev.services.includes(serviceTitle)
        ? prev.services.filter(s => s !== serviceTitle)
        : [...prev.services, serviceTitle];
      return { ...prev, services };
    });
  };

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
  };
  
  const handleTextAreaChange = (e: React.ChangeEvent<HTMLTextAreaElement>) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
  };
  
  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsProcessing(true);

    const dataToSend = new URLSearchParams();
    
    // Add a timestamp for better record-keeping in the spreadsheet
    dataToSend.append('timestamp', new Date().toISOString());

    for (const key in formData) {
      const value = formData[key as keyof typeof formData];
      if (Array.isArray(value)) {
        dataToSend.append(key, value.join(', '));
      } else {
        dataToSend.append(key, value as string);
      }
    }

    try {
      // We are not awaiting the result here because 'no-cors' mode
      // means we won't get a readable response anyway.
      // The request is "fire and forget".
      fetch(APPS_SCRIPT_URL, {
        method: 'POST',
        mode: 'no-cors', // This is necessary to prevent a CORS error due to Google's redirect response.
        body: dataToSend,
        headers: {
            'Content-Type': 'application/x-www-form-urlencoded',
        },
      });
    } catch (error) {
      // This error is expected with 'no-cors' mode and can be safely ignored.
      // The data is sent before the error is thrown.
      console.error("Fetch error (expected with no-cors to Google Apps Script):", error);
    } 
    
    // Simulate a network delay for a better UX, then show success message.
    setTimeout(() => {
        setIsProcessing(false);
        setSubmitted(true);
    }, 2500);
  };


  if (!isOpen || !modalRoot) return null;

  const hoursOptions = ['20hrs/ week', '40hours/week', 'Project-Based', 'Not Sure'];
  const vaExperienceOptions = ["Yes, It's fine", 'No, I want an experienced VA', 'Either way is fine with me'];
  const referralSources = ['Referral', 'TikTok', 'LinkedIn', 'Facebook', 'Instagram', 'Other'];

  const inputClasses = "w-full px-5 py-3 bg-oxford-blue/50 border border-oxford-blue rounded-lg text-white placeholder-gray-500 focus:outline-none focus:ring-2 focus:ring-baby-blue";
  const labelClasses = "block text-gray-400 mb-2 text-sm font-medium";

  const modalContent = (
     <div 
      className="fixed inset-0 z-[100] flex items-center justify-center bg-black/70 backdrop-blur-sm animate-[fade-in_0.3s_ease-out]"
      onClick={onClose}
      role="dialog"
      aria-modal="true"
      aria-labelledby="hire-va-modal-title"
    >
      <style>{`
        @keyframes fade-in {
          from { opacity: 0; }
          to { opacity: 1; }
        }
        @keyframes scale-up {
          from {
            transform: scale(0.95);
            opacity: 0;
          }
          to {
            transform: scale(1);
            opacity: 1;
          }
        }
      `}</style>
      <div 
        className="bg-oxford-blue/90 border border-baby-blue/20 rounded-2xl shadow-2xl p-8 w-full max-w-3xl max-h-[90vh] overflow-y-auto m-4 relative animate-[scale-up_0.3s_ease-out] transition-all duration-300"
        onClick={e => e.stopPropagation()}
        style={{ minHeight: '400px' }}
      >
        <button 
          onClick={onClose} 
          className="absolute top-4 right-4 text-gray-400 hover:text-white transition-colors z-10"
          aria-label="Close modal"
        >
          <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
          </svg>
        </button>

        {isProcessing ? (
          <div className="text-center py-10 px-4 flex flex-col items-center justify-center h-full">
            <svg className="animate-spin h-12 w-12 text-baby-blue mb-6" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24">
              <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
              <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
            </svg>
            <h2 className="font-montserrat text-3xl font-bold text-white mb-2">Processing Request</h2>
            <p className="text-gray-300 text-lg">Please wait a moment...</p>
          </div>
        ) : submitted ? (
          <div className="text-center py-10 px-4 flex flex-col items-center justify-center h-full">
             <h2 id="hire-va-modal-title" className="font-montserrat text-3xl font-bold text-white mb-4">Thank You!</h2>
             <p className="text-gray-300 text-lg leading-relaxed">
               Your request has been successfully submitted. A member of our team will review your information and reach out to you at{' '}
               <span className="font-semibold text-baby-blue">{formData.email}</span> shortly to schedule a consultation.
             </p>
             <button 
               onClick={onClose}
               className="mt-8 inline-block bg-french-bistre text-oxford-blue font-bold text-lg px-6 py-2 rounded-lg hover:bg-baby-blue transition-all duration-300"
             >
               Close
             </button>
          </div>
        ) : (
          <>
            <div className="text-center mb-8">
              <h2 id="hire-va-modal-title" className="font-montserrat text-3xl font-bold text-white">Hire a Virtual Assistant</h2>
              <p className="mt-2 text-gray-400">Fill out the form below to get started.</p>
            </div>
            
            <form onSubmit={handleSubmit} className="space-y-6">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                 <div>
                    <label htmlFor="name-modal" className={labelClasses}>Full Name</label>
                    <input type="text" name="name" id="name-modal" value={formData.name} onChange={handleChange} required placeholder="John Doe" className={inputClasses} />
                 </div>
                 <div>
                    <label htmlFor="company-modal" className={labelClasses}>Company Name</label>
                    <input type="text" name="company" id="company-modal" value={formData.company} onChange={handleChange} placeholder="Innovate Inc." className={inputClasses} />
                 </div>
                 <div>
                    <label htmlFor="email-modal" className={labelClasses}>Email</label>
                    <input type="email" name="email" id="email-modal" value={formData.email} onChange={handleChange} required placeholder="you@example.com" className={inputClasses} />
                 </div>
                 <div>
                    <label htmlFor="phone-modal" className={labelClasses}>Phone Number</label>
                    <input type="tel" name="phone" id="phone-modal" value={formData.phone} onChange={handleChange} placeholder="(123) 456-7890" className={inputClasses} />
                 </div>
                 <div>
                    <label htmlFor="industry-modal" className={labelClasses}>What industry is your business in?</label>
                    <input type="text" name="industry" id="industry-modal" value={formData.industry} onChange={handleChange} placeholder="e.g., E-commerce, SaaS" className={inputClasses} />
                 </div>
                 <div>
                    <label htmlFor="businessDuration-modal" className={labelClasses}>How long have you been in business?</label>
                    <input type="text" name="businessDuration" id="businessDuration-modal" value={formData.businessDuration} onChange={handleChange} placeholder="e.g., 2 years" className={inputClasses} />
                 </div>
              </div>

              <div>
                <label className={labelClasses}>Have you worked with a Virtual Assistant before?</label>
                <div className="flex gap-4">
                  {['Yes', 'No'].map(option => (
                    <label key={option} className={`px-4 py-2 text-sm rounded-lg border transition-colors duration-200 cursor-pointer ${
                      formData.hasUsedVA === option 
                      ? 'bg-baby-blue/20 border-baby-blue text-white' 
                      : 'bg-oxford-blue/40 border-oxford-blue hover:border-baby-blue/50 text-gray-300'
                    }`}>
                      <input type="radio" name="hasUsedVA" value={option} checked={formData.hasUsedVA === option} onChange={handleChange} className="sr-only" />
                      {option}
                    </label>
                  ))}
                </div>
              </div>
              
              <div>
                <label className={labelClasses}>Which services are you interested in?</label>
                <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-3">
                    {SERVICES.map(service => (
                        <button
                            type="button"
                            key={service.title}
                            onClick={() => handleServiceToggle(service.title)}
                            className={`px-3 py-2 text-sm rounded-lg border transition-colors duration-200 text-left ${
                                formData.services.includes(service.title) 
                                ? 'bg-baby-blue/20 border-baby-blue text-white' 
                                : 'bg-oxford-blue/40 border-oxford-blue hover:border-baby-blue/50 text-gray-300'
                            }`}
                        >
                            {service.title}
                        </button>
                    ))}
                </div>
              </div>

              <div>
                <label htmlFor="delegateTasks-modal" className={labelClasses}>What tasks would you wish to delegate to your VA?</label>
                <textarea name="delegateTasks" id="delegateTasks-modal" rows={4} value={formData.delegateTasks} onChange={handleTextAreaChange} required placeholder="e.g., Email management, social media scheduling..." className={`${inputClasses} resize-none`}></textarea>
              </div>
              <div>
                <label htmlFor="challenges-modal" className={labelClasses}>What challenges are you currently facing in your business operations?</label>
                <textarea name="challenges" id="challenges-modal" rows={4} value={formData.challenges} onChange={handleTextAreaChange} required placeholder="e.g., Lack of time for strategic planning..." className={`${inputClasses} resize-none`}></textarea>
              </div>
              <div>
                <label htmlFor="goals-modal" className={labelClasses}>What would you like to achieve by working with Operis VA?</label>
                <textarea name="goals" id="goals-modal" rows={4} value={formData.goals} onChange={handleTextAreaChange} required placeholder="e.g., Increase productivity by 20%, focus on business growth..." className={`${inputClasses} resize-none`}></textarea>
              </div>
              
              <div>
                <label className={labelClasses}>How many hours of support do you think you'll need weekly?</label>
                <div className="grid grid-cols-2 md:grid-cols-4 gap-3">
                  {hoursOptions.map(option => (
                    <label key={option} className={`px-3 py-2 text-sm rounded-lg border transition-colors duration-200 text-center cursor-pointer ${
                        formData.hoursNeeded === option
                        ? 'bg-baby-blue/20 border-baby-blue text-white'
                        : 'bg-oxford-blue/40 border-oxford-blue hover:border-baby-blue/50 text-gray-300'
                    }`}>
                      <input type="radio" name="hoursNeeded" value={option} checked={formData.hoursNeeded === option} onChange={handleChange} className="sr-only" />
                      {option}
                    </label>
                  ))}
                </div>
              </div>
              
              <div>
                <label className={labelClasses}>Do you accept entry-level VAs for the position?</label>
                <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                  {vaExperienceOptions.map(option => (
                     <label key={option} className={`px-3 py-2 text-sm rounded-lg border transition-colors duration-200 text-center cursor-pointer ${
                        formData.vaExperienceLevel === option
                        ? 'bg-baby-blue/20 border-baby-blue text-white'
                        : 'bg-oxford-blue/40 border-oxford-blue hover:border-baby-blue/50 text-gray-300'
                    }`}>
                      <input type="radio" name="vaExperienceLevel" value={option} checked={formData.vaExperienceLevel === option} onChange={handleChange} className="sr-only" />
                      {option}
                    </label>
                  ))}
                </div>
              </div>
              
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div>
                  <label htmlFor="budget-modal" className={labelClasses}>What is your budget range?</label>
                  <input type="text" name="budget" id="budget-modal" value={formData.budget} onChange={handleChange} placeholder="e.g., $500 - $1000 / month" className={inputClasses} />
                </div>
                <div>
                  <label htmlFor="communicationPref-modal" className={labelClasses}>Preferred communication style and platform?</label>
                  <input type="text" name="communicationPref" id="communicationPref-modal" value={formData.communicationPref} onChange={handleChange} placeholder="e.g., Daily check-ins via Slack" className={inputClasses} />
                </div>
                <div>
                  <label htmlFor="startDate-modal" className={labelClasses}>When would you like to get started?</label>
                  <input type="text" name="startDate" id="startDate-modal" value={formData.startDate} onChange={handleChange} placeholder="e.g., As soon as possible" className={inputClasses} />
                </div>
                <div>
                  <label htmlFor="discountCode-modal" className={labelClasses}>Discount Code</label>
                  <input type="text" name="discountCode" id="discountCode-modal" value={formData.discountCode} onChange={handleChange} placeholder="Enter code if you have one" className={inputClasses} />
                </div>
              </div>
              
              <div>
                <label htmlFor="anythingElse-modal" className={labelClasses}>Is there anything else you’d like us to know?</label>
                <textarea name="anythingElse" id="anythingElse-modal" rows={4} value={formData.anythingElse} onChange={handleTextAreaChange} placeholder="Optional..." className={`${inputClasses} resize-none`}></textarea>
              </div>

              <div>
                <label htmlFor="referralSource-modal" className={labelClasses}>Where did you hear about us?</label>
                <select name="referralSource" id="referralSource-modal" value={formData.referralSource} onChange={handleChange} className={inputClasses}>
                  <option value="" disabled>Select an option</option>
                  {referralSources.map(source => <option key={source} value={source}>{source}</option>)}
                </select>
              </div>

              <div className="text-center pt-2">
                <button 
                  type="submit"
                  disabled={isProcessing}
                  className="inline-block bg-french-bistre text-oxford-blue font-bold text-lg px-8 py-3 rounded-lg hover:bg-baby-blue transition duration-200 transform hover:scale-105 disabled:bg-gray-500 disabled:cursor-not-allowed disabled:scale-100"
                >
                  {isProcessing ? 'Submitting...' : 'Submit Request'}
                </button>
              </div>
            </form>
          </>
        )}
      </div>
    </div>
  );
  
  return ReactDOM.createPortal(modalContent, modalRoot);
};

export default React.memo(HireVAModal);