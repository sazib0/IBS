"use client";

import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";
import Link from "next/link";
import { NavigationSection } from "./types";

interface NavSectionProps {
  section: NavigationSection;
  pathname: string;
  collapsed?: boolean;
}

export function NavSection({ section, pathname, collapsed }: NavSectionProps) {
  return (
    <div className="space-y-2">
      {section.title && (
        <h2 
          className={cn(
            "px-2 text-xs font-semibold uppercase tracking-wider text-muted-foreground",
            collapsed && "sr-only"
          )}
        >
          {section.title}
        </h2>
      )}
      <div className="space-y-1">
        {section.items.map((item) => (
          <Button
            key={item.href}
            asChild
            variant={pathname === item.href ? "secondary" : "ghost"}
            className={cn(
              "w-full justify-start",
              pathname === item.href && "bg-secondary",
              collapsed ? "px-2" : "px-4"
            )}
          >
            <Link href={item.href} className="flex items-center gap-2">
              {item.icon && (
                <item.icon className={cn("h-4 w-4", collapsed && "mx-auto")} />
              )}
              {!collapsed && <span>{item.label}</span>}
            </Link>
          </Button>
        ))}
      </div>
    </div>
  );
}