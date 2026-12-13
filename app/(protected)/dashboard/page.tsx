import { redirect } from 'next/navigation';
import { requiredAdmin } from '@/lib/auth-helper';

export default async function Page() {
  await requiredAdmin();
  redirect('/admin');
}
