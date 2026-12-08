'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';
import type { Route } from 'next';
import { navigationConfig, type NavItem } from '@/config/navigation';
import { cn } from '@/lib/utils';

export interface NavbarProps {
  items?: readonly NavItem[];
  className?: string;
}

export function Navbar({ items = navigationConfig.mainNav, className }: NavbarProps) {
  const pathname = usePathname();

  return (
    <nav
      aria-label="Main navigation"
      className={cn('hidden items-center gap-6 md:flex', className)}
    >
      {items.map((item) => {
        const isActive = item.href === '/' ? pathname === '/' : pathname.startsWith(item.href);

        return (
          <Link
            key={item.href}
            href={item.href as Route}
            className={cn(
              'hover:text-foreground text-sm font-medium transition-colors',
              isActive ? 'text-foreground' : 'text-muted-foreground',
            )}
          >
            {item.label}
          </Link>
        );
      })}
    </nav>
  );
}
