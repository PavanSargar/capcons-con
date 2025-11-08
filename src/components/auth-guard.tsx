'use client';

import { useAuth } from '@/lib/auth-context';

import LoadingSpinner from './loading-spinner';

interface AuthGuardProps {
  children: React.ReactNode;
  fallback?: React.ReactNode;
  requireAuth?: boolean;
}

export function AuthGuard({
  children,
  fallback = null,
  requireAuth = false,
}: AuthGuardProps) {
  const { isInitialized, isLoggedIn } = useAuth();

  if (!isInitialized) {
    return <LoadingSpinner />;
  }

  if (requireAuth && !isLoggedIn) {
    return <>{fallback}</>;
  }

  return <>{children}</>;
}
