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
import { format } from "date-fns";

const activities = [
  {
    id: 1,
    type: "Order",
    description: "New order #1234 from Acme Corp",
    amount: "$12,450",
    status: "completed",
    date: new Date(2024, 0, 15, 14, 30),
  },
  {
    id: 2,
    type: "Payment",
    description: "Payment received from Tech Solutions",
    amount: "$8,900",
    status: "completed",
    date: new Date(2024, 0, 15, 12, 15),
  },
  {
    id: 3,
    type: "Lead",
    description: "New lead: Global Industries",
    amount: "-",
    status: "pending",
    date: new Date(2024, 0, 15, 10, 45),
  },
  {
    id: 4,
    type: "Invoice",
    description: "Invoice #5678 sent to Digital Partners",
    amount: "$15,200",
    status: "pending",
    date: new Date(2024, 0, 15, 9, 20),
  },
  {
    id: 5,
    type: "Order",
    description: "Order #1235 from Mega Corp",
    amount: "$9,800",
    status: "processing",
    date: new Date(2024, 0, 15, 8, 10),
  },
  {
    id: 6,
    type: "Payment",
    description: "Payment received from Startup Inc",
    amount: "$5,600",
    status: "completed",
    date: new Date(2024, 0, 14, 16, 30),
  },
  {
    id: 7,
    type: "Lead",
    description: "New lead: Enterprise Solutions",
    amount: "-",
    status: "pending",
    date: new Date(2024, 0, 14, 15, 0),
  },
  {
    id: 8,
    type: "Invoice",
    description: "Invoice #5679 paid by Tech Ventures",
    amount: "$22,100",
    status: "completed",
    date: new Date(2024, 0, 14, 13, 45),
  },
];

const statusColors = {
  completed: "default",
  pending: "secondary",
  processing: "outline",
} as const;

export function RecentActivity() {
  return (
    <Card>
      <CardHeader>
        <CardTitle>Recent Activity</CardTitle>
        <CardDescription>Latest transactions and activities across your business</CardDescription>
      </CardHeader>
      <CardContent>
        <Table>
          <TableHeader>
            <TableRow>
              <TableHead>Type</TableHead>
              <TableHead>Description</TableHead>
              <TableHead>Amount</TableHead>
              <TableHead>Status</TableHead>
              <TableHead>Date</TableHead>
            </TableRow>
          </TableHeader>
          <TableBody>
            {activities.map((activity) => (
              <TableRow key={activity.id}>
                <TableCell className="font-medium">{activity.type}</TableCell>
                <TableCell>{activity.description}</TableCell>
                <TableCell>{activity.amount}</TableCell>
                <TableCell>
                  <Badge variant={statusColors[activity.status]}>
                    {activity.status}
                  </Badge>
                </TableCell>
                <TableCell className="text-muted-foreground">
                  {format(activity.date, "MMM d, yyyy h:mm a")}
                </TableCell>
              </TableRow>
            ))}
          </TableBody>
        </Table>
      </CardContent>
    </Card>
  );
}

