import Link from 'next/link';
import type { Route } from 'next';
import { siteConfig } from '@/config/site';
import { routes } from '@/config/routes';
import { featureFlags } from '@/config/features';
import { ThemeSwitcher } from '@/components/common/ThemeSwitcher';
import { LanguageSwitcher } from '@/components/common/LanguageSwitcher';
import { Container } from './Container';
import { Navbar } from './Navbar';
import { MobileNav } from './MobileNav';

export function Header() {
  return (
    <header className="border-border bg-background/95 sticky top-0 z-30 border-b backdrop-blur-xs">
      <Container className="flex h-16 items-center justify-between gap-4">
        <div className="flex items-center gap-8">
          <Link
            href={routes.public.home as Route}
            className="text-foreground text-base font-bold tracking-tight"
          >
            {siteConfig.name}
          </Link>
          <Navbar />
        </div>

        <div className="flex items-center gap-2">
          <LanguageSwitcher />
          <ThemeSwitcher />
          {featureFlags.auth ? (
            <Link
              href={routes.auth.login as Route}
              className="border-input bg-background hover:bg-accent hidden h-9 items-center justify-center rounded-md border px-3 text-sm font-medium transition-colors sm:inline-flex"
            >
              Sign in
            </Link>
          ) : null}
          <MobileNav />
        </div>
      </Container>
    </header>
  );
}
