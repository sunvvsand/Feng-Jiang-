'use client';

import { useEffect } from 'react';
import { useRouter } from 'next/navigation';
import { isAuthenticated, getCurrentUser, isAdmin } from '@/lib/storage';

interface AuthProtectedProps {
  children: React.ReactNode;
  requireAdmin?: boolean;
}

export default function AuthProtected({ children, requireAdmin = false }: AuthProtectedProps) {
  const router = useRouter();

  useEffect(() => {
    if (!isAuthenticated()) {
      router.push('/login');
      return;
    }

    if (requireAdmin && !isAdmin()) {
      router.push('/');
      return;
    }
  }, [router, requireAdmin]);

  if (!isAuthenticated()) {
    return null;
  }

  if (requireAdmin && !isAdmin()) {
    return null;
  }

  return <>{children}</>;
}
