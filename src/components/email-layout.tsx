"use client";

import React from 'react';
import { useIsMobile } from '@/hooks/use-mobile';
import { type Email } from '@/lib/data';

type EmailLayoutProps = {
  list: React.ReactNode;
  view: React.ReactNode;
  selectedEmail: Email | null;
};

export function EmailLayout({ list, view, selectedEmail }: EmailLayoutProps) {
  const isMobile = useIsMobile();

  if (isMobile) {
    return (
      <main className="h-dvh w-full bg-background">
        {selectedEmail ? view : list}
      </main>
    );
  }

  return (
    <main className="flex h-dvh w-full bg-background text-foreground">
      <div className="w-[300px] flex-shrink-0 md:w-[350px] lg:w-[400px] border-r bg-card/50">
        {list}
      </div>
      <div className="flex-1 flex flex-col min-w-0">
        {view}
      </div>
    </main>
  );
}
