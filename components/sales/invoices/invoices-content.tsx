"use client";

import { Card } from "@/components/ui/card";
import { DollarSign, AlertCircle, CheckCircle2 } from "lucide-react";

export function InvoicesContent() {
  return (
    <div className="space-y-6">
      <div className="grid gap-4 md:grid-cols-3">
        <Card className="p-6">
          <div className="flex items-center gap-2">
            <DollarSign className="h-4 w-4 text-muted-foreground" />
            <h3 className="text-sm font-medium">Total Invoiced</h3>
          </div>
          <p className="text-2xl font-bold mt-2">$845,234</p>
          <p className="text-xs text-muted-foreground mt-1">This month</p>
        </Card>
        <Card className="p-6">
          <div className="flex items-center gap-2">
            <AlertCircle className="h-4 w-4 text-muted-foreground" />
            <h3 className="text-sm font-medium">Overdue</h3>
          </div>
          <p className="text-2xl font-bold mt-2">$12,345</p>
          <p className="text-xs text-muted-foreground mt-1">8 invoices pending</p>
        </Card>
        <Card className="p-6">
          <div className="flex items-center gap-2">
            <CheckCircle2 className="h-4 w-4 text-muted-foreground" />
            <h3 className="text-sm font-medium">Paid</h3>
          </div>
          <p className="text-2xl font-bold mt-2">$832,889</p>
          <p className="text-xs text-muted-foreground mt-1">98.5% collection rate</p>
        </Card>
      </div>
    </div>
  );
}