"use client";

import { cn } from "@/lib/utils";
import { Button } from "@/components/ui/button";
import { ScrollArea } from "@/components/ui/scroll-area";
import { navigationItems } from "./items";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { LayoutDashboard } from "lucide-react";

export default function Navigation() {
  const pathname = usePathname();

  const isActive = (href: string) => {
    if (href === "/") {
      return pathname === "/";
    }
    return pathname.startsWith(href);
  };

  return (
    <div className="flex flex-col h-full w-64 bg-background border-r">
      <div className="flex items-center px-6 py-6 border-b">
        <LayoutDashboard className="h-6 w-6" />
        <h1 className="text-xl font-bold ml-2">IBS</h1>
      </div>
      <ScrollArea className="flex-1">
        <div className="px-3 py-4 space-y-6">
          {navigationItems.map((group, groupIndex) => (
            <div key={group.title || `group-${groupIndex}`} className="space-y-1">
              {group.title && (
                <h2 className="mb-2 px-3 text-xs font-semibold tracking-tight text-muted-foreground uppercase">
                  {group.title}
                </h2>
              )}
              <div className="space-y-1">
                {group.items.map((item) => {
                  const active = isActive(item.href);
                  return (
                    <Button
                      key={item.href}
                      asChild
                      variant={active ? "secondary" : "ghost"}
                      className={cn(
                        "w-full justify-start",
                        active && "bg-secondary font-medium"
                      )}
                    >
                      <Link href={item.href}>
                        {item.icon && <item.icon className="mr-2 h-4 w-4" />}
                        {item.label}
                      </Link>
                    </Button>
                  );
                })}
              </div>
            </div>
          ))}
        </div>
      </ScrollArea>
    </div>
  );
}