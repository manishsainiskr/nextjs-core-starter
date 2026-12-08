import type { ReactNode } from 'react';
import { Footer, Header } from '@/components/layout';
import { OfflineBanner } from '@/components/feedback';
import { ScrollToTop } from '@/components/common';

export default function PublicLayout({ children }: { children: ReactNode }) {
  return (
    <div className="flex min-h-screen flex-col">
      <OfflineBanner />
      <Header />
      <div className="flex-1">{children}</div>
      <Footer />
      <ScrollToTop />
    </div>
  );
}
