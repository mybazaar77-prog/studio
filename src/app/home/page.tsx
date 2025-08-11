
"use client";

import { Button } from "@/components/ui/button";
import { useState } from "react";
import { SpinningWheel, segments } from "@/components/spinning-wheel";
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
import { useToast } from "@/hooks/use-toast";

const numSegments = segments.length;
const anglePerSegment = 360 / numSegments;
// We'll consider the top of the wheel (0 degrees) as the winning position.
const offset = anglePerSegment / 2;


export default function HomePage() {
  const [rotation, setRotation] = useState(offset);
  const [isSpinning, setIsSpinning] = useState(false);
  const [spinsRemaining, setSpinsRemaining] = useState(7);
  const [showAdDialog, setShowAdDialog] = useState(false);
  const [isWatchingAd, setIsWatchingAd] = useState(false);
  const [balance, setBalance] = useState(100);
  const { toast } = useToast();

  const handleSpinClick = () => {
    if (isSpinning || isWatchingAd) return;

    if (spinsRemaining <= 0) {
      setShowAdDialog(true);
      return;
    }

    setIsSpinning(true);
    setSpinsRemaining(prev => prev - 1);
    
    const randomSpin = Math.floor(Math.random() * 360);
    const newRotation = rotation - (rotation % 360) + randomSpin + 360 * 5; 
    setRotation(newRotation);

    setTimeout(() => {
      setIsSpinning(false);
      
      const finalAngle = 360 - (newRotation % 360) + offset;
      let winningIndex = Math.floor(finalAngle / anglePerSegment) % numSegments;
      
      const prizeText = segments[winningIndex]?.text;
      if (prizeText) {
        const prizeAmount = parseInt(prizeText, 10);
        if (!isNaN(prizeAmount)) {
          setBalance(prev => prev + prizeAmount);
          if (prizeAmount > 0) {
            toast({
              title: "Congratulations!",
              description: `You won ${prizeAmount}!`,
            });
          } else {
            toast({
              title: "Oh no!",
              description: `You lost ${Math.abs(prizeAmount)}!`,
              variant: "destructive",
            });
          }
        }
      }
    }, 4000); 
  };
  
  const handleWatchAd = () => {
    setShowAdDialog(false);
    setIsWatchingAd(true);
    setTimeout(() => {
      setIsWatchingAd(false);
      setSpinsRemaining(2);
    }, 3000);
  }

  const handleAddBalance = () => {
    setBalance(prev => prev + 100);
    toast({
      title: "Success!",
      description: "100 has been added to your balance.",
    });
  };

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
            Balance: {balance}
        </div>

        <div className="relative flex items-center justify-center my-4">
            <div className="absolute top-[-20px] left-1/2 -translate-x-1/2 w-0 h-0 border-l-[15px] border-l-transparent border-r-[15px] border-r-transparent border-t-[30px] border-t-primary" />
            <SpinningWheel rotation={rotation} />
        </div>
        
        <div className="mt-4 text-2xl font-bold text-gray-800">
            Spins Remaining: {spinsRemaining}
        </div>

        <div className="w-full max-w-sm space-y-2 mt-8">
            <Button
                onClick={handleSpinClick}
                disabled={isSpinning || isWatchingAd}
                className="w-full h-12 text-xl font-bold rounded-lg bg-gray-800 hover:bg-gray-700 text-white"
            >
                {getButtonText()}
            </Button>
            <Button
                variant="outline"
                className="w-full h-12 text-xl font-bold rounded-lg"
                onClick={handleAddBalance}
              >
                Add Balance
              </Button>
             <Link href="/withdraw" passHref>
              <Button
                variant="outline"
                className="w-full h-12 text-xl font-bold rounded-lg"
              >
                Withdraw
              </Button>
            </Link>
             <Link href="/refer" passHref>
              <Button
                variant="outline"
                className="w-full h-12 text-xl font-bold rounded-lg"
              >
                Refer & Win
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
