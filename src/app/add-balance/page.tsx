
"use client";

import { useState } from "react";
import { Button } from "@/components/ui/button";
import {
  Card,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { useToast } from "@/hooks/use-toast";
import Link from "next/link";
import { ArrowLeft } from "lucide-react";

export default function AddBalancePage() {
  const [upiId, setUpiId] = useState("");
  const [amount, setAmount] = useState("");
  const { toast } = useToast();

  const handleAddBalance = (e: React.FormEvent) => {
    e.preventDefault();
    if (!upiId || !amount) {
      toast({
        title: "Error",
        description: "Please fill in all fields.",
        variant: "destructive",
      });
      return;
    }
    if (parseInt(amount, 10) < 100) {
        toast({
            title: "Error",
            description: "Minimum balance to add is 100.",
            variant: "destructive",
        });
        return;
    }
    // In a real app, you would process the payment here
    console.log(`Adding ${amount} from ${upiId}`);
    toast({
      title: "Success",
      description: `Request to add ${amount} from ${upiId} has been submitted.`,
    });
    setUpiId("");
    setAmount("");
  };

  return (
    <div className="flex min-h-screen flex-col items-center justify-center bg-gradient-to-br from-green-100 to-blue-100 p-4 dark">
       <Card className="w-full max-w-md">
        <CardHeader>
           <div className="flex items-center relative mb-4">
             <Link href="/home" className="absolute left-0">
                <Button variant="ghost" size="icon">
                    <ArrowLeft className="h-6 w-6" />
                </Button>
             </Link>
             <div className="flex-grow text-center">
                <CardTitle className="text-2xl">Add Balance</CardTitle>
                <CardDescription>Enter your UPI details to add funds.</CardDescription>
             </div>
           </div>
        </CardHeader>
        <form onSubmit={handleAddBalance}>
            <CardContent className="space-y-4">
            <div className="space-y-2">
                <Label htmlFor="upiId">UPI ID</Label>
                <Input
                id="upiId"
                placeholder="yourname@ybl"
                value={upiId}
                onChange={(e) => setUpiId(e.target.value)}
                required
                />
            </div>
            <div className="space-y-2">
                <Label htmlFor="amount">Amount</Label>
                <Input
                id="amount"
                type="number"
                placeholder="Enter amount"
                value={amount}
                onChange={(e) => setAmount(e.target.value)}
                required
                />
            </div>
             <p className="text-sm text-center text-muted-foreground pt-2">
                Minimum amount to add is 100.
            </p>
            </CardContent>
            <CardFooter>
            <Button type="submit" className="w-full text-lg">
                Add Balance
            </Button>
            </CardFooter>
        </form>
      </Card>
    </div>
  );
}
