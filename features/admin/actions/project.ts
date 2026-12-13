
'use server';

import { prisma } from '@/lib/prisma';
import { updateTag } from 'next/cache';
import { requiredAdmin } from '@/lib/auth-helper';
import { Prisma } from '@prisma/client';
import {
    projectSchema,
    type ProjectInput,
} from '../schemas/project';
import { CACHE_TAGS } from '@/lib/cache-tags';
export async function createProject(values: ProjectInput) {
    await requiredAdmin();
    const parsed = projectSchema.safeParse(values);
    if (!parsed.success) {
        return {
            error: parsed.error.issues[0].message,
        };
    }
    try {
        await prisma.project.create({
            data: {
                title: parsed.data.title,
                description: parsed.data.description,
                imageUrl: parsed.data.imageUrl || null,
                githubUrl: parsed.data.githubUrl || null,
                demoUrl: parsed.data.demoUrl || null,
                technologies: parsed.data.technologies,
                featured: parsed.data.featured,
            },
        });
        updateTag(CACHE_TAGS.home.projects)
        return { success: true };
    } catch (error) {
        console.error('Create project error:', error);

        return {
            error: 'Failed to create project.',
        };
    }
}
export async function updateProject(
    projectId: string,
    values: ProjectInput
) {
    await requiredAdmin();
    if (!projectId) {
        return { error: 'Invalid project ID.' };
    }
    const parsed = projectSchema.safeParse(values);
    if (!parsed.success) {
        return {
            error: parsed.error.issues[0].message,
        };
    }
    try {
        const project = await prisma.project.findUnique({
            where: { id: projectId },
            select: { id: true },
        });
        if (!project) {
            return { error: 'Project not found.' };
        }
        await prisma.project.update({
            where: { id: projectId },
            data: {
                title: parsed.data.title,
                description: parsed.data.description,
                imageUrl: parsed.data.imageUrl || null,
                githubUrl: parsed.data.githubUrl || null,
                demoUrl: parsed.data.demoUrl || null,
                technologies: parsed.data.technologies,
                featured: parsed.data.featured,
            },
        });
        updateTag(CACHE_TAGS.home.projects)
        return { success: true };
    } catch (error) {
        console.error('Update project error:', error);
        if (
            error instanceof Prisma.PrismaClientKnownRequestError &&
            error.code === 'P2025'
        ) {
            return { error: 'Project not found.' };
        }
        return {
            error: 'Failed to update project.',
        };
    }
}
export async function deleteProject(projectId: string) {
    await requiredAdmin();
    if (!projectId || typeof projectId !== 'string') {
        return { error: 'Invalid project ID.' };
    }
    try {
        const project = await prisma.project.findUnique({
            where: { id: projectId },
            select: { id: true },
        });
        if (!project) {
            return { error: 'Project not found.' };
        }
        await prisma.project.delete({
            where: { id: project.id },
        });
        updateTag(CACHE_TAGS.home.projects)
        return { success: true };
    } catch (error) {
        console.error('Delete project error:', error);
        if (
            error instanceof Prisma.PrismaClientKnownRequestError &&
            error.code === 'P2025'
        ) {
            return { error: 'Project not found.' };
        }
        return {
            error: 'Failed to delete project.',
        };
    }
}
