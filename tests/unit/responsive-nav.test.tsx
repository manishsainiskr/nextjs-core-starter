import { fireEvent, render, screen } from '@testing-library/react';
import { describe, expect, it } from 'vitest';
import { MobileNav } from '@/components/layout/MobileNav';

describe('Responsive MobileNav', () => {
  it('toggles mobile navigation drawer with aria-expanded', () => {
    render(
      <MobileNav
        items={[
          { label: 'Home', href: '/' },
          { label: 'Showcase', href: '/showcase' },
        ]}
      />,
    );

    const toggleButton = screen.getByRole('button', { name: 'Open menu' });
    expect(toggleButton).toHaveAttribute('aria-expanded', 'false');

    fireEvent.click(toggleButton);
    expect(screen.getByRole('button', { name: 'Close menu' })).toHaveAttribute(
      'aria-expanded',
      'true',
    );
    expect(screen.getByRole('navigation', { name: 'Mobile navigation' })).toBeInTheDocument();
  });
});
