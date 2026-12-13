import { AlertMessage } from '@/components/shared/AlertMessage';
import Form from '@/features/auth/components/sign-in/form';
import { AlertCircle } from 'lucide-react';
import { Suspense } from 'react';
interface PageProps {
  searchParams: Promise<{
    success?: string;
    error?: string;
  }>;
}
const Content = async ({ searchParams }: PageProps) => {
  const { error } = await searchParams;
  return (
    <section className="space-y-6 max-w-sm">
      {error === 'Verification' && (
        <AlertMessage
          variant="destructive"
          title="Verification Failed."
          description="Your sign-in link has expired. Please request a new one."
          icon={<AlertCircle className="h-4 w-4" />}
        />
      )}
      <Form />
    </section>
  );
};
export default function Page({ searchParams }: PageProps) {
  return (
    <main>
      <Suspense>
        <Content searchParams={searchParams} />
      </Suspense>
    </main>
  );
}
