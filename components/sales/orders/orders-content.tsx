"use client";

import { Card } from "@/components/ui/card";
import { Package, Clock, CheckCircle } from "lucide-react";

export function OrdersContent() {
  return (
    <div className="space-y-6">
      <div className="grid gap-4 md:grid-cols-3">
        <Card className="p-6">
          <div className="flex items-center gap-2">
            <Package className="h-4 w-4 text-muted-foreground" />
            <h3 className="text-sm font-medium">Total Orders</h3>
          </div>
          <p className="text-2xl font-bold mt-2">1,234</p>
          <p className="text-xs text-muted-foreground mt-1">+12% from last month</p>
        </Card>
        <Card className="p-6">
          <div className="flex items-center gap-2">
            <Clock className="h-4 w-4 text-muted-foreground" />
            <h3 className="text-sm font-medium">Pending Orders</h3>
          </div>
          <p className="text-2xl font-bold mt-2">45</p>
          <p className="text-xs text-muted-foreground mt-1">8 require attention</p>
        </Card>
        <Card className="p-6">
          <div className="flex items-center gap-2">
            <CheckCircle className="h-4 w-4 text-muted-foreground" />
            <h3 className="text-sm font-medium">Completed Orders</h3>
          </div>
          <p className="text-2xl font-bold mt-2">1,189</p>
          <p className="text-xs text-muted-foreground mt-1">96% completion rate</p>
        </Card>
      </div>
    </div>
  );
}