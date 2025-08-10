
"use client";

import { Button } from "@/components/ui/button";
import { ArrowLeft } from "lucide-react";
import { useState } from "react";
import { SpinningWheel } from "@/components/spinning-wheel";

function PointerIcon() {
    return (
        <svg width="60" height="80" viewBox="0 0 60 80" fill="none" xmlns="http://www.w3.org/2000/svg">
            <path d="M30 0L60 30H0L30 0Z" fill="#F8F3D4"/>
            <circle cx="30" cy="55" r="25" fill="#F8F3D4"/>
            <circle cx="30" cy="55" r="15" fill="#6B7280"/>
        </svg>
    )
}


export default function HomePage() {
  const [rotation, setRotation] = useState(0);
  const [isSpinning, setIsSpinning] = useState(false);

  const handleSpinClick = () => {
    if (isSpinning) return;

    setIsSpinning(true);
    // Spin at least 5 times plus a random amount
    const newRotation = rotation + Math.floor(Math.random() * 360) + 360 * 5; 
    setRotation(newRotation);

    // The wheel spins for 4 seconds (4000ms) due to the CSS transition in spinning-wheel.tsx
    setTimeout(() => {
      setIsSpinning(false);
      // You can add logic here to determine the prize based on the final rotation
    }, 4000); 
  };

  return (
    <div className="flex min-h-screen flex-col bg-gradient-to-br from-blue-200 to-green-200 text-foreground dark">
      <header className="flex h-16 items-center justify-between px-4">
        <Button variant="ghost" size="icon">
          <ArrowLeft className="h-6 w-6" />
        </Button>
        <div className="flex-1 text-center">
            <svg width="40" height="40" viewBox="0 0 40 40" fill="none" xmlns="http://www.w3.org/2000/svg" className="inline-block">
                <circle cx="20" cy="20" r="18" stroke="#00AEEF" strokeWidth="4"/>
                <circle cx="20" cy="20" r="12" stroke="#00AEEF" strokeWidth="4"/>
            </svg>
        </div>
        <div className="w-10"></div>
      </header>
      <main className="flex flex-1 flex-col items-center justify-around p-4 text-center">
        <div className="space-y-4">
            <h1 className="text-3xl font-bold">Spin the wheel and win the money</h1>
        </div>

        <div className="relative flex items-center justify-center">
           <SpinningWheel rotation={rotation} />
            <div className="absolute z-10">
                <div className="relative w-2 h-40">
                    <div
                        className="absolute top-0 left-1/2 -translate-x-1/2 w-0 h-0 border-l-[15px] border-l-transparent border-r-[15px] border-r-transparent border-b-[30px] border-b-white"
                    ></div>
                     <div
                        className="absolute bottom-0 left-1/2 -translate-x-1/2 w-4 h-32 bg-white"
                        style={{ clipPath: 'polygon(0 0, 100% 0, 100% 100%, 0 100%)' }}
                    ></div>
                    <div className="absolute bottom-[-15px] left-1/2 -translate-x-1/2 w-8 h-8 bg-white rounded-full"></div>
                </div>
            </div>
        </div>

        <div className="w-full max-w-sm space-y-4">
            <Button
                onClick={handleSpinClick}
                disabled={isSpinning}
                className="w-full h-12 bg-blue-500 hover:bg-blue-600 text-white text-xl font-bold rounded-lg"
            >
                {isSpinning ? "Spinning..." : "Spin"}
            </Button>
        </div>
      </main>
    </div>
  );
}
