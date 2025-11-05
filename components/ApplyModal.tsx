import React, { useState, useEffect } from 'react';
import ReactDOM from 'react-dom';

interface ApplyModalProps {
  isOpen: boolean;
  onClose: () => void;
}

// IMPORTANT: A NEW Google Apps Script URL needs to be created for this specific form.
// This is a placeholder and will not work without being replaced.
const APPS_SCRIPT_URL = 'https://script.google.com/macros/s/AKfycbyd1_RbfV-GvR7x-Pa1o-LqEvqT8Lmy9iVq35f_f0f2Q-s-J_b_b-A-S/exec';

const ApplyModal: React.FC<ApplyModalProps> = ({ isOpen, onClose }) => {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    resumeUrl: '',
    portfolioUrl: '',
    coverLetter: '',
    referralSource: '',
  });
  const [submitted, setSubmitted] = useState(false);
  const [isProcessing, setIsProcessing] = useState(false);
  const [modalRoot, setModalRoot] = useState<HTMLElement | null>(null);

  useEffect(() => {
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
    return () => {
        document.body.style.overflow = 'auto';
    };
  }, [isOpen]);

  useEffect(() => {
    if (!isOpen) {
        setTimeout(() => {
            setSubmitted(false);
            setFormData({
              name: '',
              email: '',
              phone: '',
              resumeUrl: '',
              portfolioUrl: '',
              coverLetter: '',
              referralSource: '',
            });
        }, 300);
    }
  }, [isOpen]);

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
  };
  
  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsProcessing(true);

    const dataToSend = new URLSearchParams();
    dataToSend.append('timestamp', new Date().toISOString());

    for (const key in formData) {
      dataToSend.append(key, formData[key as keyof typeof formData]);
    }

    try {
      fetch(APPS_SCRIPT_URL, {
        method: 'POST',
        mode: 'no-cors',
        body: dataToSend,
        headers: {
            'Content-Type': 'application/x-www-form-urlencoded',
        },
      });
    } catch (error) {
      console.error("Fetch error (expected with no-cors to Google Apps Script):", error);
    } 
    
    setTimeout(() => {
        setIsProcessing(false);
        setSubmitted(true);
    }, 2500);
  };

  if (!isOpen || !modalRoot) return null;

  const inputClasses = "w-full px-5 py-3 bg-oxford-blue/50 border border-oxford-blue rounded-lg text-white placeholder-gray-500 focus:outline-none focus:ring-2 focus:ring-baby-blue";
  const labelClasses = "block text-gray-400 mb-2 text-sm font-medium";

  const modalContent = (
     <div 
      className="fixed inset-0 z-[100] flex items-center justify-center bg-black/70 backdrop-blur-sm animate-[fade-in_0.3s_ease-out]"
      onClick={onClose}
      role="dialog"
      aria-modal="true"
      aria-labelledby="apply-modal-title"
    >
      <style>{`
        @keyframes fade-in { from { opacity: 0; } to { opacity: 1; } }
        @keyframes scale-up { from { transform: scale(0.95); opacity: 0; } to { transform: scale(1); opacity: 1; } }
      `}</style>
      <div 
        className="bg-oxford-blue/90 border border-baby-blue/20 rounded-2xl shadow-2xl p-8 w-full max-w-2xl max-h-[90vh] overflow-y-auto m-4 relative animate-[scale-up_0.3s_ease-out] transition-all duration-300"
        onClick={e => e.stopPropagation()}
        style={{ minHeight: '400px' }}
      >
        <button 
          onClick={onClose} 
          className="absolute top-4 right-4 text-gray-400 hover:text-white transition-colors z-10"
          aria-label="Close modal"
        >
          <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" /></svg>
        </button>

        {isProcessing ? (
          <div className="text-center py-10 px-4 flex flex-col items-center justify-center h-full">
            <svg className="animate-spin h-12 w-12 text-baby-blue mb-6" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24"><circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle><path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path></svg>
            <h2 className="font-montserrat text-3xl font-bold text-white mb-2">Submitting Application</h2>
            <p className="text-gray-300 text-lg">Please wait a moment...</p>
          </div>
        ) : submitted ? (
          <div className="text-center py-10 px-4 flex flex-col items-center justify-center h-full">
             <h2 id="apply-modal-title" className="font-montserrat text-3xl font-bold text-white mb-4">Application Submitted!</h2>
             <p className="text-gray-300 text-lg leading-relaxed">
               Thank you for your interest in joining Operis. We've received your application and will review it carefully. If your profile matches our needs, we'll contact you at <span className="font-semibold text-baby-blue">{formData.email}</span>.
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
              <h2 id="apply-modal-title" className="font-montserrat text-3xl font-bold text-white">Apply to Join Our Team</h2>
              <p className="mt-2 text-gray-400">We're excited to see what you can bring to Operis.</p>
            </div>
            
            <form onSubmit={handleSubmit} className="space-y-6">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                 <div>
                    <label htmlFor="name-apply" className={labelClasses}>Full Name</label>
                    <input type="text" name="name" id="name-apply" value={formData.name} onChange={handleChange} required placeholder="John Doe" className={inputClasses} />
                 </div>
                 <div>
                    <label htmlFor="email-apply" className={labelClasses}>Email</label>
                    <input type="email" name="email" id="email-apply" value={formData.email} onChange={handleChange} required placeholder="you@example.com" className={inputClasses} />
                 </div>
              </div>
               <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                 <div>
                    <label htmlFor="phone-apply" className={labelClasses}>Phone Number (Optional)</label>
                    <input type="tel" name="phone" id="phone-apply" value={formData.phone} onChange={handleChange} placeholder="(123) 456-7890" className={inputClasses} />
                 </div>
                  <div>
                    <label htmlFor="referralSource-apply" className={labelClasses}>How did you hear about us? (Optional)</label>
                    <input type="text" name="referralSource" id="referralSource-apply" value={formData.referralSource} onChange={handleChange} placeholder="e.g., LinkedIn, a friend" className={inputClasses} />
                 </div>
              </div>

               <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                 <div>
                    <label htmlFor="resumeUrl-apply" className={labelClasses}>Resume/CV Link</label>
                    <input type="url" name="resumeUrl" id="resumeUrl-apply" value={formData.resumeUrl} onChange={handleChange} required placeholder="https://..." className={inputClasses} />
                 </div>
                 <div>
                    <label htmlFor="portfolioUrl-apply" className={labelClasses}>Portfolio/LinkedIn Link (Optional)</label>
                    <input type="url" name="portfolioUrl" id="portfolioUrl-apply" value={formData.portfolioUrl} onChange={handleChange} placeholder="https://..." className={inputClasses} />
                 </div>
              </div>

              <div>
                <label htmlFor="coverLetter-apply" className={labelClasses}>Why do you want to work at Operis?</label>
                <textarea name="coverLetter" id="coverLetter-apply" rows={6} value={formData.coverLetter} onChange={handleChange} required placeholder="Tell us about yourself and why you'd be a great fit..." className={`${inputClasses} resize-none`}></textarea>
              </div>

              <div className="text-center pt-2">
                <button 
                  type="submit"
                  disabled={isProcessing}
                  className="inline-block bg-french-bistre text-oxford-blue font-bold text-lg px-8 py-3 rounded-lg hover:bg-baby-blue transition duration-200 transform hover:scale-105 disabled:bg-gray-500 disabled:cursor-not-allowed disabled:scale-100"
                >
                  {isProcessing ? 'Submitting...' : 'Submit Application'}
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

export default React.memo(ApplyModal);