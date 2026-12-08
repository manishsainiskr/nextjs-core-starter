import { fireEvent, render, screen } from '@testing-library/react';
import { describe, expect, it, vi } from 'vitest';
import { ThemeSwitcher } from '@/components/common/ThemeSwitcher';

const setThemeMock = vi.fn();

vi.mock('next-themes', () => ({
  useTheme: () => ({
    theme: 'light',
    setTheme: setThemeMock,
  }),
}));

describe('ThemeSwitcher', () => {
  it('cycles theme when clicked', () => {
    render(<ThemeSwitcher />);
    const button = screen.getByRole('button');
    fireEvent.click(button);
    expect(setThemeMock).toHaveBeenCalledWith('dark');
  });
});
