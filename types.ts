// Fix: Import React types to make React.ReactElement available.
import type React from 'react';

export interface Service {
  // Fix: Replaced JSX.Element with React.ReactElement to resolve namespace error in .ts file.
  icon: React.ReactElement;
  title: string;
  description: string;
}

export interface ProcessStep {
  // Fix: Replaced JSX.Element with React.ReactElement to resolve namespace error in .ts file.
  icon: React.ReactElement;
  title: string;
  description: string;
}

export interface Testimonial {
  quote: string;
  name: string;
  title: string;
  company: string;
  profilePic: React.ReactElement;
  companyLogo: React.ReactElement;
}

export interface ChatMessage {
  sender: 'user' | 'bot';
  text: string;
}

export interface FAQ {
  question: string;
  answer: string;
}
