import React from 'react';
import { Code, Smartphone, PenTool } from 'lucide-react';

const services = [
  {
    title: 'Web Development',
    description: 'We build highly scalable, fast, and secure web applications tailored to your enterprise requirements.',
    icon: <Code className="w-8 h-8 text-brand-red" />
  },
  {
    title: 'Mobile Applications',
    description: 'Native and cross-platform mobile apps designed for unparalleled user experiences and performance.',
    icon: <Smartphone className="w-8 h-8 text-brand-red" />
  },
  {
    title: 'UI/UX Design',
    description: 'Intuitive, research-driven design systems that engage users and elevate your brand aesthetic.',
    icon: <PenTool className="w-8 h-8 text-brand-red" />
  }
];

export function Services() {
  return (
    <section id="services" className="bg-transparent w-full relative overflow-hidden pt-24 pb-24 border-t border-white/5">
      <div className="max-w-7xl mx-auto px-8 max-sm:px-4 relative z-10">
        <div className="mb-16">
          <h2 
            className="text-white font-bold uppercase text-[36px] md:text-[48px] leading-tight mb-4"
            style={{ letterSpacing: '-0.04em' }}
          >
            Our Premium Services
          </h2>
          <div className="h-1 w-20 bg-brand-red mb-6" />
          <p className="text-white/70 max-w-2xl text-lg relative z-20">
            We partner with visionary brands to deliver digital execution at the highest level. Discover how our core capabilities can transform your business.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 relative z-20">
          {services.map((service, index) => (
            <div key={index} className="glass-card rounded-2xl p-8 hover:-translate-y-2 transition-transform duration-300">
              <div className="bg-white/5 border border-white/10 w-16 h-16 rounded-2xl flex items-center justify-center mb-6">
                {service.icon}
              </div>
              <h3 className="text-white font-bold text-xl mb-4">{service.title}</h3>
              <p className="text-white/60 leading-relaxed font-light">
                {service.description}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
