import { LeadsContent } from "@/components/sales/leads/leads-content";

export default function LeadsPage() {
  return (
    <div className="p-8">
      <h1 className="text-3xl font-bold mb-8">Sales Leads</h1>
      <LeadsContent />
    </div>
  );
}