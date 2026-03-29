import React from 'react';

export function About() {
  return (
    <section id="about" className="bg-transparent w-full py-24 px-8 max-sm:px-4 max-sm:py-16 relative z-10 border-t border-white/5">
      <div className="max-w-7xl mx-auto flex flex-col lg:flex-row gap-16 lg:items-center">
        {/* Left Side: Copy */}
        <div className="flex-1">
          <h2 
            className="text-white font-bold uppercase text-[36px] md:text-[48px] leading-tight mb-4"
            style={{ letterSpacing: '-0.04em' }}
          >
            Driving Digital Transformation
          </h2>
          <div className="h-1 w-20 bg-brand-red mb-6" />
          <p className="text-white/70 text-lg leading-relaxed mb-6">
            At Targo, we don’t just build software; we engineer ecosystems. Born from a desire to merge high-end aesthetics with unparalleled technical performance, we act as the digital extension of your enterprise.
          </p>
          <p className="text-white/70 text-lg leading-relaxed">
            Our teams are comprised of industry-leading architects, designers, and strategists working in unison to solve complex operational challenges. From scalable logistics platforms to award-winning consumer applications, we deliver excellence without compromise.
          </p>
        </div>

        {/* Right Side: Stats Grid */}
        <div className="flex-1 grid grid-cols-2 gap-4 md:gap-6">
          <div className="glass-card p-8 rounded-2xl flex flex-col justify-center items-center text-center">
            <span className="text-brand-red font-bold text-4xl mb-2">10+</span>
            <span className="text-white/60 font-medium tracking-wide uppercase text-sm">Years Experience</span>
          </div>
          <div className="glass-card p-8 rounded-2xl flex flex-col justify-center items-center text-center">
            <span className="text-brand-red font-bold text-4xl mb-2">250+</span>
            <span className="text-white/60 font-medium tracking-wide uppercase text-sm">Projects Delivered</span>
          </div>
          <div className="glass-card p-8 rounded-2xl flex flex-col justify-center items-center text-center">
            <span className="text-brand-red font-bold text-4xl mb-2">35+</span>
            <span className="text-white/60 font-medium tracking-wide uppercase text-sm">Global Partners</span>
          </div>
          <div className="glass-card p-8 rounded-2xl flex flex-col justify-center items-center text-center">
            <span className="text-brand-red font-bold text-4xl mb-2">100%</span>
            <span className="text-white/60 font-medium tracking-wide uppercase text-sm">On-Time Execution</span>
          </div>
        </div>
      </div>
    </section>
  );
}
