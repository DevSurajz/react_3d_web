import React from 'react';

export function TargoLogo() {
  return (
    <div className="flex items-center gap-3">
      {/* Abstract Symbol */}
      <svg width="32" height="32" viewBox="0 0 32 32" fill="none" xmlns="http://www.w3.org/2000/svg">
        <path d="M0 16L16 0L32 16L16 32L0 16Z" fill="#EE3F2C" />
        <path d="M8 16L16 8L24 16L16 24L8 16Z" fill="#000000" />
      </svg>
      {/* Logo Wordmark */}
      <span className="text-white text-2xl font-bold tracking-tight">targo</span>
    </div>
  );
}
