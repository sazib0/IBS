"use client";

import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { ArrowRight } from "lucide-react";
import Link from "next/link";

const leads = [
  {
    id: 1,
    company: "Global Industries",
    contact: "John Smith",
    value: "$45,000",
    status: "new",
    source: "Website",
    date: "2 hours ago",
  },
  {
    id: 2,
    company: "Tech Solutions Inc",
    contact: "Sarah Johnson",
    value: "$28,500",
    status: "contacted",
    source: "Referral",
    date: "5 hours ago",
  },
  {
    id: 3,
    company: "Enterprise Solutions",
    contact: "Michael Brown",
    value: "$67,200",
    status: "qualified",
    source: "LinkedIn",
    date: "1 day ago",
  },
  {
    id: 4,
    company: "Digital Partners",
    contact: "Emily Davis",
    value: "$32,000",
    status: "new",
    source: "Email Campaign",
    date: "1 day ago",
  },
  {
    id: 5,
    company: "Mega Corp",
    contact: "David Wilson",
    value: "$89,500",
    status: "qualified",
    source: "Trade Show",
    date: "2 days ago",
  },
];

const statusColors = {
  new: "default",
  contacted: "secondary",
  qualified: "outline",
} as const;

export function RecentLeads() {
  return (
    <Card>
      <CardHeader>
        <div className="flex items-center justify-between">
          <div>
            <CardTitle>Recent Leads</CardTitle>
            <CardDescription>Latest leads from your sales pipeline</CardDescription>
          </div>
          <Button variant="ghost" size="sm" asChild>
            <Link href="/sales/leads">
              View All
              <ArrowRight className="ml-2 h-4 w-4" />
            </Link>
          </Button>
        </div>
      </CardHeader>
      <CardContent>
        <Table>
          <TableHeader>
            <TableRow>
              <TableHead>Company</TableHead>
              <TableHead>Contact</TableHead>
              <TableHead>Value</TableHead>
              <TableHead>Status</TableHead>
              <TableHead>Source</TableHead>
            </TableRow>
          </TableHeader>
          <TableBody>
            {leads.map((lead) => (
              <TableRow key={lead.id}>
                <TableCell className="font-medium">{lead.company}</TableCell>
                <TableCell>{lead.contact}</TableCell>
                <TableCell>{lead.value}</TableCell>
                <TableCell>
                  <Badge variant={statusColors[lead.status]}>
                    {lead.status}
                  </Badge>
                </TableCell>
                <TableCell className="text-muted-foreground">{lead.source}</TableCell>
              </TableRow>
            ))}
          </TableBody>
        </Table>
      </CardContent>
    </Card>
  );
}

