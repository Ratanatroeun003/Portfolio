import Header from '../../components/layout/Header';
import Footer from '@/components/layout/Footer';
export default async function MainLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <div className="w-full min-h-screen">
      <Header />
      <main className="flex-1 max-w-7xl mx-auto">{children}</main>
      <Footer />
    </div>
  );
}
