
"use client";

import { Button } from "@/components/ui/button";
import { ArrowLeft } from "lucide-react";
import { useState } from "react";
import { SpinningWheel } from "@/components/spinning-wheel";

export default function HomePage() {
  const [rotation, setRotation] = useState(0);
  const [isSpinning, setIsSpinning] = useState(false);

  const handleSpinClick = () => {
    if (isSpinning) return;

    setIsSpinning(true);
    const newRotation = rotation + Math.floor(Math.random() * 360) + 360 * 5; // Spin at least 5 times
    setRotation(newRotation);

    setTimeout(() => {
      setIsSpinning(false);
      // You can add logic here to determine the prize based on the final rotation
    }, 4000); // Corresponds to the transition duration
  };

  return (
    <div className="flex min-h-screen flex-col bg-background text-foreground dark">
      <header className="flex h-16 items-center justify-between px-4">
        <Button variant="ghost" size="icon">
          <ArrowLeft className="h-6 w-6" />
        </Button>
        <div className="flex-1"></div>
      </header>
      <main className="flex flex-1 flex-col items-center justify-around p-4 text-center">
        <div className="space-y-4">
            <h1 className="text-3xl font-bold">Spin the wheel and win the coins</h1>
        </div>

        <div className="relative flex items-center justify-center">
           <SpinningWheel rotation={rotation} />
            <div className="absolute -top-4 z-10">
                 <svg width="40" height="50" viewBox="0 0 40 50" fill="none" xmlns="http://www.w3.org/2000/svg">
                    <path d="M20 0L40 20H0L20 0Z" fill="#FACC15"/>
                    <path d="M20 0L40 20H29L20 9V0Z" fill="#FBBF24"/>
                    <path d="M20 0L0 20H11L20 9V0Z" fill="#FDE68A"/>
                    <path d="M2 20H38V50H2V20Z" fill="#DC2626"/>
                    <path d="M2 20V50H20V20H2Z" fill="#B91C1C"/>
                    <rect x="10" y="25" width="20" height="20" rx="10" fill="#FACC15"/>
                    <rect x="10" y="25" width="10" height="20" rx="10" fill="#FBBF24"/>
                </svg>
            </div>
        </div>

        <div className="w-full max-w-sm space-y-4">
            <p className="text-xl font-semibold">22/22 Game Left</p>
            <Button
                onClick={handleSpinClick}
                disabled={isSpinning}
                className="w-full h-12 bg-[#832d0d] hover:bg-[#a1451c] text-white text-xl font-bold rounded-lg"
            >
                {isSpinning ? "Spinning..." : "Spin"}
            </Button>
        </div>
      </main>
    </div>
  );
}
