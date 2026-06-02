import React from 'react';

export function Logo({ className = "w-12 h-12" }: { className?: string }) {
  return (
    <svg viewBox="0 0 100 100" fill="none" xmlns="http://www.w3.org/2000/svg" className={className}>
      <defs>
        <linearGradient id="goldGradient" x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stopColor="#FDE08B" />
          <stop offset="40%" stopColor="#D4AF37" />
          <stop offset="60%" stopColor="#D4AF37" />
          <stop offset="100%" stopColor="#A67C00" />
        </linearGradient>
      </defs>
      
      {/* Outer Hexagon Shield Outline */}
      <path d="M50 5 L90 27.5 V72.5 L50 95 L10 72.5 V27.5 Z" stroke="url(#goldGradient)" strokeWidth="4" />
      
      {/* Inner Hexagon Outline - Add a layered luxury feel */}
      <path d="M50 15 L80 32.5 V67.5 L50 85 L20 67.5 V32.5 Z" stroke="url(#goldGradient)" strokeWidth="1" strokeOpacity="0.5" />
      
      {/* Letter B */}
      <path d="M40 32 H54 C60 32 64 35 64 41 C64 46 61 48 57 49 C63 50 67 54 67 60 C67 67 62 72 54 72 H40 V32 Z M46 48 H52 C55 48 57 46 57 43 C57 40 55 38 52 38 H46 V48 Z M46 66 H54 C57 66 59 64 59 61 C59 58 57 56 54 56 H46 V66 Z" fill="url(#goldGradient)" />
      
      {/* Star/Sparkle accent for luxury */}
      <path d="M25 25 L27 20 L32 18 L27 16 L25 11 L23 16 L18 18 L23 20 Z" fill="url(#goldGradient)" />
    </svg>
  );
}
