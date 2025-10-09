
import React from 'react';
import type { Service, ProcessStep, Testimonial } from './types';

export const SERVICES: Service[] = [
  {
    icon: <CogIcon />,
    title: 'Workflow Automation',
    description: 'We streamline your business processes with custom automation, saving you time and reducing errors.'
  },
  {
    icon: <CodeIcon />,
    title: 'AI App Development',
    description: 'Leverage the power of AI with bespoke applications tailored to your specific business needs.'
  },
  {
    icon: <ChatIcon />,
    title: 'Chatbot Development',
    description: 'Engage your customers 24/7 with intelligent, responsive chatbots that provide instant support.'
  },
  {
    icon: <BriefcaseIcon />,
    title: 'Business Consulting',
    description: 'Our experts analyze your operations and provide strategic guidance to optimize for growth and efficiency.'
  }
];

export const PROCESS_STEPS: ProcessStep[] = [
  {
    icon: <SubscribeIcon />,
    title: '1. Subscribe',
    description: 'Choose a plan that fits your needs. Our flexible subscriptions make it easy to get started.'
  },
  {
    icon: <RequestIcon />,
    title: '2. Request',
    description: 'Submit unlimited requests for automation, app development, or consulting tasks.'
  },
  {
    icon: <BuildIcon />,
    title: '3. Build',
    description: 'Our expert team gets to work, building your solutions with speed and precision.'
  },
  {
    icon: <TestIcon />,
    title: '4. Test & Optimize',
    description: 'We rigorously test and refine the solutions, ensuring they meet your standards and deliver results.'
  },
  {
    icon: <LeaderIcon />,
    title: '5. Become an Industry Leader',
    description: 'With optimized operations, you can focus on innovation and outpace the competition.'
  }
];

export const TESTIMONIALS: Testimonial[] = [
  {
    quote: "Ocean transformed our operations. The workflow automation they implemented saved us 20 hours a week.",
    name: 'Jane Doe',
    title: 'CEO',
    company: 'Innovate Inc.'
  },
  {
    quote: "The AI-powered app Ocean built for us has revolutionized our data analysis capabilities. Truly a game-changer.",
    name: 'John Smith',
    title: 'CTO',
    company: 'DataDriven Co.'
  },
  {
    quote: "Our customer satisfaction has soared since we launched the chatbot developed by Ocean. It's like having a 24/7 support team.",
    name: 'Emily White',
    title: 'Head of Customer Support',
    company: 'SupportFirst'
  },
  {
    quote: "The consulting from Ocean was invaluable. They identified bottlenecks we didn't even know we had.",
    name: 'Michael Brown',
    title: 'COO',
    company: 'ScaleUp Solutions'
  }
];

export const INTEGRATION_EXAMPLES: string[] = [
  'New contact form submission in Framer triggers new data entry in Airtable.',
  'Customer support requests are analyzed by OpenAI to categorize and prioritize them.',
  'Airtable record updates trigger personalized follow-up emails via an email API.',
  'AI-generated content from OpenAI is automatically published to your Framer-based blog.'
];

// Helper Icon Components
function CogIcon() {
  return (
    <svg xmlns="http://www.w3.org/2000/svg" className="h-12 w-12 text-ocean-blue-400" fill="none" viewBox="0 0 24 24" stroke="currentColor">
      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M10.325 4.317c.426-1.756 2.924-1.756 3.35 0a1.724 1.724 0 002.573 1.066c1.543-.94 3.31.826 2.37 2.37a1.724 1.724 0 001.065 2.572c1.756.426 1.756 2.924 0 3.35a1.724 1.724 0 00-1.066 2.573c.94 1.543-.826 3.31-2.37 2.37a1.724 1.724 0 00-2.572 1.065c-.426 1.756-2.924 1.756-3.35 0a1.724 1.724 0 00-2.573-1.066c-1.543.94-3.31-.826-2.37-2.37a1.724 1.724 0 00-1.065-2.572c-1.756-.426-1.756-2.924 0-3.35a1.724 1.724 0 001.066-2.573c-.94-1.543.826-3.31 2.37-2.37.996.608 2.296.07 2.572-1.065z" />
      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 12a3 3 0 11-6 0 3 3 0 016 0z" />
    </svg>
  );
}

function CodeIcon() {
  return (
    <svg xmlns="http://www.w3.org/2000/svg" className="h-12 w-12 text-ocean-blue-400" fill="none" viewBox="0 0 24 24" stroke="currentColor">
      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M10 20l4-16m4 4l4 4-4 4M6 16l-4-4 4-4" />
    </svg>
  );
}

function ChatIcon() {
  return (
    <svg xmlns="http://www.w3.org/2000/svg" className="h-12 w-12 text-ocean-blue-400" fill="none" viewBox="0 0 24 24" stroke="currentColor">
      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8 12h.01M12 12h.01M16 12h.01M21 12c0 4.418-4.03 8-9 8a9.863 9.863 0 01-4.255-.949L3 20l1.395-3.72C3.512 15.042 3 13.574 3 12c0-4.418 4.03-8 9-8s9 3.582 9 8z" />
    </svg>
  );
}

function BriefcaseIcon() {
    return (
        <svg xmlns="http://www.w3.org/2000/svg" className="h-12 w-12 text-ocean-blue-400" fill="none" viewBox="0 0 24 24" stroke="currentColor">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 13.255A23.931 23.931 0 0112 15c-3.183 0-6.22-.62-9-1.745M16 6V4a2 2 0 00-2-2h-4a2 2 0 00-2 2v2m4 6h.01M5 20h14a2 2 0 002-2V8a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
        </svg>
    );
}

function SubscribeIcon() {
    return (
        <svg xmlns="http://www.w3.org/2000/svg" className="h-10 w-10" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="2">
            <path strokeLinecap="round" strokeLinejoin="round" d="M8 7V3m8 4V3m-9 8h10M5 21h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z" />
        </svg>
    );
}
function RequestIcon() {
    return (
        <svg xmlns="http://www.w3.org/2000/svg" className="h-10 w-10" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="2">
            <path strokeLinecap="round" strokeLinejoin="round" d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" />
        </svg>
    );
}

function BuildIcon() {
    return (
        <svg xmlns="http://www.w3.org/2000/svg" className="h-10 w-10" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="2">
            <path strokeLinecap="round" strokeLinejoin="round" d="M19.428 15.428a2 2 0 00-1.022-.547l-2.387-.477a6 6 0 00-3.86.517l-.318.158a6 6 0 01-3.86.517L6.05 15.21a2 2 0 00-1.806.547M8 4h8l-1 1v5.172a2 2 0 00.586 1.414l5 5c1.26 1.26.367 3.414-1.415 3.414H4.828c-1.782 0-2.674-2.154-1.414-3.414l5-5A2 2 0 009 10.172V5L8 4z" />
        </svg>
    );
}

function TestIcon() {
    return (
        <svg xmlns="http://www.w3.org/2000/svg" className="h-10 w-10" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="2">
            <path strokeLinecap="round" strokeLinejoin="round" d="M9 5H7a2 2 0 00-2 2v12a2 2 0 002 2h10a2 2 0 002-2V7a2 2 0 00-2-2h-2M9 5a2 2 0 002 2h2a2 2 0 002-2M9 5a2 2 0 012-2h2a2 2 0 012 2m-6 9l2 2 4-4" />
        </svg>
    );
}

function LeaderIcon() {
    return (
        <svg xmlns="http://www.w3.org/2000/svg" className="h-10 w-10" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="2">
            <path strokeLinecap="round" strokeLinejoin="round" d="M13 7h8m0 0v8m0-8l-8 8-4-4-6 6" />
        </svg>
    );
}

