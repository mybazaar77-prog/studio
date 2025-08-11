
"use client";

import { EmailLogin } from '@/components/email-login';
import { useRouter } from 'next/navigation';

export default function Home() {
  const router = useRouter();

  const handleLogin = (referralCode: string) => {
    // For now, we'll just navigate to the home page.
    // In a real app, you'd handle authentication here.
    if (referralCode) {
      router.push('/home?welcomeBonus=100');
    } else {
      router.push('/home');
    }
  };

  return <EmailLogin onLogin={handleLogin} />;
}
