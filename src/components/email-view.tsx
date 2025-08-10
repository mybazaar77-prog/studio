"use client";

import React from 'react';
import {
  Archive,
  ArrowLeft,
  Bot,
  CornerDownLeft,
  Loader2,
  MailOpen,
  Sparkles,
  Trash2,
} from 'lucide-react';
import { type Email } from '@/lib/data';
import { summarizeEmail } from '@/ai/flows/summarize-email';
import { generateSmartReplies } from '@/ai/flows/generate-smart-replies';
import { useToast } from '@/hooks/use-toast';
import { useIsMobile } from '@/hooks/use-mobile';

import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Separator } from '@/components/ui/separator';
import { Textarea } from '@/components/ui/textarea';
import { Tooltip, TooltipContent, TooltipProvider, TooltipTrigger } from '@/components/ui/tooltip';

type EmailViewProps = {
  email: Email | null;
  onDelete: (id: string) => void;
  onMarkUnread: (id: string) => void;
  onBack: () => void;
};

export function EmailView({ email, onDelete, onMarkUnread, onBack }: EmailViewProps) {
  const [summary, setSummary] = React.useState<string | null>(null);
  const [isSummarizing, setIsSummarizing] = React.useState(false);
  const [replies, setReplies] = React.useState<string[]>([]);
  const [isGeneratingReplies, setIsGeneratingReplies] = React.useState(false);
  const { toast } = useToast();
  const isMobile = useIsMobile();

  React.useEffect(() => {
    // Reset AI features when email changes
    setSummary(null);
    setReplies([]);
    setIsSummarizing(false);
    setIsGeneratingReplies(false);
  }, [email]);

  const handleSummarize = async () => {
    if (!email) return;
    setIsSummarizing(true);
    setSummary(null);
    try {
      const result = await summarizeEmail({ emailBody: email.body });
      setSummary(result.summary);
    } catch (error) {
      console.error(error);
      toast({ variant: 'destructive', title: 'Error', description: 'Failed to summarize email.' });
    } finally {
      setIsSummarizing(false);
    }
  };

  const handleGenerateReplies = async () => {
    if (!email) return;
    setIsGeneratingReplies(true);
    setReplies([]);
    try {
      const result = await generateSmartReplies({ emailContent: email.body });
      setReplies(result.replies);
    } catch (error) {
      console.error(error);
      toast({ variant: 'destructive', title: 'Error', description: 'Failed to generate replies.' });
    } finally {
      setIsGeneratingReplies(false);
    }
  };


  if (!email) {
    return (
      <div className="flex h-full items-center justify-center text-muted-foreground">
        Select an email to read
      </div>
    );
  }

  return (
    <TooltipProvider delayDuration={0}>
      <div className="flex h-full flex-col animate-in fade-in duration-300">
        <div className="flex items-center p-2 md:p-4 border-b">
          {isMobile && (
            <Button variant="ghost" size="icon" className="mr-2" onClick={onBack}>
              <ArrowLeft />
            </Button>
          )}
          <div className="flex items-center gap-2">
            <Tooltip>
              <TooltipTrigger asChild>
                <Button variant="ghost" size="icon" disabled>
                  <Archive />
                </Button>
              </TooltipTrigger>
              <TooltipContent>Archive</TooltipContent>
            </Tooltip>
            <Tooltip>
              <TooltipTrigger asChild>
                <Button variant="ghost" size="icon" onClick={() => onMarkUnread(email.id)}>
                  <MailOpen />
                </Button>
              </TooltipTrigger>
              <TooltipContent>Mark as unread</TooltipContent>
            </Tooltip>
            <Tooltip>
              <TooltipTrigger asChild>
                <Button variant="ghost" size="icon" onClick={() => onDelete(email.id)}>
                  <Trash2 />
                </Button>
              </TooltipTrigger>
              <TooltipContent>Delete</TooltipContent>
            </Tooltip>
          </div>
          <div className="ml-auto flex items-center gap-2">
            <Button variant="outline" onClick={handleSummarize} disabled={isSummarizing}>
              {isSummarizing ? (
                <Loader2 className="mr-2 h-4 w-4 animate-spin" />
              ) : (
                <Sparkles className="mr-2 h-4 w-4" />
              )}
              Summarize
            </Button>
          </div>
        </div>
        <div className="flex-1 overflow-y-auto p-4 md:p-6">
          <div className="flex items-start justify-between">
            <div className="flex items-start gap-4">
              <Avatar className="h-10 w-10">
                <AvatarImage src={email.avatar} alt={email.name} data-ai-hint="profile picture" />
                <AvatarFallback>{email.name.charAt(0)}</AvatarFallback>
              </Avatar>
              <div className="grid gap-1">
                <p className="font-semibold">{email.name}</p>
                <p className="text-sm text-muted-foreground">{email.email}</p>
              </div>
            </div>
            <p className="text-sm text-muted-foreground">{email.date}</p>
          </div>
          <h1 className="text-2xl font-bold mt-6">{email.subject}</h1>
          
          {summary && (
             <Card className="my-6 bg-primary/10 border-primary/20">
              <CardHeader className="p-4">
                <CardTitle className="flex items-center text-base font-semibold">
                  <Sparkles className="w-4 h-4 mr-2 text-primary" />
                  AI Summary
                </CardTitle>
              </CardHeader>
              <CardContent className="p-4 pt-0 text-sm">
                <p>{summary}</p>
              </CardContent>
            </Card>
          )}

          <div className="prose prose-sm dark:prose-invert max-w-none mt-6 text-foreground/90 whitespace-pre-wrap">
            {email.body}
          </div>
        </div>
        <Separator />
        <div className="p-4 space-y-4 bg-background/80">
          <div>
            {!isGeneratingReplies && replies.length === 0 && (
              <Button onClick={handleGenerateReplies}>
                <Bot className="mr-2 h-4 w-4" />
                Smart Reply
              </Button>
            )}
            {isGeneratingReplies && (
              <Button disabled>
                <Loader2 className="mr-2 h-4 w-4 animate-spin" />
                Generating...
              </Button>
            )}
            {replies.length > 0 && (
              <div className="flex items-center gap-2 flex-wrap">
                <p className="text-sm font-medium mr-2">Suggestions:</p>
                {replies.map((reply, i) => (
                  <Button key={i} variant="outline" size="sm">
                    {reply}
                  </Button>
                ))}
              </div>
            )}
          </div>
          <div className="relative">
            <Textarea placeholder="Type your reply..." className="pr-12" rows={3}/>
            <Button variant="ghost" size="icon" className="absolute bottom-2 right-2">
              <CornerDownLeft className="h-5 w-5" />
            </Button>
          </div>
        </div>
      </div>
    </TooltipProvider>
  );
}
