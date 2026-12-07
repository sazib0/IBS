import { InvoicesContent } from "@/components/sales/invoices/invoices-content";

export default function InvoicesPage() {
  return (
    <div className="p-8">
      <h1 className="text-3xl font-bold mb-8">Invoices</h1>
      <InvoicesContent />
    </div>
  );
}