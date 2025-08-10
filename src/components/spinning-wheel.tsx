
"use client";

import { cn } from "@/lib/utils";

const segments = [
  { color: "bg-blue-600", label: "4" },
  { color: "bg-orange-500", label: "1" },
  { color: "bg-red-600", label: "5" },
  { color: "bg-yellow-400", label: "8" },
  { color: "bg-pink-500", label: "6" },
  { color: "bg-indigo-500", label: "4" },
  { color: "bg-green-500", label: "7" },
  { color: "bg-blue-800", label: "8" },
];

type SpinningWheelProps = {
    rotation: number;
}

export function SpinningWheel({ rotation }: SpinningWheelProps) {
  return (
    <div className="relative w-80 h-80 rounded-full border-[16px] border-gray-700 shadow-2xl">
      <div
        className="relative w-full h-full rounded-full overflow-hidden transition-transform duration-[4000ms] ease-out"
        style={{ transform: `rotate(${rotation}deg)` }}
      >
        {segments.map((segment, index) => (
          <div
            key={index}
            className={cn(
              "absolute w-1/2 h-1/2 origin-bottom-right flex items-center justify-center",
              segment.color
            )}
            style={{ transform: `rotate(${index * 45}deg) skewY(-45deg)` }}
          >
             <div
              className="transform -rotate-45 skew-y-[45deg] text-white font-bold text-2xl flex flex-col items-center"
            >
                <span>{segment.label}</span>
                <span className="text-sm font-light -mt-1">. !</span>
            </div>
          </div>
        ))}
      </div>
       <div className="absolute inset-0 flex items-center justify-center">
            <div className="w-16 h-16 bg-gray-800 rounded-full border-4 border-yellow-400" />
      </div>
      {Array.from({length: 8}).map((_, i) => (
         <div
            key={i}
            className="absolute w-full h-full"
            style={{transform: `rotate(${i * 45 + 22.5}deg)`}}
         >
            <div className="absolute top-1 left-1/2 -translate-x-1/2 w-3 h-3 bg-yellow-400 rounded-full" />
         </div>
      ))}
    </div>
  );
}
