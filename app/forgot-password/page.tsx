'use client';

import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { z } from 'zod';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Form, FormControl, FormField, FormItem, FormLabel, FormMessage } from '@/components/ui/form';
import { Input } from '@/components/ui/input';
import { useToast } from '@/hooks/use-toast';
import { useState, useTransition } from 'react';
import { sendPasswordResetEmail } from 'firebase/auth';
import { useAuth } from '@/firebase';
import Link from 'next/link';

const ForgotPasswordSchema = z.object({
  email: z.string().email('Please enter a valid email address.'),
});

export default function ForgotPasswordPage() {
  const [isPending, startTransition] = useTransition();
  const [error, setError] = useState<string | null>(null);
  const [success, setSuccess] = useState<boolean>(false);
  const auth = useAuth();
  const { toast } = useToast();

  const form = useForm<z.infer<typeof ForgotPasswordSchema>>({
    resolver: zodResolver(ForgotPasswordSchema),
    defaultValues: {
      email: '',
    },
  });

  function onSubmit(data: z.infer<typeof ForgotPasswordSchema>) {
    setError(null);
    setSuccess(false);
    startTransition(async () => {
      try {
        await sendPasswordResetEmail(auth, data.email);
        setSuccess(true);
        toast({
          title: 'Password Reset Email Sent',
          description: 'Please check your inbox for instructions to reset your password.',
        });
      } catch (err: any) {
        let message = 'An unknown error occurred.';
        if (err.name === 'FirebaseError') {
            switch (err.code) {
                case 'auth/user-not-found':
                    message = 'No account found with this email address.';
                    break;
                default:
                    message = 'Failed to send reset email. Please try again.';
            }
        }
        setError(message);
        toast({
          variant: 'destructive',
          title: 'Error',
          description: message,
        });
      }
    });
  }

  return (
    <div className="flex items-center justify-center min-h-[70vh]">
      <Card className="w-full max-w-md glass-card glowing-border">
        <CardHeader className="text-center">
          <CardTitle className="text-2xl">Forgot Your Password?</CardTitle>
          <CardDescription>Enter your email and we'll send you a link to get back into your account.</CardDescription>
        </CardHeader>
        <CardContent>
          {success ? (
             <div className="text-center space-y-4">
                <p className="text-foreground">A password reset link has been sent to your email address. Please check your inbox (and spam folder).</p>
                <Button asChild>
                    <Link href="/login">Back to Login</Link>
                </Button>
            </div>
          ) : (
            <Form {...form}>
              <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-6">
                <FormField
                  control={form.control}
                  name="email"
                  render={({ field }) => (
                    <FormItem>
                      <FormLabel>Email Address</FormLabel>
                      <FormControl>
                        <Input placeholder="your.email@example.com" {...field} />
                      </FormControl>
                      <FormMessage />
                    </FormItem>
                  )}
                />
                <Button type="submit" className="w-full glowing-btn" disabled={isPending}>
                  {isPending ? 'Sending...' : 'Send Reset Link'}
                </Button>
                 <div className="text-center text-sm">
                  <Link href="/login" className="text-muted-foreground hover:text-primary transition-colors">
                    Remembered your password? Login
                  </Link>
                </div>
              </form>
            </Form>
          )}
        </CardContent>
      </Card>
    </div>
  );
}
