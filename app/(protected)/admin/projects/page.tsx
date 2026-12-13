import Link from 'next/link';
import { prisma } from '@/lib/prisma';
import { DeleteProjectButton } from '@/features/admin/components/projects/delete-project-button';
import {
  Plus,
  FolderKanban,
  ExternalLink,
  Code,
  CalendarDays,
  ArrowUpRight,
} from 'lucide-react';

const ProjectsPage = async () => {
  const projects = await prisma.project.findMany({
    orderBy: {
      createdAt: 'desc',
    },
  });
  return (
    <div className="space-y-8">
      <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
        <div>
          <h1 className="text-2xl font-bold tracking-tight">Projects</h1>
          <p className="mt-1 text-sm text-muted-foreground">
            Manage and organize your portfolio projects.
          </p>
        </div>

        <Link
          href="/admin/projects/new"
          className="inline-flex h-10 items-center justify-center gap-2 rounded-lg bg-primary px-4 text-sm font-medium text-primary-foreground transition-opacity hover:opacity-90"
        >
          <Plus className="h-4 w-4" />
          Add Project
        </Link>
      </div>

      {/* Stats */}
      <div className="rounded-xl border bg-card p-5 shadow-sm">
        <div className="flex items-center justify-between">
          <p className="text-sm font-medium text-muted-foreground">
            Total Projects
          </p>
          <div className="rounded-lg bg-primary/10 p-2">
            <FolderKanban className="h-5 w-5 text-primary" />
          </div>
        </div>

        <p className="mt-3 text-3xl font-bold">{projects.length}</p>

        <p className="mt-1 text-xs text-muted-foreground">
          Projects in your portfolio
        </p>
      </div>

      {/* Project List */}
      <section className="space-y-4">
        <div>
          <h2 className="text-lg font-semibold">All Projects</h2>
          <p className="text-sm text-muted-foreground">
            A list of all your portfolio projects.
          </p>
        </div>

        <div className="overflow-hidden rounded-xl border bg-card">
          {projects.length === 0 ? (
            <div className="flex flex-col items-center justify-center px-4 py-16 text-center">
              <div className="rounded-full bg-muted p-4">
                <FolderKanban className="h-8 w-8 text-muted-foreground" />
              </div>

              <h3 className="mt-4 font-semibold">No projects yet</h3>

              <p className="mt-1 text-sm text-muted-foreground">
                Get started by adding your first project.
              </p>

              <Link
                href="/admin/projects/new"
                className="mt-5 inline-flex items-center gap-2 rounded-lg bg-primary px-4 py-2 text-sm font-medium text-primary-foreground hover:opacity-90"
              >
                <Plus className="h-4 w-4" />
                Add Project
              </Link>
            </div>
          ) : (
            <>
              {/* Desktop Table */}
              <div className="hidden overflow-x-auto md:block">
                <table className="w-full text-sm">
                  <thead className="border-b bg-muted/40">
                    <tr className="text-left text-muted-foreground">
                      <th className="px-5 py-3 font-medium">Project</th>
                      <th className="px-5 py-3 font-medium">Created</th>
                      <th className="px-5 py-3 font-medium">Links</th>
                      <th className="px-5 py-3 text-right font-medium">
                        Actions
                      </th>
                    </tr>
                  </thead>

                  <tbody className="divide-y">
                    {projects.map((project) => (
                      <tr
                        key={project.id}
                        className="transition-colors hover:bg-muted/30"
                      >
                        <td className="px-5 py-4">
                          <div className="max-w-md">
                            <p className="font-medium">{project.title}</p>
                            <p className="mt-1 line-clamp-1 text-xs text-muted-foreground">
                              {project.description}
                            </p>
                          </div>
                        </td>

                        <td className="whitespace-nowrap px-5 py-4 text-muted-foreground">
                          <div className="flex items-center gap-2">
                            <CalendarDays className="h-4 w-4" />
                            {new Date(project.createdAt).toLocaleDateString(
                              'en-US',
                              {
                                month: 'short',
                                day: 'numeric',
                                year: 'numeric',
                              },
                            )}
                          </div>
                        </td>
                        <td className="px-5 py-4">
                          <div className="flex items-center gap-3">
                            {project.demoUrl && (
                              <a
                                href={project.demoUrl}
                                target="_blank"
                                rel="noopener noreferrer"
                                aria-label="View live demo"
                                className="text-muted-foreground transition-colors hover:text-primary"
                              >
                                <ExternalLink className="h-4 w-4" />
                              </a>
                            )}
                            {project.githubUrl && (
                              <a
                                href={project.githubUrl}
                                target="_blank"
                                rel="noopener noreferrer"
                                aria-label="View GitHub repository"
                                className="text-muted-foreground transition-colors hover:text-primary"
                              >
                                <Code className="h-4 w-4" />
                              </a>
                            )}
                          </div>
                        </td>
                        <td className="px-5 py-4">
                          <div className="flex items-center justify-end gap-2">
                            <Link
                              href={`/admin/projects/${project.id}/edit`}
                              className="inline-flex items-center gap-1 text-sm font-medium text-primary hover:underline"
                            >
                              Edit
                              <ArrowUpRight className="h-4 w-4" />
                            </Link>

                            <DeleteProjectButton projectId={project.id} />
                          </div>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
              <div className="divide-y md:hidden">
                {projects.map((project) => (
                  <div key={project.id} className="space-y-3 p-4">
                    <div>
                      <h3 className="font-medium">{project.title}</h3>
                      <p className="mt-1 line-clamp-2 text-sm text-muted-foreground">
                        {project.description}
                      </p>
                    </div>

                    <div className="flex items-center justify-between">
                      <span className="text-xs text-muted-foreground">
                        {new Date(project.createdAt).toLocaleDateString()}
                      </span>

                      <div className="flex items-center gap-2">
                        <Link
                          href={`/admin/projects/${project.id}/edit`}
                          className="text-sm font-medium text-primary hover:underline"
                        >
                          Edit
                        </Link>

                        <DeleteProjectButton projectId={project.id} />
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </>
          )}
        </div>
      </section>
    </div>
  );
};

export default ProjectsPage;
