import React from 'react';
import { Phone } from 'lucide-react';

export function ConsultationCard() {
  return (
    <div className="absolute bottom-8 left-8 max-sm:bottom-6 max-sm:left-4 z-20">
      <div className="glass-card rounded-2xl p-6 sm:p-8 max-w-sm flex flex-col">
        <h3 className="text-white font-bold text-lg mb-2">Book a Free Consultation</h3>
        <p className="text-white/70 text-sm mb-5 leading-relaxed">
          Get personalized digital and software solutions tailored precisely to your business needs today.
        </p>
        <button className="clip-button bg-white text-brand-black px-5 py-2.5 text-sm font-bold uppercase tracking-wide hover:bg-brand-red hover:text-white transition-colors flex items-center justify-center gap-2 self-start">
          <Phone className="w-4 h-4" /> Book a Call
        </button>
      </div>
    </div>
  );
}
