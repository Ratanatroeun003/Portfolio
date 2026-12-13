export default function Layout({ children }: { children: React.ReactNode }) {
  return (
    <section className="flex min-h-screen items-center justify-center px-4 py-10">
      <main className="w-full max-w-md">{children}</main>
    </section>
  );
}
