'use client';

import { useTransition } from 'react';
import { useForm, useWatch } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { useRouter } from 'next/navigation';
import Link from 'next/link';
import { toast } from 'sonner';
import { ArrowLeft, Loader2, Save } from 'lucide-react';

import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Textarea } from '@/components/ui/textarea';
import { Checkbox } from '@/components/ui/checkbox';
import { Label } from '@/components/ui/label';

import {
  projectSchema,
  type ProjectInput,
} from '@/features/admin/schemas/project';

import { updateProject } from '@/features/admin/actions/project';

type ProjectData = {
  id: string;
  title: string;
  description: string;
  imageUrl: string | null;
  githubUrl: string | null;
  demoUrl: string | null;
  technologies: string;
  featured: boolean;
};

interface EditProjectFormProps {
  project: ProjectData;
}

export function EditProjectForm({ project }: EditProjectFormProps) {
  const router = useRouter();
  const [isPending, startTransition] = useTransition();

  const form = useForm<ProjectInput>({
    resolver: zodResolver(projectSchema),
    defaultValues: {
      title: project.title,
      description: project.description,
      imageUrl: project.imageUrl ?? '',
      githubUrl: project.githubUrl ?? '',
      demoUrl: project.demoUrl ?? '',
      technologies: project.technologies,
      featured: project.featured,
    },
  });
  const featured = useWatch({
    control: form.control,
    name: 'featured',
  });

  function onSubmit(values: ProjectInput) {
    startTransition(async () => {
      try {
        const result = await updateProject(project.id, values);

        if (result?.error) {
          toast.error(result.error);
          return;
        }

        toast.success('Project updated successfully.');

        router.push('/admin/projects');
        router.refresh();
      } catch (error) {
        console.error('Update project error:', error);
        toast.error('Something went wrong. Please try again.');
      }
    });
  }

  return (
    <div className="mx-auto max-w-3xl space-y-8">
      {/* Header */}
      <div className="flex items-center gap-4">
        <Button variant="outline" size="icon" asChild>
          <Link href="/admin/projects">
            <ArrowLeft className="h-4 w-4" />
          </Link>
        </Button>

        <div>
          <h1 className="text-2xl font-bold tracking-tight">Edit Project</h1>
          <p className="text-sm text-muted-foreground">
            Update your project information.
          </p>
        </div>
      </div>

      {/* Form */}
      <form
        onSubmit={form.handleSubmit(onSubmit)}
        className="space-y-6 rounded-xl border bg-card p-6"
      >
        {/* Title */}
        <div className="space-y-2">
          <Label htmlFor="title">Project Title *</Label>

          <Input
            id="title"
            placeholder="Enter project title"
            {...form.register('title')}
            disabled={isPending}
          />

          {form.formState.errors.title && (
            <p className="text-sm text-destructive">
              {form.formState.errors.title.message}
            </p>
          )}
        </div>

        {/* Description */}
        <div className="space-y-2">
          <Label htmlFor="description">Description *</Label>

          <Textarea
            id="description"
            placeholder="Describe your project..."
            rows={5}
            {...form.register('description')}
            disabled={isPending}
          />

          {form.formState.errors.description && (
            <p className="text-sm text-destructive">
              {form.formState.errors.description.message}
            </p>
          )}
        </div>

        {/* Image URL */}
        <div className="space-y-2">
          <Label htmlFor="imageUrl">Image URL (Optional)</Label>

          <Input
            id="imageUrl"
            type="url"
            placeholder="https://example.com/image.png"
            {...form.register('imageUrl')}
            disabled={isPending}
          />

          {form.formState.errors.imageUrl && (
            <p className="text-sm text-destructive">
              {form.formState.errors.imageUrl.message}
            </p>
          )}
        </div>

        {/* Technologies */}
        <div className="space-y-2">
          <Label htmlFor="technologies">Technologies *</Label>

          <Input
            id="technologies"
            placeholder="Next.js, TypeScript, Prisma"
            {...form.register('technologies')}
            disabled={isPending}
          />

          {form.formState.errors.technologies && (
            <p className="text-sm text-destructive">
              {form.formState.errors.technologies.message}
            </p>
          )}

          <p className="text-xs text-muted-foreground">
            Separate technologies with commas.
          </p>
        </div>

        {/* GitHub URL */}
        <div className="space-y-2">
          <Label htmlFor="githubUrl">GitHub URL (Optional)</Label>

          <Input
            id="githubUrl"
            type="url"
            placeholder="https://github.com/username/project"
            {...form.register('githubUrl')}
            disabled={isPending}
          />

          {form.formState.errors.githubUrl && (
            <p className="text-sm text-destructive">
              {form.formState.errors.githubUrl.message}
            </p>
          )}
        </div>

        {/* Demo URL */}
        <div className="space-y-2">
          <Label htmlFor="demoUrl">Live Demo URL (Optional)</Label>

          <Input
            id="demoUrl"
            type="url"
            placeholder="https://your-project.vercel.app"
            {...form.register('demoUrl')}
            disabled={isPending}
          />

          {form.formState.errors.demoUrl && (
            <p className="text-sm text-destructive">
              {form.formState.errors.demoUrl.message}
            </p>
          )}
        </div>

        {/* Featured */}
        <div className="flex items-start gap-3 rounded-lg border p-4">
          <Checkbox
            id="featured"
            checked={featured}
            onCheckedChange={(checked) => {
              form.setValue('featured', checked === true, {
                shouldDirty: true,
                shouldValidate: true,
              });
            }}
            disabled={isPending}
          />

          <div className="space-y-1">
            <Label htmlFor="featured" className="cursor-pointer">
              Featured Project
            </Label>

            <p className="text-sm text-muted-foreground">
              Highlight this project on your portfolio homepage.
            </p>
          </div>
        </div>

        {/* Actions */}
        <div className="flex justify-end gap-3 border-t pt-6">
          <Button variant="outline" asChild disabled={isPending}>
            <Link href="/admin/projects">Cancel</Link>
          </Button>

          <Button type="submit" disabled={isPending}>
            {isPending ? (
              <Loader2 className="mr-2 h-4 w-4 animate-spin" />
            ) : (
              <Save className="mr-2 h-4 w-4" />
            )}

            {isPending ? 'Saving...' : 'Save Changes'}
          </Button>
        </div>
      </form>
    </div>
  );
}
