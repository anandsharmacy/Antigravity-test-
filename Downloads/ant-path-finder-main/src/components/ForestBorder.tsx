import React from 'react';

export function ForestBorder() {
  return (
    <div className="fixed inset-0 pointer-events-none z-0 overflow-hidden">
      {/* Top Left Corner - Mushrooms and leaves */}
      <svg 
        className="absolute top-0 left-0 w-48 h-48 md:w-64 md:h-64"
        viewBox="0 0 200 200"
        fill="none"
      >
        {/* Large mushroom */}
        <ellipse cx="45" cy="85" rx="28" ry="14" fill="hsl(10, 55%, 45%)" />
        <ellipse cx="45" cy="85" rx="28" ry="10" fill="hsl(10, 60%, 55%)" />
        <rect x="40" y="85" width="10" height="25" fill="hsl(35, 30%, 75%)" rx="2" />
        <circle cx="35" cy="80" r="3" fill="hsl(45, 80%, 90%)" opacity="0.7" />
        <circle cx="52" cy="78" r="2" fill="hsl(45, 80%, 90%)" opacity="0.7" />
        <circle cx="42" cy="75" r="2.5" fill="hsl(45, 80%, 90%)" opacity="0.7" />
        
        {/* Small mushroom */}
        <ellipse cx="85" cy="65" rx="15" ry="8" fill="hsl(35, 65%, 50%)" />
        <ellipse cx="85" cy="65" rx="15" ry="6" fill="hsl(35, 70%, 60%)" />
        <rect x="82" y="65" width="6" height="15" fill="hsl(35, 25%, 80%)" rx="1" />
        
        {/* Leaves */}
        <path d="M10 40 Q30 20 50 35 Q35 50 10 40" fill="hsl(120, 40%, 30%)" opacity="0.9" />
        <path d="M5 60 Q25 45 40 55 Q25 70 5 60" fill="hsl(100, 35%, 35%)" opacity="0.8" />
        <path d="M70 25 Q85 5 100 20 Q90 40 70 25" fill="hsl(110, 45%, 28%)" opacity="0.85" />
        
        {/* Roots/vines */}
        <path d="M0 120 Q40 100 60 130 Q80 110 100 140" stroke="hsl(25, 40%, 30%)" strokeWidth="4" fill="none" opacity="0.7" />
        <path d="M0 140 Q30 125 50 150" stroke="hsl(25, 35%, 25%)" strokeWidth="3" fill="none" opacity="0.6" />
        
        {/* Dirt/ground texture */}
        <ellipse cx="30" cy="150" rx="40" ry="15" fill="hsl(25, 45%, 18%)" opacity="0.5" />
      </svg>

      {/* Top Right Corner - Leaves and branches */}
      <svg 
        className="absolute top-0 right-0 w-48 h-48 md:w-64 md:h-64"
        viewBox="0 0 200 200"
        fill="none"
      >
        {/* Hanging leaves */}
        <path d="M190 30 Q170 50 150 35 Q165 20 190 30" fill="hsl(110, 45%, 32%)" opacity="0.9" />
        <path d="M180 55 Q160 70 145 55 Q158 40 180 55" fill="hsl(120, 40%, 28%)" opacity="0.85" />
        <path d="M200 60 Q175 80 160 65 Q175 50 200 60" fill="hsl(100, 38%, 35%)" opacity="0.8" />
        
        {/* Branch */}
        <path d="M200 20 Q160 40 140 80" stroke="hsl(25, 45%, 25%)" strokeWidth="6" fill="none" />
        <path d="M170 50 Q155 45 145 60" stroke="hsl(25, 40%, 28%)" strokeWidth="3" fill="none" />
        
        {/* Small mushroom */}
        <ellipse cx="165" cy="95" rx="12" ry="6" fill="hsl(280, 30%, 45%)" />
        <rect x="162" y="95" width="6" height="12" fill="hsl(35, 25%, 78%)" rx="1" />
        
        {/* Acorns */}
        <ellipse cx="130" cy="45" rx="6" ry="8" fill="hsl(30, 50%, 35%)" />
        <path d="M124 40 Q130 35 136 40" fill="hsl(30, 40%, 28%)" />
      </svg>

      {/* Bottom Left Corner - Roots and mushrooms */}
      <svg 
        className="absolute bottom-0 left-0 w-56 h-56 md:w-72 md:h-72"
        viewBox="0 0 220 220"
        fill="none"
      >
        {/* Ground/dirt mound */}
        <path d="M0 180 Q60 140 120 170 Q180 150 220 180 L220 220 L0 220 Z" fill="hsl(25, 45%, 15%)" opacity="0.8" />
        <path d="M0 190 Q50 160 100 185 Q150 165 200 195 L200 220 L0 220 Z" fill="hsl(25, 40%, 12%)" opacity="0.6" />
        
        {/* Roots emerging */}
        <path d="M0 160 Q40 150 70 180 Q100 160 130 190" stroke="hsl(25, 50%, 25%)" strokeWidth="8" fill="none" opacity="0.9" />
        <path d="M30 175 Q50 165 70 185" stroke="hsl(25, 45%, 22%)" strokeWidth="4" fill="none" opacity="0.7" />
        <path d="M80 170 Q100 155 115 175" stroke="hsl(25, 45%, 28%)" strokeWidth="5" fill="none" opacity="0.8" />
        
        {/* Mushroom cluster */}
        <ellipse cx="55" cy="145" rx="20" ry="10" fill="hsl(15, 50%, 40%)" />
        <ellipse cx="55" cy="145" rx="20" ry="7" fill="hsl(15, 55%, 50%)" />
        <rect x="51" y="145" width="8" height="18" fill="hsl(35, 28%, 75%)" rx="2" />
        <circle cx="48" cy="142" r="2.5" fill="hsl(45, 85%, 92%)" opacity="0.7" />
        <circle cx="60" cy="140" r="2" fill="hsl(45, 85%, 92%)" opacity="0.7" />
        
        <ellipse cx="85" cy="155" rx="14" ry="7" fill="hsl(30, 55%, 45%)" />
        <rect x="82" y="155" width="6" height="14" fill="hsl(35, 25%, 78%)" rx="1" />
        
        {/* Small plants */}
        <path d="M120 175 L125 155 L130 175" stroke="hsl(120, 35%, 30%)" strokeWidth="2" fill="none" />
        <path d="M122 165 Q125 160 128 165" fill="hsl(110, 40%, 35%)" />
        
        {/* Pebbles */}
        <ellipse cx="150" cy="195" rx="8" ry="5" fill="hsl(25, 20%, 35%)" opacity="0.6" />
        <ellipse cx="175" cy="200" rx="6" ry="4" fill="hsl(25, 15%, 40%)" opacity="0.5" />
        <circle cx="140" cy="205" r="4" fill="hsl(25, 18%, 38%)" opacity="0.5" />
      </svg>

      {/* Bottom Right Corner - Ants and leaves */}
      <svg 
        className="absolute bottom-0 right-0 w-56 h-56 md:w-72 md:h-72"
        viewBox="0 0 220 220"
        fill="none"
      >
        {/* Ground */}
        <path d="M0 190 Q80 160 150 180 Q190 165 220 185 L220 220 L0 220 Z" fill="hsl(25, 45%, 14%)" opacity="0.75" />
        
        {/* Fallen leaves */}
        <ellipse cx="180" cy="175" rx="25" ry="12" fill="hsl(30, 60%, 40%)" transform="rotate(-15 180 175)" opacity="0.8" />
        <ellipse cx="140" cy="185" rx="20" ry="10" fill="hsl(25, 55%, 35%)" transform="rotate(10 140 185)" opacity="0.7" />
        <ellipse cx="100" cy="190" rx="18" ry="8" fill="hsl(35, 50%, 38%)" transform="rotate(-5 100 190)" opacity="0.6" />
        
        {/* Small decorative ants */}
        <g transform="translate(160, 165) rotate(-30)">
          <ellipse cx="0" cy="0" rx="4" ry="3" fill="hsl(25, 60%, 20%)" />
          <ellipse cx="6" cy="0" rx="3" ry="2.5" fill="hsl(25, 60%, 20%)" />
          <ellipse cx="11" cy="0" rx="4" ry="3" fill="hsl(25, 60%, 20%)" />
          <line x1="-3" y1="-2" x2="-6" y2="-5" stroke="hsl(25, 60%, 20%)" strokeWidth="0.8" />
          <line x1="-3" y1="2" x2="-6" y2="5" stroke="hsl(25, 60%, 20%)" strokeWidth="0.8" />
        </g>
        
        <g transform="translate(120, 178) rotate(15)">
          <ellipse cx="0" cy="0" rx="3" ry="2" fill="hsl(25, 55%, 22%)" />
          <ellipse cx="4" cy="0" rx="2" ry="1.8" fill="hsl(25, 55%, 22%)" />
          <ellipse cx="8" cy="0" rx="3" ry="2" fill="hsl(25, 55%, 22%)" />
        </g>
        
        {/* Twigs */}
        <path d="M200 200 Q180 180 160 190" stroke="hsl(25, 40%, 30%)" strokeWidth="3" fill="none" opacity="0.7" />
        <path d="M185 188 Q175 180 170 185" stroke="hsl(25, 35%, 28%)" strokeWidth="2" fill="none" opacity="0.6" />
        
        {/* Small mushroom */}
        <ellipse cx="70" cy="195" rx="10" ry="5" fill="hsl(45, 50%, 50%)" />
        <rect x="67" y="195" width="6" height="10" fill="hsl(35, 25%, 80%)" rx="1" />
      </svg>

      {/* Left Edge - Vertical roots and moss */}
      <svg 
        className="absolute left-0 top-1/2 -translate-y-1/2 w-20 h-96 md:w-28"
        viewBox="0 0 80 400"
        fill="none"
      >
        <path d="M0 50 Q30 80 20 150 Q35 200 15 280 Q30 340 0 380" stroke="hsl(25, 45%, 25%)" strokeWidth="12" fill="none" opacity="0.6" />
        <path d="M0 100 Q25 130 15 180" stroke="hsl(25, 40%, 28%)" strokeWidth="6" fill="none" opacity="0.5" />
        <path d="M20 200 Q40 220 35 260" stroke="hsl(25, 42%, 26%)" strokeWidth="5" fill="none" opacity="0.5" />
        
        {/* Moss patches */}
        <ellipse cx="15" cy="120" rx="15" ry="8" fill="hsl(120, 30%, 28%)" opacity="0.5" />
        <ellipse cx="25" cy="240" rx="18" ry="10" fill="hsl(110, 25%, 30%)" opacity="0.4" />
        <ellipse cx="10" cy="320" rx="12" ry="6" fill="hsl(115, 28%, 26%)" opacity="0.5" />
      </svg>

      {/* Right Edge - Hanging vines */}
      <svg 
        className="absolute right-0 top-1/2 -translate-y-1/2 w-16 h-80 md:w-24"
        viewBox="0 0 60 350"
        fill="none"
      >
        <path d="M60 30 Q40 80 50 150 Q35 220 55 300" stroke="hsl(120, 35%, 30%)" strokeWidth="4" fill="none" opacity="0.6" />
        <path d="M60 80 Q45 120 55 180 Q40 240 60 290" stroke="hsl(115, 30%, 28%)" strokeWidth="3" fill="none" opacity="0.5" />
        
        {/* Leaves on vines */}
        <ellipse cx="48" cy="100" rx="10" ry="5" fill="hsl(110, 40%, 32%)" transform="rotate(-20 48 100)" opacity="0.7" />
        <ellipse cx="52" cy="180" rx="8" ry="4" fill="hsl(120, 35%, 30%)" transform="rotate(15 52 180)" opacity="0.6" />
        <ellipse cx="45" cy="250" rx="9" ry="5" fill="hsl(105, 38%, 28%)" transform="rotate(-10 45 250)" opacity="0.65" />
      </svg>
    </div>
  );
}
