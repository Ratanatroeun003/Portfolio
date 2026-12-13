
import z from 'zod';

export const projectSchema = z.object({
    title: z.string().trim().min(1, 'Title is required.'),

    description: z.string().trim().min(1, 'Description is required.'),

    imageUrl: z
        .string()
        .trim()
        .url({
            protocol: /^https?$/,
            hostname: /^res\.cloudinary\.com$/,
            error: 'Use a valid Cloudinary image URL.',
        })
        .or(z.literal('')),

    githubUrl: z
        .string()
        .trim()
        .url({
            protocol: /^https?$/,
            error: 'Use a valid HTTP or HTTPS GitHub URL.',
        })
        .or(z.literal('')),

    demoUrl: z
        .string()
        .trim()
        .url({
            protocol: /^https?$/,
            error: 'Use a valid HTTP or HTTPS demo URL.',
        })
        .or(z.literal('')),

    technologies: z
        .string()
        .trim()
        .min(1, 'Technologies are required.'),

    featured: z.boolean(),
});

export type ProjectInput = z.infer<typeof projectSchema>;
