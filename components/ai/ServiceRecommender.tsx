'use client';

import { useState } from 'react';
import { recommendServices, RecommendServicesOutput } from '@/ai/flows/service-recommendation-tool';
import { Button } from '@/components/ui/button';
import { Textarea } from '@/components/ui/textarea';
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from '@/components/ui/card';
import { Bot, Loader, User } from 'lucide-react';
import { Alert, AlertDescription, AlertTitle } from '@/components/ui/alert';

type Message = {
  role: 'user' | 'assistant';
  content: string | RecommendServicesOutput;
};

export function ServiceRecommender() {
  const [messages, setMessages] = useState<Message[]>([]);
  const [input, setInput] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!input.trim()) return;

    const userMessage: Message = { role: 'user', content: input };
    setMessages((prev) => [...prev, userMessage]);
    setIsLoading(true);
    setError(null);
    setInput('');

    try {
      const result = await recommendServices({ userInput: input });
      const assistantMessage: Message = { role: 'assistant', content: result };
      setMessages((prev) => [...prev, assistantMessage]);
    } catch (err) {
      console.error(err);
      setError('Sorry, I encountered an error. Please try again.');
      setMessages((prev) => prev.slice(0, -1)); // Remove the user message on error
    } finally {
      setIsLoading(false);
    }
  };

  const AssistantMessage = ({ content }: { content: RecommendServicesOutput }) => (
    <div className="space-y-4">
      <div>
        <h4 className="font-bold text-primary">Suggested Services</h4>
        <p className="text-sm">{content.suggestedServices}</p>
      </div>
      <div>
        <h4 className="font-bold text-accent">Reasoning</h4>
        <p className="text-sm text-muted-foreground">{content.reasoning}</p>
      </div>
    </div>
  );

  return (
    <Card className="glass-card glowing-border">
      <CardHeader className="text-center">
        <CardTitle className="text-3xl font-bold">Need Help Deciding?</CardTitle>
        <CardDescription>Use our AI assistant to get a personalized service recommendation.</CardDescription>
      </CardHeader>
      <CardContent className="space-y-4">
        <div className="space-y-4 max-h-96 overflow-y-auto p-4 rounded-md border">
          {messages.length === 0 && (
            <div className="text-center text-muted-foreground p-8">
              <p>e.g., &quot;I need a website for my new coffee shop.&quot;</p>
              <p>or &quot;Help me set up a Minecraft server for me and my friends.&quot;</p>
            </div>
          )}
          {messages.map((message, index) => (
            <div key={index} className={`flex items-start gap-3 ${message.role === 'user' ? 'justify-end' : ''}`}>
              {message.role === 'assistant' && (
                <div className="p-2 bg-primary/20 rounded-full">
                  <Bot className="h-6 w-6 text-primary" />
                </div>
              )}
              <div
                className={`rounded-lg p-3 max-w-lg ${
                  message.role === 'user' ? 'bg-primary/80 text-primary-foreground' : 'bg-secondary'
                }`}
              >
                {typeof message.content === 'string' ? (
                  <p>{message.content}</p>
                ) : (
                  <AssistantMessage content={message.content} />
                )}
              </div>
              {message.role === 'user' && (
                <div className="p-2 bg-muted-foreground/20 rounded-full">
                  <User className="h-6 w-6 text-muted-foreground" />
                </div>
              )}
            </div>
          ))}
          {isLoading && (
            <div className="flex items-start gap-3">
              <div className="p-2 bg-primary/20 rounded-full">
                <Bot className="h-6 w-6 text-primary" />
              </div>
              <div className="rounded-lg p-3 bg-secondary flex items-center gap-2">
                <Loader className="h-5 w-5 animate-spin" />
                <span>Thinking...</span>
              </div>
            </div>
          )}
        </div>
        {error && (
            <Alert variant="destructive">
                <AlertTitle>Error</AlertTitle>
                <AlertDescription>{error}</AlertDescription>
            </Alert>
        )}
      </CardContent>
      <CardFooter>
        <form onSubmit={handleSubmit} className="flex w-full items-center gap-2">
          <Textarea
            value={input}
            onChange={(e) => setInput(e.target.value)}
            placeholder="Describe your project needs..."
            className="flex-grow"
            disabled={isLoading}
            onKeyDown={(e) => {
              if (e.key === 'Enter' && !e.shiftKey) {
                e.preventDefault();
                handleSubmit(e as unknown as React.FormEvent);
              }
            }}
          />
          <Button type="submit" disabled={isLoading || !input.trim()} className="glowing-btn">
            Send
          </Button>
        </form>
      </CardFooter>
    </Card>
  );
}
