
import React from 'react';
import { PROCESS_STEPS } from '../constants';
import type { ProcessStep } from '../types';

const ProcessStepCard: React.FC<{ step: ProcessStep, isFirst: boolean, isLast: boolean }> = ({ step, isFirst, isLast }) => (
  <div className="relative flex-1 flex flex-col items-center">
    {!isFirst && (
      <div className="lg:hidden absolute bottom-full left-1/2 -translate-x-1/2 w-0.5 h-12 bg-ocean-blue-800" aria-hidden="true" />
    )}
    <div className="flex flex-col items-center text-center z-10">
      <div className="flex items-center justify-center w-20 h-20 bg-ocean-blue-950 border-2 border-ocean-blue-800 rounded-full text-ocean-blue-400 mb-4">
        {step.icon}
      </div>
      <h3 className="text-xl font-bold text-white mb-2">{step.title}</h3>
      <p className="text-gray-400">{step.description}</p>
    </div>
    {!isLast && (
       <div className="hidden lg:block absolute top-10 left-1/2 w-full h-0.5 bg-ocean-blue-800 -translate-y-1/2"></div>
    )}
  </div>
);

const ProcessSection: React.FC = () => {
  return (
    <section id="process" className="py-20 sm:py-28 bg-ocean-blue-950/30 scroll-mt-20">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-extrabold text-white">Our Process</h2>
          <p className="mt-4 text-lg text-gray-400 max-w-2xl mx-auto">
            A simple, transparent process to take you from idea to industry leader.
          </p>
        </div>
        <div className="flex flex-col lg:flex-row justify-between items-stretch gap-12 lg:gap-8">
          {PROCESS_STEPS.map((step, index) => (
            <ProcessStepCard key={index} step={step} isFirst={index === 0} isLast={index === PROCESS_STEPS.length - 1} />
          ))}
        </div>
      </div>
    </section>
  );
};

export default ProcessSection;