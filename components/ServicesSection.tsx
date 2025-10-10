
import React from 'react';
import { SERVICES } from '../constants';
import type { Service } from '../types';

const ServiceCard: React.FC<{ service: Service }> = ({ service }) => (
  <div className="bg-ocean-blue-950/50 p-6 sm:p-8 rounded-xl border border-ocean-blue-900 shadow-lg hover:shadow-ocean-blue-500/20 hover:-translate-y-1 transition-all duration-200">
    <div className="mb-4">
      {service.icon}
    </div>
    <h3 className="text-2xl font-bold text-white mb-2">{service.title}</h3>
    <p className="text-gray-400">{service.description}</p>
  </div>
);

const ServicesSection: React.FC = () => {
  return (
    <section id="services" className="py-20 sm:py-28 scroll-mt-20">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-extrabold text-white">Our Services</h2>
          <p className="mt-4 text-lg text-gray-400 max-w-2xl mx-auto">
            We provide a suite of services to automate, innovate, and elevate your business.
          </p>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {SERVICES.map((service, index) => (
            <ServiceCard key={index} service={service} />
          ))}
        </div>
      </div>
    </section>
  );
};

export default ServicesSection;