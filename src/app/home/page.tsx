
"use client";

import { Button } from "@/components/ui/button";
import { Settings, Loader2 } from "lucide-react";
import { useState } from "react";

export default function HomePage() {
  const [isSpinning, setIsSpinning] = useState(false);

  const handleSpinClick = () => {
    setIsSpinning(true);
    // Simulate a network request or other async operation
    setTimeout(() => {
      setIsSpinning(false);
    }, 2000);
  };

  return (
    <div className="flex min-h-screen flex-col bg-background">
      <header className="flex h-16 items-center justify-between border-b bg-card px-6">
        <h1 className="text-2xl font-bold">Home</h1>
        <Button variant="outline" size="icon">
          <Settings className="h-5 w-5" />
          <span className="sr-only">Settings</span>
        </Button>
      </header>
      <main className="flex flex-1 flex-col items-center justify-center gap-4">
        <p className="text-muted-foreground">Your content goes here.</p>
        <Button onClick={handleSpinClick} disabled={isSpinning}>
          {isSpinning ? <Loader2 className="animate-spin" /> : null}
          {isSpinning ? "Spinning..." : "Start Spinning"}
        </Button>
      </main>
    </div>
  );
}
