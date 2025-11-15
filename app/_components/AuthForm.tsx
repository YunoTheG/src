
'use client';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { z } from 'zod';
import { AuthSchema, RegisterSchema } from '@/lib/schemas';
import { Button } from '@/components/ui/button';
import { Form, FormControl, FormField, FormItem, FormLabel, FormMessage } from '@/components/ui/form';
import { Input } from '@/components/ui/input';
import { useToast } from '@/hooks/use-toast';
import { useState, useTransition } from 'react';
import { 
    createUserWithEmailAndPassword, 
    signInWithEmailAndPassword, 
    sendEmailVerification,
    AuthError
} from 'firebase/auth';
import { useAuth, useFirestore } from '@/firebase';
import { useRouter } from 'next/navigation';
import { doc, setDoc, getDocs, collection, getDoc } from 'firebase/firestore';
import Link from 'next/link';

interface AuthFormProps {
    type: 'login' | 'register';
}

export function AuthForm({ type }: AuthFormProps) {
    const [isPending, startTransition] = useTransition();
    const [error, setError] = useState<string | null>(null);
    const auth = useAuth();
    const firestore = useFirestore();
    const router = useRouter();
    const { toast } = useToast();

    const formSchema = type === 'login' ? AuthSchema : RegisterSchema;
    const form = useForm<z.infer<typeof formSchema>>({
        resolver: zodResolver(formSchema),
        defaultValues: type === 'login' ? {
            email: '',
            password: '',
        } : {
            username: '',
            email: '',
            password: '',
        }
    });

    const handleAuthError = (err: AuthError) => {
        let message = 'An unknown error occurred.';
        switch (err.code) {
            case 'auth/user-not-found':
            case 'auth/wrong-password':
            case 'auth/invalid-credential':
                message = 'Invalid email or password.';
                break;
            case 'auth/email-already-in-use':
                message = 'This email is already registered.';
                break;
            case 'auth/weak-password':
                message = 'The password is too weak. Please choose a stronger password.';
                break;
            default:
                message = err.message;
        }
        setError(message);
        toast({ variant: 'destructive', title: 'Authentication Failed', description: message });
    };

    const onSubmit = (data: z.infer<typeof formSchema>) => {
        setError(null);
        startTransition(async () => {
            try {
                if (type === 'register') {
                    const { username, email, password } = data as z.infer<typeof RegisterSchema>;
                    const userCredential = await createUserWithEmailAndPassword(auth, email, password);
                    const user = userCredential.user;
                    
                    await setDoc(doc(firestore, 'users', user.uid), {
                        uid: user.uid,
                        email: user.email,
                        username: username,
                        createdAt: new Date().toISOString(),
                    });

                    // Send verification email
                    await sendEmailVerification(user);
                    toast({ title: 'Verification Email Sent', description: 'Please check your inbox to verify your email address.' });

                    // Automatically assign admin role if the email domain is @flarebytes.xyz or mrgoblinsir@gmail.com
                    const isAdminEmail = email.toLowerCase().endsWith('@flarebytes.xyz') || email.toLowerCase() === 'mrgoblinsir@gmail.com';
                    
                    if (isAdminEmail) {
                        await setDoc(doc(firestore, 'roles_admin', user.uid), { isAdmin: true });
                        console.log(`Admin role assigned to ${email}`);
                        toast({ title: 'Admin Account Created', description: 'You have been assigned as an administrator.' });
                    }

                    toast({ title: 'Registration Successful', description: 'Redirecting to login...' });
                    router.push('/login'); // Redirect to login after successful registration
                } else {
                    const { email, password } = data as z.infer<typeof AuthSchema>;
                    await signInWithEmailAndPassword(auth, email, password);
                    toast({ title: 'Login Successful', description: 'Welcome back!' });
                    router.push('/admin/dashboard');
                }
            } catch (err: any) {
                if (err.name === 'FirebaseError') {
                    handleAuthError(err as AuthError);
                } else {
                    setError('An unexpected error occurred.');
                    toast({ variant: 'destructive', title: 'Error', description: 'An unexpected error occurred.' });
                }
            }
        });
    };

    return (
        <Form {...form}>
            <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-6">
                {type === 'register' && (
                    <FormField
                        control={form.control}
                        name="username"
                        render={({ field }) => (
                            <FormItem>
                                <FormLabel>Username</FormLabel>
                                <FormControl><Input placeholder="YourUsername" {...field} /></FormControl>
                                <FormMessage />
                            </FormItem>
                        )}
                    />
                )}
                <FormField
                    control={form.control}
                    name="email"
                    render={({ field }) => (
                        <FormItem>
                            <FormLabel>Email Address</FormLabel>
                            <FormControl><Input placeholder="admin@example.com" {...field} /></FormControl>
                            <FormMessage />
                        </FormItem>
                    )}
                />
                <FormField
                    control={form.control}
                    name="password"
                    render={({ field }) => (
                        <FormItem>
                            <FormLabel>Password</FormLabel>
                            <FormControl><Input type="password" placeholder="••••••••" {...field} /></FormControl>
                            {type === 'login' && (
                                <div className="text-right">
                                    <Link href="/forgot-password" className="text-sm text-muted-foreground hover:text-primary transition-colors">
                                        Forgot password?
                                    </Link>
                                </div>
                            )}
                            <FormMessage />
                        </FormItem>
                    )}
                />
                <Button type="submit" className="w-full glowing-btn" disabled={isPending}>
                    {isPending ? 'Processing...' : (type === 'login' ? 'Log In' : 'Register')}
                </Button>

                <div className="text-center text-sm text-muted-foreground">
                    {type === 'login' ? (
                        <>
                            Don't have an account? <Link href="/register" className="text-primary hover:underline">Register here</Link>
                        </>
                    ) : (
                        <>
                            Already have an account? <Link href="/login" className="text-primary hover:underline">Login here</Link>
                        </>
                    )}
                </div>
            </form>
        </Form>
    );
}
