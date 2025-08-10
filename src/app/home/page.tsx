
"use client";

import { Button } from "@/components/ui/button";
import { useState } from "react";
import { SpinningWheel } from "@/components/spinning-wheel";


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
    <div className="flex min-h-screen flex-col bg-gradient-to-br from-green-100 to-blue-100 text-foreground dark">
      <main className="flex flex-1 flex-col items-center justify-center p-4 text-center">
        
        <div className="relative flex items-center justify-center">
           <SpinningWheel rotation={rotation} />
        </div>

        <div className="w-full max-w-sm space-y-4 mt-16">
            <Button
                onClick={handleSpinClick}
                disabled={isSpinning}
                className="w-full h-12 text-xl font-bold rounded-lg bg-gray-800 hover:bg-gray-700 text-white"
            >
                {isSpinning ? "Spinning..." : "Spin"}
            </Button>
        </div>
      </main>
    </div>
  );
}
