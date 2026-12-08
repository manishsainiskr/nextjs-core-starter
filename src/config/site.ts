import { appConfig } from './app';

export const siteConfig = {
  name: appConfig.name,
  shortName: appConfig.name,
  description: appConfig.description,
  url: appConfig.url,
  logo: {
    light: '/images/logo-light.svg',
    dark: '/images/logo-dark.svg',
    alt: `${appConfig.name} Logo`,
  },
  favicon: '/icons/favicon.ico',
  ogImage: '/images/og-default.png',
  contact: {
    email: 'contact@example.com',
    supportEmail: 'support@example.com',
    phone: '',
    address: '',
  },
  legal: {
    companyName: appConfig.name,
    copyrightYear: new Date().getFullYear(),
  },
} as const;
