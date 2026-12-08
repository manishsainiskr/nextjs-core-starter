import { routes } from './routes';

export interface NavItem {
  label: string;
  href: string;
  external?: boolean;
  requiresAuth?: boolean;
  requiredPermissions?: readonly string[];
  badge?: string;
}

export interface FooterColumn {
  title: string;
  links: readonly NavItem[];
}

export const navigationConfig = {
  mainNav: [
    { label: 'Home', href: routes.public.home },
    { label: 'Components', href: routes.public.showcase },
    { label: 'Dashboard', href: routes.protected.dashboard, requiresAuth: true },
  ] satisfies readonly NavItem[],
  sidebarNav: [
    { label: 'Overview', href: routes.protected.dashboard, requiresAuth: true },
    { label: 'Profile', href: routes.protected.profile, requiresAuth: true },
    { label: 'Settings', href: routes.protected.settings, requiresAuth: true },
  ] satisfies readonly NavItem[],
  footerColumns: [
    {
      title: 'Product',
      links: [
        { label: 'Home', href: routes.public.home },
        { label: 'Components', href: routes.public.showcase },
      ],
    },
    {
      title: 'Legal',
      links: [
        { label: 'Privacy Policy', href: routes.public.privacy },
        { label: 'Terms of Service', href: routes.public.terms },
      ],
    },
  ] satisfies readonly FooterColumn[],
} as const;
