
"use client";

import { Button } from "@/components/ui/button";
import { useState } from "react";
import { SpinningWheel } from "@/components/spinning-wheel";
import {
  AlertDialog,
  AlertDialogAction,
  AlertDialogContent,
  AlertDialogDescription,
  AlertDialogFooter,
  AlertDialogHeader,
  AlertDialogTitle,
} from "@/components/ui/alert-dialog";
import Link from "next/link";


export default function HomePage() {
  const [rotation, setRotation] = useState(0);
  const [isSpinning, setIsSpinning] = useState(false);
  const [spinsRemaining, setSpinsRemaining] = useState(10);
  const [showAdDialog, setShowAdDialog] = useState(false);
  const [isWatchingAd, setIsWatchingAd] = useState(false);
  const [balance, setBalance] = useState(150);

  const handleSpinClick = () => {
    if (isSpinning || isWatchingAd) return;

    if (spinsRemaining <= 0) {
      setShowAdDialog(true);
      return;
    }

    setIsSpinning(true);
    setSpinsRemaining(prev => prev - 1);
    // Spin at least 5 times plus a random amount
    const newRotation = rotation + Math.floor(Math.random() * 360) + 360 * 5; 
    setRotation(newRotation);

    // The wheel spins for 4 seconds (4000ms) due to the CSS transition in spinning-wheel.tsx
    setTimeout(() => {
      setIsSpinning(false);
      // You can add logic here to determine the prize based on the final rotation
    }, 4000); 
  };
  
  const handleWatchAd = () => {
    setShowAdDialog(false);
    setIsWatchingAd(true);
    // Simulate watching an ad for 3 seconds
    setTimeout(() => {
      setIsWatchingAd(false);
      setSpinsRemaining(2);
    }, 3000);
  }

  const getButtonText = () => {
    if (isSpinning) return "Spinning...";
    if (isWatchingAd) return "Watching Ad...";
    if (spinsRemaining <= 0) return "Watch Ad for 2 Spins";
    return "Spin";
  };

  return (
    <div className="flex min-h-screen flex-col bg-gradient-to-br from-green-100 to-blue-100 text-foreground dark">
      <main className="flex flex-1 flex-col items-center justify-center p-4 text-center">
        
        <h1 className="text-4xl font-bold text-gray-800 mb-2">Spin and Win real money</h1>
        
        <div className="text-2xl font-bold text-gray-700 mb-4">
            Balance: ${balance}
        </div>

        <div className="relative flex items-center justify-center">
           <SpinningWheel rotation={rotation} />
        </div>
        
        <div className="mt-4 text-2xl font-bold text-gray-800">
            Spins Remaining: {spinsRemaining}
        </div>

        <div className="w-full max-w-sm space-y-2 mt-4">
            <Button
                onClick={handleSpinClick}
                disabled={isSpinning || isWatchingAd}
                className="w-full h-12 text-xl font-bold rounded-lg bg-gray-800 hover:bg-gray-700 text-white"
            >
                {getButtonText()}
            </Button>
             <Link href="/withdraw" passHref>
              <Button
                variant="outline"
                className="w-full h-12 text-xl font-bold rounded-lg"
              >
                Withdraw
              </Button>
            </Link>
        </div>
        <AlertDialog open={showAdDialog} onOpenChange={setShowAdDialog}>
          <AlertDialogContent>
            <AlertDialogHeader>
              <AlertDialogTitle>Out of Spins!</AlertDialogTitle>
              <AlertDialogDescription>
                Watch a short ad to get 2 more spins.
              </AlertDialogDescription>
            </AlertDialogHeader>
            <AlertDialogFooter>
               <Button variant="outline" onClick={() => setShowAdDialog(false)}>Cancel</Button>
               <AlertDialogAction onClick={handleWatchAd}>Watch Ad</AlertDialogAction>
            </AlertDialogFooter>
          </AlertDialogContent>
        </AlertDialog>
      </main>
    </div>
  );
}
