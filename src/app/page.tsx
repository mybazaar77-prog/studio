"use client";

import { EmailLogin } from '@/components/email-login';
import { useRouter } from 'next/navigation';

export default function Home() {
  const router = useRouter();

  const handleLogin = () => {
    // For now, we'll just navigate to the home page.
    // In a real app, you'd handle authentication here.
    router.push('/home');
  };

  return <EmailLogin onLogin={handleLogin} />;
}
