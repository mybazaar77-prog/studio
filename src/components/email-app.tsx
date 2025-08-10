"use client";

import React from 'react';
import { emails as initialEmails, type Email } from '@/lib/data';
import { EmailLayout } from './email-layout';
import { EmailList } from './email-list';
import { EmailView } from './email-view';

export function EmailApp() {
  const [emails, setEmails] = React.useState<Email[]>(initialEmails);
  const [searchQuery, setSearchQuery] = React.useState("");
  const [selectedId, setSelectedId] = React.useState<string | null>(initialEmails.length > 0 ? initialEmails[0].id : null);

  React.useEffect(() => {
    if (selectedId) {
      setEmails(currentEmails => currentEmails.map(e => e.id === selectedId ? { ...e, read: true } : e));
    }
  }, [selectedId]);

  const handleSelectEmail = (id: string) => {
    setSelectedId(id);
  };
  
  const handleMarkUnread = (id: string) => {
    setEmails(currentEmails => currentEmails.map(e => e.id === id ? { ...e, read: false } : e));
    if (selectedId === id) {
        // Find next email to select
        const currentIndex = filteredEmails.findIndex(e => e.id === id);
        if (currentIndex > 0) {
            setSelectedId(filteredEmails[currentIndex - 1].id);
        } else if (filteredEmails.length > 1) {
            setSelectedId(filteredEmails[currentIndex + 1].id);
        } else {
            setSelectedId(null);
        }
    }
  }

  const handleDeleteEmail = (id: string) => {
    setEmails(currentEmails => {
      const remaining = currentEmails.filter(e => e.id !== id);
      if (selectedId === id) {
        const currentIndex = filteredEmails.findIndex(e => e.id === id);
        if(remaining.length === 0) {
          setSelectedId(null)
        } else if(currentIndex < remaining.length) {
          setSelectedId(remaining[currentIndex].id);
        } else {
          setSelectedId(remaining[remaining.length - 1].id);
        }
      }
      return remaining;
    });
  };

  const filteredEmails = emails.filter(email =>
    email.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
    email.subject.toLowerCase().includes(searchQuery.toLowerCase()) ||
    email.body.toLowerCase().includes(searchQuery.toLowerCase())
  );
  
  const selectedEmail = emails.find(e => e.id === selectedId) ?? null;

  return (
    <EmailLayout
      selectedEmail={selectedEmail}
      list={
        <EmailList
          emails={filteredEmails}
          onSelectEmail={handleSelectEmail}
          selectedEmailId={selectedId}
          searchQuery={searchQuery}
          setSearchQuery={setSearchQuery}
        />
      }
      view={
        <EmailView
          email={selectedEmail}
          onMarkUnread={handleMarkUnread}
          onDelete={handleDeleteEmail}
          onBack={() => setSelectedId(null)}
        />
      }
    />
  );
}
