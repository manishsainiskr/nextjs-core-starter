import type { Metadata } from 'next';
import { notFound } from 'next/navigation';
import { appConfig } from '@/config/app';
import ShowcaseClient from './showcase-client';

export const metadata: Metadata = {
  title: 'Component Showcase',
  description: 'Development showcase for reusable UI components.',
  robots: { index: false, follow: false },
};

export default function ShowcasePage() {
  if (appConfig.isProduction) {
    notFound();
  }

  return <ShowcaseClient />;
}
