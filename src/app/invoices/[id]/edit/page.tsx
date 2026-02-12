'use client';

import InvoiceForm from '@/components/invoice-form';
import AuthProtected from '@/components/auth-protected';
import AppHeader from '@/components/app-header';
import { getCurrentUser, isAdmin } from '@/lib/storage';
import { useRouter } from 'next/navigation';
import { useEffect, useState } from 'react';

export default function EditInvoicePage({ params }: { params: { id: string } }) {
  const router = useRouter();
  const [canAccess, setCanAccess] = useState(false);

  useEffect(() => {
    const currentUser = getCurrentUser();
    if (isAdmin()) {
      setCanAccess(true);
    } else if (currentUser) {
      setCanAccess(true);
    }
  }, []);

  if (!canAccess) {
    return null;
  }

  return (
    <AuthProtected>
      <InvoiceForm invoiceId={params.id} />
    </AuthProtected>
  );
}
