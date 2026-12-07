"use client";

import { LayoutDashboard, Menu } from "lucide-react";
import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";

interface NavHeaderProps {
  collapsed: boolean;
  onToggle: () => void;
}

export function NavHeader({ collapsed, onToggle }: NavHeaderProps) {
  return (
    <div className={cn(
      "flex h-16 items-center border-b px-4",
      collapsed ? "justify-center" : "justify-between"
    )}>
      <div className={cn("flex items-center gap-2", collapsed && "hidden")}>
        <LayoutDashboard className="h-6 w-6 text-primary" />
        <span className="text-lg font-semibold">IBS</span>
      </div>
      <Button 
        variant="ghost" 
        size="icon"
        onClick={onToggle}
        className="h-8 w-8"
      >
        <Menu className="h-4 w-4" />
      </Button>
    </div>
  );
}