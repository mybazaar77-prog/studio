
"use client";

import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { useToast } from "@/hooks/use-toast";
import { ArrowLeft, Bolt, CircleDollarSign, Clock, Copy, Home, Users, BarChart2 } from "lucide-react";
import Image from "next/image";
import Link from "next/link";

const InstagramIcon = (props: React.SVGProps<SVGSVGElement>) => (
    <svg viewBox="0 0 24 24" fill="currentColor" {...props}>
      <path d="M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.07 4.85-.148 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07s-3.585-.012-4.85-.07c-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.85s.012-3.584.07-4.85c.149-3.225 1.664-4.771 4.919-4.919C8.415 2.175 8.796 2.163 12 2.163zm0 1.441c-3.119 0-3.483.011-4.695.068-2.61.12-3.832 1.325-3.951 3.951-.057 1.212-.068 1.576-.068 4.695s.011 3.483.068 4.695c.119 2.626 1.341 3.832 3.951 3.951 1.212.057 1.576.068 4.695.068s3.483-.011 4.695-.068c2.61-.12 3.832-1.325 3.951-3.951.057-1.212.068-1.576.068-4.695s-.011-3.483-.068-4.695c-.119-2.626-1.341-3.832-3.951-3.951-1.212-.057-1.576-.068-4.695-.068z" />
      <path d="M12 6.873c-2.849 0-5.157 2.308-5.157 5.157s2.308 5.157 5.157 5.157 5.157-2.308 5.157-5.157S14.849 6.873 12 6.873zm0 8.872c-2.051 0-3.715-1.664-3.715-3.715s1.664-3.715 3.715-3.715 3.715 1.664 3.715 3.715-1.664 3.715-3.715 3.715z" />
      <path d="M16.949 6.309c-.833 0-1.508.675-1.508 1.508s.675 1.508 1.508 1.508 1.508-.675 1.508-1.508-.675-1.508-1.508-1.508z" />
    </svg>
  );
  
  const TelegramIcon = (props: React.SVGProps<SVGSVGElement>) => (
    <svg viewBox="0 0 24 24" fill="currentColor" {...props}>
      <path d="M9.78 18.65l.28-4.23 7.68-6.92c.34-.31-.07-.46-.52-.19L7.74 13.3 3.65 12c-.88-.27-.88-1.37.2-1.64l16.16-5.87c.72-.26 1.36.17 1.15.99l-2.66 12.57c-.28 1.1-.92 1.36-1.8.83l-4.9-3.57-2.38 2.3c-.27.27-.5.4-.85.4z" />
    </svg>
  );
  
  const FacebookIcon = (props: React.SVGProps<SVGSVGElement>) => (
    <svg viewBox="0 0 24 24" fill="currentColor" {...props}>
      <path d="M22 12c0-5.523-4.477-10-10-10S2 6.477 2 12c0 4.991 3.657 9.128 8.438 9.879V14.89h-2.54V12h2.54V9.797c0-2.506 1.492-3.89 3.777-3.89 1.094 0 2.238.195 2.238.195v2.46h-1.26c-1.243 0-1.63.771-1.63 1.562V12h2.773l-.443 2.89h-2.33v7.02C18.343 21.128 22 16.991 22 12z" />
    </svg>
  );
  
  const WhatsAppIcon = (props: React.SVGProps<SVGSVGElement>) => (
    <svg viewBox="0 0 24 24" fill="currentColor" {...props}>
      <path d="M12.04 2c-5.46 0-9.91 4.45-9.91 9.91 0 1.75.46 3.38 1.25 4.82l-1.34 4.89 5.01-1.32c1.39.73 2.96 1.16 4.59 1.16 5.46 0 9.91-4.45 9.91-9.91s-4.45-9.91-9.91-9.91zM12.04 20.1c-1.42 0-2.8-..36-4.04-1.04l-.29-.17-3 ..8.82-2.94-.19-.31c-.74-1.21-1.18-2.61-1.18-4.04 0-4.54 3.69-8.22 8.23-8.22 4.54 0 8.23 3.68 8.23 8.22s-3.69 8.23-8.23 8.23zm4.52-5.91c-.25-.13-1.47-.73-1.7-.81-.23-.08-.39-.13-.56.13-.17.25-.64.81-.79.98-.14.17-.29.18-.54.06-.25-.13-1.07-.39-2.03-1.25-.75-.67-1.26-1.5-1.41-1.76-.15-.25-.02-.38.11-.51.12-.11.25-.29.38-.43.12-.14.17-.25.25-.42.08-.17.04-.31-.02-.43s-.56-1.34-.76-1.84c-.2-.48-.41-.42-.56-.42h-.48c-.17 0-.43.06-.66.31-.23.25-.87.85-..87 2.07 0 1.22.89 2.4 1.01 2.56.12.17 1.76 2.68 4.27 3.77.59.26 1.05.41 1.41.52.59.19 1.13.16 1.56.1.48-.07 1.47-.6 1.67-1.18.21-.58.21-1.07.15-1.18s-.24-.2-.5-.32z" />
    </svg>
);


export default function ReferPage() {
    const { toast } = useToast();
    const referralCode = "c8d0e35c";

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
                    <p className="text-lg text-white/90 mt-2">Earn upto 50000 coins</p>
                    <div className="relative mt-4 h-32">
                        <Image src="https://placehold.co/300x200.png" data-ai-hint="mailbox letter" alt="Referral illustration" layout="fill" objectFit="contain" />
                    </div>
                </Card>

                <div className="flex justify-center space-x-4 my-6">
                    <Button variant="outline" size="icon" className="rounded-full border-none bg-gradient-to-br from-purple-500 via-pink-500 to-red-500 text-white w-12 h-12">
                        <InstagramIcon className="w-6 h-6" />
                    </Button>
                    <Button variant="outline" size="icon" className="rounded-full border-none bg-blue-500 text-white w-12 h-12">
                        <TelegramIcon className="w-6 h-6" />
                    </Button>
                    <Button variant="outline" size="icon" className="rounded-full border-none bg-blue-700 text-white w-12 h-12">
                        <FacebookIcon className="w-6 h-6" />
                    </Button>
                    <Button variant="outline" size="icon" className="rounded-full border-none bg-green-500 text-white w-12 h-12">
                        <WhatsAppIcon className="w-6 h-6" />
                    </Button>
                </div>

                <div 
                    className="w-full max-w-md bg-zinc-800 rounded-lg p-3 flex items-center justify-between cursor-pointer hover:bg-zinc-700"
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
