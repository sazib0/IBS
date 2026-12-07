"use client";

import { Card } from "@/components/ui/card";
import { Target, Users, PhoneCall } from "lucide-react";

export function LeadsContent() {
  return (
    <div className="space-y-6">
      <div className="grid gap-4 md:grid-cols-3">
        <Card className="p-6">
          <div className="flex items-center gap-2">
            <Target className="h-4 w-4 text-muted-foreground" />
            <h3 className="text-sm font-medium">Total Leads</h3>
          </div>
          <p className="text-2xl font-bold mt-2">2,543</p>
          <p className="text-xs text-muted-foreground mt-1">+85 this week</p>
        </Card>
        <Card className="p-6">
          <div className="flex items-center gap-2">
            <Users className="h-4 w-4 text-muted-foreground" />
            <h3 className="text-sm font-medium">Qualified Leads</h3>
          </div>
          <p className="text-2xl font-bold mt-2">1,428</p>
          <p className="text-xs text-muted-foreground mt-1">56% qualification rate</p>
        </Card>
        <Card className="p-6">
          <div className="flex items-center gap-2">
            <PhoneCall className="h-4 w-4 text-muted-foreground" />
            <h3 className="text-sm font-medium">Follow-ups Required</h3>
          </div>
          <p className="text-2xl font-bold mt-2">326</p>
          <p className="text-xs text-muted-foreground mt-1">Due this week</p>
        </Card>
      </div>
    </div>
  );
}