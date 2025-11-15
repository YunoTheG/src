import { z } from 'zod';

export const ContactFormSchema = z.object({
  name: z.string().min(2, 'Name must be at least 2 characters.'),
  email: z.string().email('Please enter a valid email address.'),
  serviceType: z.string().min(1, 'Please select a service type.'),
  message: z.string().min(10, 'Message must be at least 10 characters.'),
});

export const InvestorFormSchema = z.object({
    name: z.string().min(2, 'Name must be at least 2 characters.'),
    email: z.string().email('Please enter a valid email address.'),
    company: z.string().optional(),
    message: z.string().min(10, 'Message must be at least 10 characters.'),
  });


export const AuthSchema = z.object({
    email: z.string().email({ message: 'Please enter a valid email.' }),
    password: z.string().min(6, { message: 'Password must be at least 6 characters.' }),
});

export const RegisterSchema = AuthSchema.extend({
    username: z.string().min(3, { message: 'Username must be at least 3 characters.' }),
}).refine(data => /^[a-zA-Z0-9_]+$/.test(data.username), {
    message: 'Username can only contain letters, numbers, and underscores.',
    path: ['username'],
});
