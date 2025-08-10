
"use client";

import { cn } from "@/lib/utils";

const segments = [
  { color: "bg-red-500" },
  { color: "bg-blue-500" },
  { color: "bg-yellow-400" },
  { color: "bg-green-500" },
  { color: "bg-yellow-400" },
  { color: "bg-blue-500" },
];

type SpinningWheelProps = {
    rotation: number;
}

export function SpinningWheel({ rotation }: SpinningWheelProps) {
  const segmentAngle = 360 / segments.length;
  return (
    <div className="relative w-80 h-80 rounded-full border-[16px] border-white bg-gray-200 shadow-2xl">
      <div
        className="relative w-full h-full rounded-full overflow-hidden transition-transform duration-[4000ms] ease-out"
        style={{ transform: `rotate(${rotation}deg)` }}
      >
        {segments.map((segment, index) => (
          <div
            key={index}
            className={cn(
              "absolute w-1/2 h-1/2 origin-bottom-right flex items-center justify-center border-l-4 border-blue-800",
              segment.color
            )}
            style={{ transform: `rotate(${index * segmentAngle}deg) skewY(${-(90-segmentAngle)}deg)` }}
          >
             <div
              className="transform -rotate-45 text-white font-bold text-2xl flex flex-col items-center"
               style={{ skewY: `${(90-segmentAngle)}deg`, rotate: `${segmentAngle/2}deg` }}
            >
            </div>
          </div>
        ))}
      </div>
       <div className="absolute inset-0 flex items-center justify-center">
            <div className="w-24 h-24 bg-teal-400 rounded-full border-8 border-white" />
      </div>
    </div>
  );
}
