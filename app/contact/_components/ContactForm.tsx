'use client';

import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { z } from 'zod';
import { Button } from '@/components/ui/button';
import { Form, FormControl, FormField, FormItem, FormLabel, FormMessage } from '@/components/ui/form';
import { Input } from '@/components/ui/input';
import { Textarea } from '@/components/ui/textarea';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { toast } from '@/hooks/use-toast';
import { ContactFormSchema } from '@/lib/schemas';
import { NAV_LINKS, WEBSITE_SERVICES, MINECRAFT_SERVICES, DISCORD_SERVICES, HOSTING_SERVICES, MARKETPLACE_SERVICES } from '@/lib/services';
import { useState, useTransition, useEffect } from 'react';
import { submitContactForm } from '@/lib/actions';
import { useSearchParams } from 'next/navigation';

const serviceTypes = [
    'General Inquiry', 
    'Support', 
    'Partnership',
    ...WEBSITE_SERVICES.map(s => `Website - ${s.name}`),
    ...MINECRAFT_SERVICES.setups.map(s => `Minecraft - ${s.name}`),
    ...MINECRAFT_SERVICES.addons.map(s => `Minecraft - ${s.name}`),
    ...DISCORD_SERVICES.bots.map(s => `Discord Bot - ${s.name}`),
    ...DISCORD_SERVICES.templates.map(s => `Discord Template - ${s.name}`),
    ...Object.values(HOSTING_SERVICES).flatMap(cat => Array.isArray(cat) ? cat.map(plan => `Hosting - ${plan.name}`) : `Hosting - ${cat.name}`),
    ...MARKETPLACE_SERVICES.map(s => `Marketplace - ${s.name}`),
    'Premium Membership'
];


export function ContactForm() {
  const [isPending, startTransition] = useTransition();
  const [error, setError] = useState<string | null>(null);
  const searchParams = useSearchParams();

  const form = useForm<z.infer<typeof ContactFormSchema>>({
    resolver: zodResolver(ContactFormSchema),
    defaultValues: {
      name: '',
      email: '',
      serviceType: '',
      message: '',
    },
  });

  useEffect(() => {
    const serviceQuery = searchParams.get('service');
    if (serviceQuery) {
        // Direct match
        const matchingService = serviceTypes.find(s => s.toLowerCase() === serviceQuery.toLowerCase());
        if (matchingService) {
            form.setValue('serviceType', matchingService);
        }
    }
  }, [searchParams, form]);


  function onSubmit(data: z.infer<typeof ContactFormSchema>) {
    setError(null);
    startTransition(async () => {
        const result = await submitContactForm(data);
        if (result.success) {
            toast({
                title: 'Message Sent!',
                description: "We've received your message and will get back to you soon.",
            });
            form.reset();
        } else {
            setError(result.error || 'An unknown error occurred.');
            toast({
                variant: 'destructive',
                title: 'Message Failed',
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
          name="serviceType"
          render={({ field }) => (
            <FormItem>
              <FormLabel>Service Type</FormLabel>
                <Select onValueChange={field.onChange} value={field.value} defaultValue={field.value}>
                    <FormControl>
                    <SelectTrigger>
                        <SelectValue placeholder="Select a service type" />
                    </SelectTrigger>
                    </FormControl>
                    <SelectContent>
                        {serviceTypes.map(type => (
                            <SelectItem key={type} value={type}>{type}</SelectItem>
                        ))}
                    </SelectContent>
                </Select>
              <FormMessage />
            </FormItem>
          )}
        />
        <FormField
          control={form.control}
          name="message"
          render={({ field }) => (
            <FormItem>
              <FormLabel>Message</FormLabel>
              <FormControl>
                <Textarea placeholder="How can we help you today? Please include any relevant details." className="min-h-[120px]" {...field} />
              </FormControl>
              <FormMessage />
            </FormItem>
          )}
        />
        <Button type="submit" className="w-full glowing-btn" disabled={isPending}>
            {isPending ? 'Sending...' : 'Send Message'}
        </Button>
      </form>
    </Form>
  );
}
