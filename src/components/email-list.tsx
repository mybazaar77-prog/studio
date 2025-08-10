"use client";

import React from 'react';
import { Search } from 'lucide-react';
import { type Email } from '@/lib/data';
import { cn } from '@/lib/utils';
import { Input } from '@/components/ui/input';
import { ScrollArea } from '@/components/ui/scroll-area';
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar';
import { Separator } from './ui/separator';

type EmailListProps = {
  emails: Email[];
  selectedEmailId: string | null;
  searchQuery: string;
  setSearchQuery: (query: string) => void;
  onSelectEmail: (id: string) => void;
};

export function EmailList({
  emails,
  selectedEmailId,
  searchQuery,
  setSearchQuery,
  onSelectEmail,
}: EmailListProps) {
  return (
    <div className="flex flex-col h-full">
      <div className="p-4">
        <h1 className="text-2xl font-bold tracking-tight">Email Canvas</h1>
        <div className="relative mt-4">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-5 w-5 text-muted-foreground" />
          <Input
            placeholder="Search"
            className="pl-10 h-10"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
          />
        </div>
      </div>
      <Separator />
      <ScrollArea className="flex-1">
        <div className="p-2 space-y-1">
          {emails.length > 0 ? (
            emails.map((email) => (
              <button
                key={email.id}
                onClick={() => onSelectEmail(email.id)}
                className={cn(
                  'w-full text-left p-3 rounded-lg transition-colors flex flex-col gap-2',
                  'focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring',
                  selectedEmailId === email.id
                    ? 'bg-accent text-accent-foreground'
                    : 'hover:bg-muted',
                  !email.read && 'bg-primary/10'
                )}
              >
                <div className="flex items-center gap-3">
                   <Avatar className="h-8 w-8">
                    <AvatarImage src={email.avatar} alt={email.name} data-ai-hint="profile picture" />
                    <AvatarFallback>{email.name.charAt(0)}</AvatarFallback>
                  </Avatar>
                  <div className="flex-1 min-w-0">
                    <div className="flex justify-between items-baseline">
                      <p className={cn(
                        "font-semibold truncate",
                        selectedEmailId === email.id ? 'text-accent-foreground' : 'text-card-foreground'
                      )}>
                        {email.name}
                      </p>
                      <p className={cn(
                        "text-xs",
                        selectedEmailId === email.id ? 'text-accent-foreground/80' : 'text-muted-foreground'
                      )}>
                        {email.date}
                      </p>
                    </div>
                    <p className={cn(
                      "truncate text-sm font-medium",
                      !email.read && (selectedEmailId !== email.id) && "text-card-foreground",
                       selectedEmailId === email.id ? 'text-accent-foreground' : 'text-card-foreground'
                    )}>
                      {email.subject}
                    </p>
                  </div>
                </div>
                <p className={cn(
                  "text-xs text-left line-clamp-2",
                   selectedEmailId === email.id ? 'text-accent-foreground/90' : 'text-muted-foreground'
                )}>
                  {email.body.replace(/\s+/g, ' ').trim()}
                </p>
              </button>
            ))
          ) : (
            <div className="text-center text-muted-foreground p-8">
              No emails found.
            </div>
          )}
        </div>
      </ScrollArea>
    </div>
  );
}
