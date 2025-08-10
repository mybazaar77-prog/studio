import { Button } from "@/components/ui/button";
import { Settings } from "lucide-react";

export default function HomePage() {
  return (
    <div className="flex min-h-screen flex-col bg-background">
      <header className="flex h-16 items-center justify-between border-b bg-card px-6">
        <h1 className="text-2xl font-bold">Home</h1>
        <Button variant="outline" size="icon">
          <Settings className="h-5 w-5" />
          <span className="sr-only">Settings</span>
        </Button>
      </header>
      <main className="flex flex-1 items-center justify-center">
        <p className="text-muted-foreground">Your content goes here.</p>
      </main>
    </div>
  );
}
