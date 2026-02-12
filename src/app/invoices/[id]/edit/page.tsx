import InvoiceForm from '@/components/invoice-form';

export default function EditInvoicePage({ params }: { params: { id: string } }) {
  return <InvoiceForm invoiceId={params.id} />;
}
