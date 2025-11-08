'use client';

import React, { useEffect } from 'react';

import dynamic from 'next/dynamic';
import { usePathname, useRouter } from 'next/navigation';

import LoadingSpinner from '@/components/loading-spinner';
import { ThemeProvider } from '@/components/theme-provider';

import { useAuth } from '@/lib/auth-context';

const CircleHome = dynamic(
  () => import('@/app/(circle)/circle/[slug]/circle-home'),
  {
    ssr: false,
  }
);

const SocialHomePage = dynamic(() => import('@/app/(social)/social-home'), {
  ssr: false,
});

const Footer = dynamic(() => import('./marketing/footer'), {
  ssr: false,
});

const Navbar = dynamic(() => import('./marketing/navbar'), {
  ssr: false,
});

const SocialLayout = dynamic(() => import('./social/social-layout'), {
  ssr: false,
});

interface ConditionalLayoutProps {
  children: React.ReactNode;
}

export default function ConditionalLayout({
  children,
}: ConditionalLayoutProps) {
  const { userState, circle, circleState, isInitialized } = useAuth();
  const pathname = usePathname();
  const router = useRouter();

  const authRoutes = [
    '/login',
    '/signup',
    '/forgot-password',
    '/reset-password',
  ];
  useEffect(() => {
    if (userState === 'logged_in' && authRoutes.includes(pathname)) {
      router.push('/');
    }
  }, [router, userState, pathname]);

  if (!isInitialized) {
    return (
      <div className="flex min-h-screen items-center justify-center">
        <LoadingSpinner />
      </div>
    );
  }

  if (userState === 'logged_in' && authRoutes.includes(pathname)) {
    return (
      <div className="flex min-h-screen items-center justify-center">
        <LoadingSpinner />
      </div>
    );
  }

  if (pathname.includes('/circle/')) {
    return <div className="circle-layout">{children}</div>;
  }

  if (circleState === 'in_circle' && circle) {
    const isLoggedIn = userState === 'logged_in';
    return (
      <div className="circle-layout" data-circle={circle.name}>
        {<CircleHome isLoggedIn={isLoggedIn} />}
      </div>
    );
  }

  if (userState === 'logged_in') {
    const isHomePage = pathname === '/';
    return (
      <ThemeProvider
        attribute="class"
        defaultTheme="light"
        enableSystem={false}
        disableTransitionOnChange={false}
        storageKey="social-theme"
      >
        <SocialLayout>
          {isHomePage ? <SocialHomePage /> : children}
        </SocialLayout>
      </ThemeProvider>
    );
  }

  const solidNavbarRoutes = ['/blogs', '/events', '/career', '/contact-us'];

  // Default: not logged in - show marketing content and other auth screens
  return (
    <div className="marketing-layout">
      <Navbar
        variant={
          solidNavbarRoutes.includes(pathname) ? 'regular' : 'transparent'
        }
      />
      {children}
      <Footer />
    </div>
  );
}
