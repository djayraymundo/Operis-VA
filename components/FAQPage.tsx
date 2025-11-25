
import React, { useEffect, useState } from 'react';
import { FAQS } from '../constants';

const FAQItem = ({ question, answer }: { question: string; answer: string }) => {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <div className="border-b border-oxford-blue/50 last:border-0">
      <button
        onClick={() => setIsOpen(!isOpen)}
        className="w-full text-left py-6 flex justify-between items-center focus:outline-none group"
      >
        <span className={`font-montserrat text-lg md:text-xl font-semibold transition-colors duration-300 ${isOpen ? 'text-baby-blue' : 'text-white group-hover:text-baby-blue'}`}>
          {question}
        </span>
        <span className={`ml-6 flex-shrink-0 transform transition-transform duration-300 ${isOpen ? 'rotate-180' : 'rotate-0'}`}>
           <svg className="w-6 h-6 text-baby-blue" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
           </svg>
        </span>
      </button>
      <div 
        className={`overflow-hidden transition-all duration-300 ease-in-out ${isOpen ? 'max-h-96 opacity-100 mb-6' : 'max-h-0 opacity-0'}`}
      >
        <p className="text-gray-300 leading-relaxed">
          {answer}
        </p>
      </div>
    </div>
  );
};

const FAQPage: React.FC = () => {
  useEffect(() => {
    window.scrollTo(0, 0);
  }, []);

  return (
    <section id="faq-page" className="py-28 sm:py-36 bg-transparent min-h-screen">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="max-w-3xl mx-auto text-center mb-16">
          <h1 className="font-playfair text-5xl md:text-7xl font-bold mb-6">
            <span className="text-white">Frequently Asked</span> <span className="text-[#9F8151]">Questions</span>
          </h1>
          <p className="text-lg sm:text-xl text-platinum tracking-wide">
            Everything you need to know about working with Operis, hiring VAs, and scaling your operations.
          </p>
        </div>

        <div className="max-w-3xl mx-auto bg-oxford-blue/30 backdrop-blur-md rounded-2xl border border-white/5 p-6 md:p-10 shadow-2xl">
          {FAQS.map((faq, index) => (
            <FAQItem key={index} question={faq.question} answer={faq.answer} />
          ))}
        </div>
        
        <div className="mt-16 text-center">
             <p className="text-gray-400 mb-6">Still have questions? We're here to help.</p>
             <a 
               href="mailto:contact@operis.com" // Update with real email
               className="inline-block bg-transparent border border-baby-blue text-baby-blue font-bold px-8 py-3 rounded-lg hover:bg-baby-blue hover:text-oxford-blue transition-all duration-300"
             >
               Contact Support
             </a>
        </div>
      </div>
    </section>
  );
};

export default FAQPage;
