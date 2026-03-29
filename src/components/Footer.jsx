import React from 'react';
import { TargoLogo } from './TargoLogo';

export function Footer() {
  return (
    <footer className="bg-brand-black/90 backdrop-blur-md w-full pt-16 pb-8 px-8 max-sm:px-4 border-t border-white/10 relative z-10">
      <div className="max-w-7xl mx-auto flex flex-col md:flex-row justify-between items-center gap-8 mb-12">
        <TargoLogo />
        <nav className="flex flex-wrap items-center justify-center gap-6">
          <a href="#home" className="text-white/60 hover:text-brand-red transition-colors text-sm font-medium uppercase tracking-wide">Home</a>
          <a href="#services" className="text-white/60 hover:text-brand-red transition-colors text-sm font-medium uppercase tracking-wide">Services</a>
          <a href="#about" className="text-white/60 hover:text-brand-red transition-colors text-sm font-medium uppercase tracking-wide">About</a>
          <a href="#team" className="text-white/60 hover:text-brand-red transition-colors text-sm font-medium uppercase tracking-wide">Team</a>
          <a href="#contact" className="text-white/60 hover:text-brand-red transition-colors text-sm font-medium uppercase tracking-wide">Contact</a>
        </nav>
      </div>
      
      <div className="max-w-7xl mx-auto border-t border-white/5 pt-8 flex flex-col md:flex-row justify-between items-center gap-4 text-white/40 text-xs">
        <p>© {new Date().getFullYear()} Targo Software Agency. All rights reserved.</p>
        <div className="flex gap-4">
          <a href="#" className="hover:text-white transition-colors">Privacy Policy</a>
          <a href="#" className="hover:text-white transition-colors">Terms of Service</a>
        </div>
      </div>
    </footer>
  );
}
