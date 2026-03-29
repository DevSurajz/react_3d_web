import React from 'react';
import { TargoLogo } from './TargoLogo';

export function Header() {
  return (
    <header className="absolute top-0 left-0 w-full z-50 flex items-center justify-between px-8 py-6 max-sm:px-4 max-sm:py-4">
      {/* Left: Logo */}
      <TargoLogo />

      {/* Middle: Navigation Links (hidden on very small screens for cleanliness, or kept based on design) */}
      <nav className="hidden md:flex items-center gap-8">
        <a href="#home" className="text-white hover:text-brand-red transition-colors text-sm font-medium">Home</a>
        <a href="#about" className="text-white hover:text-brand-red transition-colors text-sm font-medium">About</a>
        <a href="#contact" className="text-white hover:text-brand-red transition-colors text-sm font-medium">Contact Us</a>
      </nav>

      {/* Right: CTA Button */}
      <button className="clip-button bg-brand-red text-white px-6 py-2.5 text-sm font-bold uppercase tracking-wider hover:bg-white hover:text-brand-red transition-colors">
        Contact Us
      </button>
    </header>
  );
}
