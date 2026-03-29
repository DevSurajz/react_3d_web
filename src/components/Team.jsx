import React from 'react';
import { Laptop } from 'lucide-react';

const teamStructures = [
  {
    role: 'Executive Leadership',
    description: 'Our leadership drives the strategic vision of Targo, ensuring that every digital solution aligns with scalable enterprise goals. We architect the future of software.',
  },
  {
    role: 'System Architecture',
    description: 'Expert engineers focused on building robust, high-performance infrastructures. We construct the reliable backbones that power seamless, global digital experiences.',
  },
  {
    role: 'Creative Direction',
    description: 'Award-winning designers who merge intuitive UX with breathtaking UI. We ensure every touchpoint feels distinctly premium and effortlessly engaging.',
  },
  {
    role: 'Engineering Core',
    description: 'The execution engine. Elite developers transforming bold blueprints into flawless code, ensuring every product launches perfectly on time.',
  }
];

export function Team() {
  return (
    <section id="team" className="bg-transparent w-full py-24 px-8 max-sm:px-4 max-sm:py-16 relative z-10 border-t border-white/5 overflow-hidden">
      <div className="max-w-7xl mx-auto">
        <div className="text-center mb-20">
          <h2 
            className="text-white font-bold uppercase text-[36px] md:text-[48px] leading-tight mb-4"
            style={{ letterSpacing: '-0.04em' }}
          >
            The Minds Behind The Engine
          </h2>
          <div className="h-1 w-20 bg-brand-red mx-auto mb-6" />
          <p className="text-white/70 max-w-2xl mx-auto text-lg">
            World-class talent operating in specialized pods to deliver uncompromising digital quality.
          </p>
        </div>

        <div className="flex flex-col gap-24 lg:gap-32 relative">
          {/* Subtle background glow connecting the blocks */}
          <div className="absolute left-1/2 top-0 bottom-0 w-[1px] bg-gradient-to-b from-brand-red/0 via-brand-red/20 to-brand-red/0 hidden lg:block -translate-x-1/2" />

          {teamStructures.map((team, index) => {
            const isEven = index % 2 === 0;

            return (
              <div 
                key={index} 
                className={`flex flex-col ${isEven ? 'lg:flex-row' : 'lg:flex-row-reverse'} items-center gap-12 lg:gap-24 relative`}
              >
                {/* Visual Card Side */}
                <div className="flex-1 w-full flex justify-center perspective-[1000px]">
                  <div className="w-full max-w-md aspect-square glass-card rounded-3xl flex items-center justify-center relative group hover:scale-105 transition-transform duration-700 ease-out border border-white/10 overflow-hidden shadow-2xl shadow-brand-red/5">
                    
                    {/* Abstract motion graphic background elements */}
                    <div className="absolute inset-0 bg-gradient-to-br from-brand-red/10 to-transparent group-hover:opacity-100 transition-opacity duration-1000 opacity-50" />
                    <div className="absolute -inset-1/2 bg-gradient-to-tr from-brand-red/20 to-transparent blur-3xl rounded-full animate-spin-slow opacity-30" />
                    
                    {/* The Laptop Icon acting as the avatar */}
                    <div className="relative z-10 bg-[#0a0a0a] p-8 rounded-2xl border border-white/5 shadow-2xl group-hover:-translate-y-4 transition-transform duration-500 ease-out">
                      <Laptop className="w-20 h-20 text-brand-red" strokeWidth={1.5} />
                    </div>
                  </div>
                </div>

                {/* Details Side */}
                <div className="flex-1 w-full flex flex-col justify-center text-center lg:text-left">
                  <div className={`hidden lg:flex w-16 h-[1px] bg-brand-red mb-8 ${isEven ? 'ml-0' : 'ml-auto'}`} />
                  <h3 className="text-white font-bold text-3xl md:text-4xl mb-6 leading-tight">
                    {team.role}
                  </h3>
                  <p className="text-white/70 text-lg leading-relaxed max-w-lg mx-auto lg:mx-0">
                    {team.description}
                  </p>
                  
                  {/* Small decorative dot connecting to the timeline logic */}
                  <div className={`absolute top-1/2 -translate-y-1/2 hidden lg:block w-4 h-4 rounded-full bg-brand-red shadow-[0_0_15px_rgba(238,63,44,0.5)] ${isEven ? 'left-1/2 -translate-x-1/2' : 'right-1/2 translate-x-1/2'}`} />
                </div>
              </div>
            );
          })}
        </div>
      </div>
      
      {/* Required CSS for custom animations */}
      <style dangerouslySetInnerHTML={{__html: `
        @keyframes spin-slow {
          from { transform: rotate(0deg); }
          to { transform: rotate(360deg); }
        }
        .animate-spin-slow {
          animation: spin-slow 20s linear infinite;
        }
      `}} />
    </section>
  );
}
