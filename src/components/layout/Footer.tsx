import Link from 'next/link';
import type { Route } from 'next';
import { navigationConfig } from '@/config/navigation';
import { siteConfig } from '@/config/site';
import { CookieSettingsButton } from '@/components/common/CookieSettingsButton';
import { Container } from './Container';

export function Footer() {
  return (
    <footer className="border-border bg-background border-t py-10">
      <Container className="grid gap-8 md:grid-cols-3">
        <div className="space-y-2">
          <p className="text-base font-bold">{siteConfig.name}</p>
          <p className="text-muted-foreground text-sm">{siteConfig.description}</p>
        </div>

        {navigationConfig.footerColumns.map((col) => (
          <div key={col.title} className="space-y-3">
            <h3 className="text-sm font-semibold">{col.title}</h3>
            <ul className="text-muted-foreground space-y-2 text-sm">
              {col.links.map((link) => (
                <li key={link.href}>
                  <Link
                    href={link.href as Route}
                    className="hover:text-foreground transition-colors"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        ))}
      </Container>

      <Container className="border-border text-muted-foreground mt-8 flex flex-wrap items-center justify-between gap-4 border-t pt-6 text-xs">
        <span>
          &copy; {siteConfig.legal.copyrightYear} {siteConfig.legal.companyName}. All rights
          reserved.
        </span>
        <CookieSettingsButton />
      </Container>
    </footer>
  );
}
