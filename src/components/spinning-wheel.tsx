
"use client";

import { cn } from "@/lib/utils";

type SpinningWheelProps = {
    rotation: number;
}

export function SpinningWheel({ rotation }: SpinningWheelProps) {
  return (
    <div className="relative w-96 h-96">
      <svg viewBox="0 0 200 200" className="w-full h-full">
        {/* Stand */}
        <path d="M90 180 L110 180 L130 200 L70 200 Z" fill="black" />
        
        {/* Outer Structure */}
        <circle cx="100" cy="100" r="80" fill="none" stroke="black" strokeWidth="8" />
        <path d="M42 80 A 80 80 0 0 1 29 100 L 20 100 L 35 70 Z" fill="black" />
        
        {/* Spinning part */}
        <g 
            className="transition-transform duration-[4000ms] ease-out"
            style={{ transform: `rotate(${rotation}deg)`, transformOrigin: '100px 100px' }}
        >
            <circle cx="100" cy="100" r="76" fill="#a0d2eb" stroke="black" strokeWidth="1" />
            {/* Spokes */}
            {[0, 45, 90, 135].map(angle => (
                <line 
                    key={angle}
                    x1="100" 
                    y1="100" 
                    x2="100" 
                    y2="24" 
                    stroke="black" 
                    strokeWidth="4" 
                    transform={`rotate(${angle} 100 100)`}
                />
            ))}
            <circle cx="100" cy="100" r="6" fill="white" stroke="black" strokeWidth="2" />
        </g>
      </svg>
    </div>
  );
}
