import { auth } from '@/auth';
import { redirect } from 'next/navigation';

export async function requiredAdmin() {
    const session = await auth();
    if (!session?.user) redirect('/sign-in');
    const adminEmail = process.env.ADMIN_EMAIL;
    if (!adminEmail || session.user.email !== adminEmail) {
        redirect('/unauthorized');
    }
}