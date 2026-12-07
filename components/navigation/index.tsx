"use client";

import { useState } from "react";
import { ScrollArea } from "@/components/ui/scroll-area";
import { navigationItems } from "./items";
import { usePathname } from "next/navigation";
import { NavHeader } from "./nav-header";
import { NavSection } from "./nav-section";
import { cn } from "@/lib/utils";

export default function Navigation() {
  const pathname = usePathname();
  const [collapsed, setCollapsed] = useState(false);

  return (
    <div className={cn(
      "flex h-full flex-col bg-card border-r transition-all duration-300",
      collapsed ? "w-16" : "w-64"
    )}>
      <NavHeader 
        collapsed={collapsed} 
        onToggle={() => setCollapsed(!collapsed)} 
      />
      <ScrollArea className="flex-1">
        <div className="space-y-6 py-6">
          {navigationItems.map((section, index) => (
            <NavSection
              key={section.title || `section-${index}`}
              section={section}
              pathname={pathname}
              collapsed={collapsed}
            />
          ))}
        </div>
      </ScrollArea>
    </div>
  );
}