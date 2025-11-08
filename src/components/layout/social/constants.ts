import { getImageUrl } from '@/lib';

export const menuItems = [
  { icon: getImageUrl('social/sidebar/home.svg'), label: 'Home', href: '/' },
  {
    icon: getImageUrl('social/sidebar/user.svg'),
    label: 'Profile',
    href: '/profile',
  },
  {
    icon: getImageUrl('social/sidebar/search.svg'),
    label: 'Explore',
    href: '/explore',
  },
  {
    icon: getImageUrl('social/sidebar/bookmark.svg'),
    label: 'Bookmark',
    href: '/bookmark',
  },
  {
    icon: getImageUrl('social/sidebar/share.svg'),
    label: 'Connection',
    href: '/connection',
  },
  {
    icon: getImageUrl('social/sidebar/user-checked.svg'),
    label: 'Get Verified',
    href: '/get-verified',
  },
  {
    icon: getImageUrl('social/sidebar/settings.svg'),
    label: 'Settings',
    href: '/settings',
  },
  {
    icon: getImageUrl('social/sidebar/business.svg'),
    label: 'Business',
    href: '/business',
  },
  { icon: getImageUrl('social/sidebar/job.svg'), label: 'Job', href: '/job' },
  {
    icon: getImageUrl('social/sidebar/capcons-pro.svg'),
    label: 'Capcons Pro',
    href: '/capcons-pro',
  },
  {
    icon: getImageUrl('social/sidebar/marketplace.svg'),
    label: 'Marketplace',
    href: '/marketplace',
  },
];
