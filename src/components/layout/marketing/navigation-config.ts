export interface NavigationItem {
  label: string;
  href?: string;
  hasDropdown?: boolean;
  mobileHref?: string;
}

export const navigationItems: NavigationItem[] = [
  {
    label: 'Features',
    href: '/feature',
  },
  {
    label: 'Resources',
    hasDropdown: true,
  },
  {
    label: 'Pricing',
    href: '/pricing',
  },
];
