import {
  LayoutDashboard,
  Users,
  LineChart,
  Settings,
  HelpCircle,
  BarChart3,
  Building2,
  Workflow,
  DollarSign,
  Package,
  PuzzlePiece,
  MessageSquareMore,
  FileText,
  ShoppingCart,
  Target,
  Briefcase,
} from "lucide-react";

export const navigationItems = [
  {
    items: [
      {
        label: "Overview",
        icon: LayoutDashboard,
        href: "/",
      },
    ],
  },
  {
    title: "Sales",
    items: [
      {
        label: "Pipeline",
        icon: BarChart3,
        href: "/sales/pipeline",
      },
      {
        label: "Leads",
        icon: Target,
        href: "/sales/leads",
      },
      {
        label: "Orders",
        icon: ShoppingCart,
        href: "/sales/orders",
      },
      {
        label: "Invoices",
        icon: FileText,
        href: "/sales/invoices",
      },
    ],
  },
  {
    title: "Customers",
    items: [
      {
        label: "Directory",
        icon: Users,
        href: "/customers/directory",
      },
      {
        label: "Support",
        icon: MessageSquareMore,
        href: "/customers/support",
      },
    ],
  },
  {
    title: "Operations",
    items: [
      {
        label: "Projects",
        icon: Briefcase,
        href: "/operations/projects",
      },
      {
        label: "Inventory",
        icon: Package,
        href: "/operations/inventory",
      },
      {
        label: "Suppliers",
        icon: Building2,
        href: "/operations/suppliers",
      },
    ],
  },
  {
    title: "Reports",
    items: [
      {
        label: "Analytics",
        icon: LineChart,
        href: "/reports/analytics",
      },
      {
        label: "Finance",
        icon: DollarSign,
        href: "/reports/finance",
      },
    ],
  },
  {
    title: "System",
    items: [
      {
        label: "Settings",
        icon: Settings,
        href: "/settings",
      },
      {
        label: "Integrations",
        icon: PuzzlePiece,
        href: "/integrations",
      },
      {
        label: "Support",
        icon: HelpCircle,
        href: "/support",
      },
    ],
  },
];