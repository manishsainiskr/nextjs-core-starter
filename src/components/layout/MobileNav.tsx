'use client';

import { useState } from 'react';
import Link from 'next/link';
import type { Route } from 'next';
import { Menu, X } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { navigationConfig, type NavItem } from '@/config/navigation';

export interface MobileNavProps {
  items?: readonly NavItem[];
}

export function MobileNav({ items = navigationConfig.mainNav }: MobileNavProps) {
  const [open, setOpen] = useState(false);

  return (
    <div className="md:hidden">
      <Button
        variant="ghost"
        size="icon"
        aria-label={open ? 'Close menu' : 'Open menu'}
        aria-expanded={open}
        onClick={() => setOpen((prev) => !prev)}
      >
        {open ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
      </Button>

      {open ? (
        <div className="border-border bg-background fixed inset-x-0 top-16 z-40 border-b p-4 shadow-md">
          <nav aria-label="Mobile navigation" className="flex flex-col gap-3">
            {items.map((item) => (
              <Link
                key={item.href}
                href={item.href as Route}
                onClick={() => setOpen(false)}
                className="text-foreground hover:bg-accent rounded-md px-3 py-2 text-sm font-medium"
              >
                {item.label}
              </Link>
            ))}
          </nav>
        </div>
      ) : null}
    </div>
  );
}
