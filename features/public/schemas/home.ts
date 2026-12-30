import { z } from 'zod';
export const ContactSchema = z.object({
    name: z
        .string()
        .trim()
        .min(1, { message: 'Name is required' })
        .max(50, { message: 'Name cannot exceed 50 characters.' }),
    email: z
        .string()
        .trim()
        .email({ message: 'Please enter a valid email address.' }),
    subject: z
        .string()
        .trim()
        .min(1, { message: 'Subject is required' })
        .max(100, { message: 'Subject cannot exceed 100 characters.' }),
    message: z
        .string()
        .trim()
        .min(10, { message: 'Message must be at least 10 characters long.' })
        .max(1000, { message: 'Message cannot exceed 1000 characters.' }),
    website: z.string().optional(),
});
export type ContactInput = z.infer<typeof ContactSchema>