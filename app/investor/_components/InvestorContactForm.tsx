'use client';

import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { z } from 'zod';
import { Button } from '@/components/ui/button';
import { Form, FormControl, FormField, FormItem, FormLabel, FormMessage } from '@/components/ui/form';
import { Input } from '@/components/ui/input';
import { Textarea } from '@/components/ui/textarea';
import { toast } from '@/hooks/use-toast';
import { InvestorFormSchema } from '@/lib/schemas';
import { useState, useTransition } from 'react';
import { submitInvestorForm } from '@/lib/actions';

export function InvestorContactForm() {
  const [isPending, startTransition] = useTransition();
  const [error, setError] = useState<string | null>(null);

  const form = useForm<z.infer<typeof InvestorFormSchema>>({
    resolver: zodResolver(InvestorFormSchema),
    defaultValues: {
      name: '',
      email: '',
      company: '',
      message: '',
    },
  });

  function onSubmit(data: z.infer<typeof InvestorFormSchema>) {
    setError(null);
    startTransition(async () => {
      const result = await submitInvestorForm(data);
      if (result.success) {
        toast({
          title: 'Inquiry Sent!',
          description: 'Thank you for your interest. We have received your message and will be in touch soon.',
        });
        form.reset();
      } else {
        setError(result.error || 'An unknown error occurred.');
        toast({
            variant: "destructive",
            title: "Submission Failed",
            description: result.error || 'An unknown error occurred.',
        });
      }
    });
  }

  return (
    <Form {...form}>
      <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-6">
        <FormField
          control={form.control}
          name="name"
          render={({ field }) => (
            <FormItem>
              <FormLabel>Full Name</FormLabel>
              <FormControl>
                <Input placeholder="John Doe" {...field} />
              </FormControl>
              <FormMessage />
            </FormItem>
          )}
        />
         <FormField
          control={form.control}
          name="company"
          render={({ field }) => (
            <FormItem>
              <FormLabel>Company / Fund (Optional)</FormLabel>
              <FormControl>
                <Input placeholder="Venture Capital Inc." {...field} />
              </FormControl>
              <FormMessage />
            </FormItem>
          )}
        />
        <FormField
          control={form.control}
          name="email"
          render={({ field }) => (
            <FormItem>
              <FormLabel>Email Address</FormLabel>
              <FormControl>
                <Input placeholder="john.doe@example.com" {...field} />
              </FormControl>
              <FormMessage />
            </FormItem>
          )}
        />
        <FormField
          control={form.control}
          name="message"
          render={({ field }) => (
            <FormItem>
              <FormLabel>Your Message</FormLabel>
              <FormControl>
                <Textarea placeholder="Please provide some details about your inquiry..." className="min-h-[120px]" {...field} />
              </FormControl>
              <FormMessage />
            </FormItem>
          )}
        />
        <Button type="submit" className="w-full glowing-btn" disabled={isPending}>
          {isPending ? 'Sending...' : 'Submit Inquiry'}
        </Button>
      </form>
    </Form>
  );
}
