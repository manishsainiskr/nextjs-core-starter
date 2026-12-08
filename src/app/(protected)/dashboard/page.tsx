import type { Metadata } from 'next';
import { redirect } from 'next/navigation';
import { routes } from '@/config/routes';
import { getCurrentSession } from '@/lib/auth/session';
import { LogoutButton } from './logout-button';

export const metadata: Metadata = {
  title: 'Dashboard',
  robots: { index: false, follow: false },
};

export const dynamic = 'force-dynamic';

export default async function DashboardPage() {
  const session = await getCurrentSession();
  if (!session.authenticated || !session.user) {
    redirect(`${routes.auth.login}?redirect=${encodeURIComponent(routes.protected.dashboard)}`);
  }

  return (
    <main className="mx-auto max-w-5xl space-y-6 px-6 py-10">
      <div className="flex items-center justify-between gap-4">
        <div className="space-y-1">
          <h1 className="text-3xl font-bold tracking-tight">Dashboard</h1>
          <p className="text-muted-foreground text-sm">
            Protected route verified with server-side session retrieval.
          </p>
        </div>
        <LogoutButton />
      </div>
      <div className="border-border bg-card rounded-lg border p-6">
        <p className="text-sm font-medium">
          Signed in as <span className="font-mono">{session.user.email}</span>
        </p>
      </div>
    </main>
  );
}
