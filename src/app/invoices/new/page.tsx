'use client';

import InvoiceForm from '@/components/invoice-form';
import AuthProtected from '@/components/auth-protected';
import AppHeader from '@/components/app-header';

export default function NewInvoicePage() {
  return (
    <AuthProtected>
      <InvoiceForm />
    </AuthProtected>
  );
}
