import React from 'react';
import { Mail, MapPin, Phone } from 'lucide-react';

export function Contact() {
  return (
    <section id="contact" className="bg-transparent w-full relative overflow-hidden py-24 px-8 max-sm:px-4 max-sm:py-16 border-t border-white/5">
      <div className="max-w-7xl mx-auto flex flex-col lg:flex-row gap-16 relative z-10">
        
        {/* Left: Contact Info */}
        <div className="flex-1">
          <h2 
            className="text-white font-bold uppercase text-[36px] md:text-[48px] leading-tight mb-4"
            style={{ letterSpacing: '-0.04em' }}
          >
            Let's Build Together
          </h2>
          <div className="h-1 w-20 bg-brand-red mb-8" />
          <p className="text-white/70 max-w-xl text-lg mb-12">
            Ready to scale your digital infrastructure? Reach out to our team of experts and let's discuss how Targo can architect your next big move.
          </p>

          <div className="flex flex-col gap-8">
            <div className="flex items-center gap-5">
              <div className="bg-white/5 border border-white/10 p-4 rounded-xl">
                <Mail className="w-6 h-6 text-brand-red" />
              </div>
              <div>
                <p className="text-white/50 text-sm uppercase tracking-wider mb-1">Email Us</p>
                <p className="text-white font-medium text-lg">hello@targo.agency</p>
              </div>
            </div>

            <div className="flex items-center gap-5">
              <div className="bg-white/5 border border-white/10 p-4 rounded-xl">
                <Phone className="w-6 h-6 text-brand-red" />
              </div>
              <div>
                <p className="text-white/50 text-sm uppercase tracking-wider mb-1">Call Us</p>
                <p className="text-white font-medium text-lg">+1 (800) 555-0199</p>
              </div>
            </div>

            <div className="flex items-center gap-5">
              <div className="bg-white/5 border border-white/10 p-4 rounded-xl">
                <MapPin className="w-6 h-6 text-brand-red" />
              </div>
              <div>
                <p className="text-white/50 text-sm uppercase tracking-wider mb-1">HQ Location</p>
                <p className="text-white font-medium text-lg">1450 Innovation Blvd, San Francisco, CA</p>
              </div>
            </div>
          </div>
        </div>

        {/* Right: Contact Form */}
        <div className="flex-1">
          <div className="glass-card rounded-2xl p-8 sm:p-10">
            <h3 className="text-white font-bold text-2xl mb-8">Send a Message</h3>
            <form className="flex flex-col gap-6" onSubmit={(e) => e.preventDefault()}>
              <div className="flex flex-col gap-2">
                <label className="text-white/70 text-sm font-medium">Full Name</label>
                <input 
                  type="text" 
                  placeholder="John Doe" 
                  className="bg-black/50 border border-white/10 rounded-lg px-4 py-3 text-white focus:outline-none focus:border-brand-red transition-colors placeholder:text-white/20"
                />
              </div>
              <div className="flex flex-col gap-2">
                <label className="text-white/70 text-sm font-medium">Email Address</label>
                <input 
                  type="email" 
                  placeholder="john@example.com" 
                  className="bg-black/50 border border-white/10 rounded-lg px-4 py-3 text-white focus:outline-none focus:border-brand-red transition-colors placeholder:text-white/20"
                />
              </div>
              <div className="flex flex-col gap-2">
                <label className="text-white/70 text-sm font-medium">Project Details</label>
                <textarea 
                  rows="4"
                  placeholder="Tell us about your technical requirements..." 
                  className="bg-black/50 border border-white/10 rounded-lg px-4 py-3 text-white focus:outline-none focus:border-brand-red transition-colors placeholder:text-white/20 resize-none"
                />
              </div>
              <button className="clip-button bg-brand-red text-white py-4 mt-4 font-bold uppercase tracking-wider hover:bg-white hover:text-brand-red transition-colors">
                Submit Inquiry
              </button>
            </form>
          </div>
        </div>

      </div>
    </section>
  );
}
