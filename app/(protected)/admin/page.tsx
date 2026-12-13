import Link from 'next/link';
import { prisma } from '@/lib/prisma';
import {
  FolderKanban,
  ArrowUpRight,
  CalendarDays,
  Plus,
  BriefcaseBusiness,
} from 'lucide-react';
const DashboardPage = async () => {
  const [totalProjects, recentProjects] = await Promise.all([
    prisma.project.count(),
    prisma.project.findMany({
      orderBy: {
        createdAt: 'desc',
      },
      take: 5,
    }),
  ]);
  return (
    <div className="space-y-8">
      <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
        <div>
          <h1 className="text-2xl font-bold tracking-tight">Dashboard</h1>
          <p className="mt-1 text-sm text-muted-foreground">
            Welcome back! Here&apos;s an overview of your portfolio.
          </p>
        </div>
        <Link
          href="/admin/projects"
          className="inline-flex h-10 items-center justify-center gap-2 rounded-lg bg-primary px-4 text-sm font-medium text-primary-foreground transition-opacity hover:opacity-90"
        >
          <Plus className="h-4 w-4" />
          Manage Projects
        </Link>
      </div>
      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
        <div className="rounded-xl border bg-card p-5 shadow-sm">
          <div className="flex items-center justify-between">
            <p className="text-sm font-medium text-muted-foreground">
              Total Projects
            </p>

            <div className="rounded-lg bg-primary/10 p-2">
              <FolderKanban className="h-5 w-5 text-primary" />
            </div>
          </div>

          <div className="mt-4">
            <h2 className="text-3xl font-bold tracking-tight">
              {totalProjects}
            </h2>
            <p className="mt-1 text-xs text-muted-foreground">
              Projects in your portfolio
            </p>
          </div>
        </div>
      </div>
      <section className="space-y-4">
        <div className="flex items-center justify-between">
          <div>
            <h2 className="text-lg font-semibold tracking-tight">
              Recent Projects
            </h2>
            <p className="text-sm text-muted-foreground">
              Your latest portfolio projects.
            </p>
          </div>
          <Link
            href="/admin/projects"
            className="flex items-center gap-1 text-sm font-medium text-primary hover:underline"
          >
            View all
            <ArrowUpRight className="h-4 w-4" />
          </Link>
        </div>
        <div className="overflow-hidden rounded-xl border bg-card">
          {recentProjects.length === 0 ? (
            <div className="flex flex-col items-center justify-center px-4 py-12 text-center">
              <div className="rounded-full bg-muted p-4">
                <BriefcaseBusiness className="h-7 w-7 text-muted-foreground" />
              </div>
              <h3 className="mt-4 font-semibold">No projects yet</h3>
              <p className="mt-1 text-sm text-muted-foreground">
                Start by adding your first portfolio project.
              </p>
              <Link
                href="/admin/projects"
                className="mt-4 inline-flex items-center gap-2 rounded-lg bg-primary px-4 py-2 text-sm font-medium text-primary-foreground hover:opacity-90"
              >
                <Plus className="h-4 w-4" />
                Add Project
              </Link>
            </div>
          ) : (
            <div className="divide-y">
              {recentProjects.map((project) => (
                <div
                  key={project.id}
                  className="flex flex-col gap-3 p-4 transition-colors hover:bg-muted/40 sm:flex-row sm:items-center sm:justify-between"
                >
                  <div className="flex min-w-0 items-start gap-3">
                    <div className="rounded-lg bg-primary/10 p-2.5">
                      <FolderKanban className="h-5 w-5 text-primary" />
                    </div>

                    <div className="min-w-0">
                      <h3 className="truncate font-medium">{project.title}</h3>

                      <p className="mt-1 line-clamp-2 text-sm text-muted-foreground">
                        {project.description}
                      </p>
                    </div>
                  </div>

                  <div className="flex shrink-0 items-center gap-2 text-xs text-muted-foreground sm:ml-4">
                    <CalendarDays className="h-4 w-4" />

                    {new Date(project.createdAt).toLocaleDateString('en-US', {
                      month: 'short',
                      day: 'numeric',
                      year: 'numeric',
                    })}
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>
      </section>
    </div>
  );
};

export default DashboardPage;
