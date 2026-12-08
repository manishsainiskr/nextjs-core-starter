export interface SocialLink {
  name: string;
  href: string;
  ariaLabel: string;
}

export const socialConfig: { links: readonly SocialLink[] } = {
  links: [
    {
      name: 'github',
      href: 'https://github.com',
      ariaLabel: 'GitHub',
    },
    {
      name: 'x',
      href: 'https://x.com',
      ariaLabel: 'X (Twitter)',
    },
    {
      name: 'linkedin',
      href: 'https://linkedin.com',
      ariaLabel: 'LinkedIn',
    },
  ],
};
