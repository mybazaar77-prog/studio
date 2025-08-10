
"use client";

import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { useToast } from "@/hooks/use-toast";
import { ArrowLeft, Bolt, CircleDollarSign, Clock, Copy, Home, Users, BarChart2 } from "lucide-react";
import Image from "next/image";
import Link from "next/link";

export default function ReferPage() {
    const { toast } = useToast();
    const referralCode = "SHARE2WIN";

    const copyToClipboard = () => {
        navigator.clipboard.writeText(referralCode);
        toast({
            title: "Copied!",
            description: "Referral code copied to clipboard.",
        });
    };

    return (
        <div className="flex flex-col min-h-screen bg-black text-white">
            <header className="p-4 flex items-center">
                <Link href="/home" passHref>
                    <Button variant="ghost" size="icon">
                        <ArrowLeft />
                    </Button>
                </Link>
            </header>
            <main className="flex-grow flex flex-col items-center px-4">
                <Card className="w-full max-w-md bg-gradient-to-br from-yellow-400 to-orange-500 rounded-2xl p-6 text-center shadow-lg relative overflow-hidden">
                    <div className="absolute -top-10 -left-10 w-32 h-32 bg-white/20 rounded-full"></div>
                    <div className="absolute -bottom-12 -right-8 w-24 h-24 bg-white/20 rounded-full"></div>
                    <h1 className="text-4xl font-bold text-white drop-shadow-md">Refer & Win</h1>
                    <div className="text-lg text-white/90 mt-2 space-y-1">
                        <p>1st Refer: 10 Rupees</p>
                        <p>2nd Refer: 30 Rupees</p>
                        <p>3rd Refer: 50 Rupees</p>
                    </div>
                    <div className="relative mt-4 h-32">
                        <Image src="https://placehold.co/300x200.png" data-ai-hint="mailbox letter" alt="Referral illustration" layout="fill" objectFit="contain" />
                    </div>
                </Card>

                <div 
                    className="w-full max-w-md bg-zinc-800 rounded-lg p-3 flex items-center justify-between cursor-pointer hover:bg-zinc-700 mt-6"
                    onClick={copyToClipboard}
                >
                    <span className="font-mono text-yellow-400 text-lg">{referralCode}</span>
                    <Copy className="text-yellow-400" />
                </div>

                <Card className="w-full max-w-md bg-zinc-900 mt-6 rounded-2xl border-zinc-800">
                    <CardContent className="p-6 space-y-6">
                        <div className="flex items-start space-x-4">
                            <div className="bg-blue-500/20 text-blue-400 p-2 rounded-full">
                                <Bolt className="w-6 h-6" />
                            </div>
                            <div>
                                <h3 className="font-bold text-lg">Install & Refer</h3>
                                <p className="text-zinc-400 text-sm">Quickly download the app and complete a simple registration to get started.</p>
                            </div>
                        </div>
                        <div className="flex items-start space-x-4">
                            <div className="bg-orange-500/20 text-orange-400 p-2 rounded-full">
                                <CircleDollarSign className="w-6 h-6" />
                            </div>
                            <div>
                                <h3 className="font-bold text-lg">Refer & Earn</h3>
                                <p className="text-zinc-400 text-sm">Invite unlimited friends and earn rewards for every successful referral.</p>
                            </div>
                        </div>
                        <div className="flex items-start space-x-4">
                            <div className="bg-green-500/20 text-green-400 p-2 rounded-full">
                                <Clock className="w-6 h-6" />
                            </div>
                            <div>
                                <h3 className="font-bold text-lg">Unlimited Refers</h3>
                                <p className="text-zinc-400 text-sm">Get 400 coins per referral.</p>
                            </div>
                        </div>
                    </CardContent>
                </Card>

            </main>
            <footer className="sticky bottom-0 w-full bg-zinc-900 border-t border-zinc-800">
                <div className="flex justify-around items-center max-w-md mx-auto h-16">
                    <Link href="/home" className="flex flex-col items-center text-zinc-400 hover:text-white">
                        <Home />
                        <span className="text-xs">Home</span>
                    </Link>
                    <Link href="/withdraw" className="flex flex-col items-center text-zinc-400 hover:text-white">
                        <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M3 10h18M3 6h18M3 14h18M3 18h18"></path></svg>
                        <span className="text-xs">Wallet</span>
                    </Link>
                     <Link href="/refer" className="flex flex-col items-center text-yellow-400">
                        <Users />
                        <span className="text-xs">Refer</span>
                    </Link>
                    <button className="flex flex-col items-center text-zinc-400 hover:text-white">
                        <BarChart2 />
                        <span className="text-xs">Stats</span>
                    </button>
                </div>
            </footer>
        </div>
    );
}
