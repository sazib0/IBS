import { LucideIcon } from "lucide-react";

export interface NavigationItem {
  label: string;
  icon?: LucideIcon;
  href: string;
}

export interface NavigationSection {
  title?: string;
  items: NavigationItem[];
}