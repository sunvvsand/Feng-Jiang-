'use client';

import Link from 'next/link';
import { FileText, Users, LogOut, User, Shield } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { getCurrentUser, isAdmin, logout } from '@/lib/storage';
import { useRouter } from 'next/navigation';

export default function AppHeader() {
  const router = useRouter();
  const user = getCurrentUser();

  const handleLogout = () => {
    logout();
    router.push('/login');
  };

  return (
    <header className="border-b">
      <div className="container mx-auto px-4 py-4 flex items-center justify-between">
        <div className="flex items-center gap-2">
          <Link href="/">
            <div className="flex items-center gap-2 hover:opacity-80 transition-opacity">
              <FileText className="h-6 w-6 text-primary" />
              <h1 className="text-2xl font-bold">发票管理系统</h1>
            </div>
          </Link>
        </div>
        <div className="flex items-center gap-4">
          <div className="flex items-center gap-2 text-sm">
            {isAdmin() ? (
              <Shield className="h-4 w-4 text-purple-600" />
            ) : (
              <User className="h-4 w-4 text-muted-foreground" />
            )}
            <span className="font-medium">{user?.username}</span>
          </div>
          {isAdmin() && (
            <Link href="/admin/users">
              <Button variant="outline" size="sm">
                <Users className="mr-2 h-4 w-4" />
                用户管理
              </Button>
            </Link>
          )}
          <Button variant="ghost" size="sm" onClick={handleLogout}>
            <LogOut className="mr-2 h-4 w-4" />
            登出
          </Button>
        </div>
      </div>
    </header>
  );
}
