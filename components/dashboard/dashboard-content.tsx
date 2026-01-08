"use client";

import { DollarSign, Users, Package, TrendingUp, ShoppingCart, BarChart3, Activity, Target } from "lucide-react";
import { StatCard } from "./stat-card";
import { RevenueChart } from "./revenue-chart";
import { RecentActivity } from "./recent-activity";
import { RecentLeads } from "./recent-leads";

export function DashboardContent() {
  return (
    <div className="space-y-6">
      {/* Stats Grid */}
      <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-4">
        <StatCard
          title="Total Revenue"
          value="$125,450"
          icon={DollarSign}
          trend="up"
          trendValue="12.5%"
        />
        <StatCard
          title="Active Customers"
          value="2,345"
          icon={Users}
          trend="up"
          trendValue="8.2%"
        />
        <StatCard
          title="Pending Orders"
          value="124"
          icon={Package}
          trend="down"
          trendValue="4.1%"
        />
        <StatCard
          title="Total Sales"
          value="845"
          icon={ShoppingCart}
          trend="up"
          trendValue="15.3%"
        />
        <StatCard
          title="Growth Rate"
          value="23.4%"
          icon={TrendingUp}
          trend="up"
          trendValue="5.2%"
        />
        <StatCard
          title="Conversion Rate"
          value="68.2%"
          icon={Target}
          trend="up"
          trendValue="3.1%"
        />
        <StatCard
          title="Active Campaigns"
          value="12"
          icon={BarChart3}
          trend="up"
          trendValue="2"
        />
        <StatCard
          title="Active Users"
          value="1,234"
          icon={Activity}
          trend="up"
          trendValue="18.7%"
        />
      </div>

      {/* Charts and Tables Row */}
      <div className="grid gap-6 lg:grid-cols-2">
        <RevenueChart />
        <RecentLeads />
      </div>

      {/* Recent Activity */}
      <RecentActivity />
    </div>
  );
}