import { NextResponse } from 'next/server';
import { featureFlags } from '@/config/features';
import { getCurrentSession } from '@/lib/auth/session';

export async function GET() {
  const session = featureFlags.auth
    ? await getCurrentSession()
    : { authenticated: false, user: null };

  return NextResponse.json(
    { success: true, data: session },
    {
      headers: {
        'Cache-Control': 'no-store, no-cache, must-revalidate',
      },
    },
  );
}
