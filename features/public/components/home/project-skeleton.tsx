// project-skeleton.tsx
export default function ProjectSkeleton() {
  return (
    <section
      id="projects"
      className="w-full scroll-mt-20 px-4 py-24 sm:px-6 lg:px-8"
    >
      <div className="mx-auto max-w-7xl">
        <div className="mb-12 h-32 sm:mb-16" />
        <div className="grid auto-rows-[22rem] grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {Array.from({ length: 6 }).map((_, i) => (
            <div
              key={i}
              className={`animate-pulse rounded-3xl bg-muted ${
                i === 0 ? 'sm:col-span-2 lg:row-span-2' : ''
              }`}
            />
          ))}
        </div>
      </div>
    </section>
  );
}
