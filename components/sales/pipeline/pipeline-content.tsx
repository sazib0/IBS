"use client";

import { Card } from "@/components/ui/card";
import { BarChart3, DollarSign, TrendingUp } from "lucide-react";

export function PipelineContent() {
  return (
    <div className="space-y-6">
      <div className="grid gap-4 md:grid-cols-3">
        <Card className="p-6">
          <div className="flex items-center gap-2">
            <DollarSign className="h-4 w-4 text-muted-foreground" />
            <h3 className="text-sm font-medium">Total Pipeline Value</h3>
          </div>
          <p className="text-2xl font-bold mt-2">$1,234,567</p>
          <p className="text-xs text-muted-foreground mt-1">+12.5% from last month</p>
        </Card>
        <Card className="p-6">
          <div className="flex items-center gap-2">
            <BarChart3 className="h-4 w-4 text-muted-foreground" />
            <h3 className="text-sm font-medium">Open Opportunities</h3>
          </div>
          <p className="text-2xl font-bold mt-2">145</p>
          <p className="text-xs text-muted-foreground mt-1">23 closing this month</p>
        </Card>
        <Card className="p-6">
          <div className="flex items-center gap-2">
            <TrendingUp className="h-4 w-4 text-muted-foreground" />
            <h3 className="text-sm font-medium">Win Rate</h3>
          </div>
          <p className="text-2xl font-bold mt-2">68%</p>
          <p className="text-xs text-muted-foreground mt-1">+5% from last quarter</p>
        </Card>
      </div>
    </div>
  );
}