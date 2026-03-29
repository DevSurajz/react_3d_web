import React from 'react';

export function MainHero() {
  return (
    <div className="relative w-full h-screen overflow-hidden bg-brand-black">
      {/* Auto-looping Background Video (100% Opacity, No dark overlay) */}
      <video
        autoPlay
        loop
        muted
        playsInline
        className="absolute inset-0 w-full h-full object-cover z-0"
      >
        <source src="https://d8j0ntlcm91z4.cloudfront.net/user_38xzZboKViGWJOttwIXH07lWA1P/hf_20260227_042027_c4b2f2ea-1c7c-4d6e-9e3d-81a78063703f.mp4" type="video/mp4" />
      </video>

      {/* Hero Content positioned in the upper-third */}
      <div className="absolute top-[30%] left-8 max-sm:top-[25%] max-sm:left-4 z-20 max-w-3xl">
        <h1 
          className="text-white font-bold uppercase mb-6 leading-[1.1]"
          style={{ letterSpacing: '-0.04em' }}
        >
          <span className="block text-[42px] md:text-[64px]">Build Digital</span>
          <span className="block text-[42px] md:text-[64px]">Excellence</span>
        </h1>
        
        <p className="text-white/80 text-lg max-w-xl mb-8 max-sm:text-base">
          Premium custom software, high-performance mobile applications, and intuitive UX/UI design tailored to scale your enterprise globally.
        </p>

        <button className="clip-button bg-brand-red text-white px-8 py-4 text-sm font-bold uppercase tracking-wider hover:bg-white hover:text-brand-red transition-all">
          Get Started
        </button>
      </div>
    </div>
  );
}
