import React, { useState } from 'react';
import { FAQS } from '../constants';
import type { FAQ } from '../types';

const FaqItem: React.FC<{ faq: FAQ; isOpen: boolean; onClick: () => void }> = ({ faq, isOpen, onClick }) => {
  return (
    <div className="border-b border-ocean-blue-800 last:border-b-0">
      <button
        onClick={onClick}
        className="w-full flex justify-between items-center text-left py-6 px-6 text-white hover:text-ocean-blue-300 transition-colors"
        aria-expanded={isOpen}
      >
        <span className="text-lg font-medium">{faq.question}</span>
        <span className={`transform transition-transform duration-300 ${isOpen ? 'rotate-45' : 'rotate-0'}`}>
          <svg className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 6v12m6-6H6" />
          </svg>
        </span>
      </button>
      <div
        className={`overflow-hidden transition-all duration-300 ease-in-out ${isOpen ? 'max-h-96 opacity-100' : 'max-h-0 opacity-0'}`}
      >
        <div className="pb-6 px-6 text-gray-400">
          <p>{faq.answer}</p>
        </div>
      </div>
    </div>
  );
};

const FAQSection: React.FC = () => {
  const [openIndex, setOpenIndex] = useState<number | null>(null);

  const handleToggle = (index: number) => {
    setOpenIndex(openIndex === index ? null : index);
  };

  return (
    <section id="faq" className="py-20 sm:py-28 bg-ocean-blue-950/30 scroll-mt-20">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="max-w-3xl mx-auto text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-extrabold text-white">Frequently Asked Questions</h2>
          <p className="mt-4 text-lg text-gray-400">
            Your questions, answered. Everything you need to know about working with us.
          </p>
        </div>
        <div className="max-w-3xl mx-auto border border-ocean-blue-800 rounded-lg overflow-hidden">
          {FAQS.map((faq, index) => (
            <FaqItem
              key={index}
              faq={faq}
              isOpen={openIndex === index}
              onClick={() => handleToggle(index)}
            />
          ))}
        </div>
      </div>
    </section>
  );
};

export default FAQSection;
