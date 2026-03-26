"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { navigation } from "@/lib/navigation";
import { cx } from "@/lib/utils";
import { ScrollArea } from "@/components/ui/scroll-area";
import { Separator } from "@/components/ui/separator";
import { RiFlashlightLine, RiUserLine } from "@remixicon/react";
import { ThemeToggle } from "@/components/theme-toggle";

export function Sidebar() {
  const pathname = usePathname();

  return (
    <div className="flex h-screen w-64 flex-col border-r border-border bg-card/40 backdrop-blur-xl">
      <div className="flex h-16 items-center justify-between px-6">
        <div className="flex items-center">
          <RiFlashlightLine className="h-6 w-6 text-blue-600 dark:text-blue-500" />
          <span className="ml-3 text-lg font-bold tracking-tight text-foreground">
            BESCOM AI
          </span>
        </div>
        <ThemeToggle />
      </div>

      <ScrollArea className="flex-1 px-3">
        <div className="space-y-1 py-4">
          {navigation.map((item) => {
            const isActive = pathname === item.href;
            return (
              <Link
                key={item.href}
                href={item.href}
                className={cx(
                  "flex items-center gap-3 rounded-lg px-3 py-2 text-sm font-medium transition-all hover:bg-accent/50",
                  isActive
                    ? "bg-blue-600/10 text-blue-600 dark:text-blue-400 shadow-[inset_0_0_0_1px_rgba(59,130,246,0.2)]"
                    : "text-muted-foreground hover:text-foreground"
                )}
              >
                <item.icon className="h-4 w-4" />
                {item.name}
              </Link>
            );
          })}
        </div>
      </ScrollArea>

      <div className="mt-auto p-4">
        <Separator className="mb-4 bg-border" />
        <div className="flex items-center gap-3 px-2 py-1">
          <div className="flex h-8 w-8 items-center justify-center rounded-full bg-blue-600/20 text-blue-600 dark:text-blue-400">
            <RiUserLine className="h-4 w-4" />
          </div>
          <div className="flex flex-col overflow-hidden">
            <span className="truncate text-sm font-medium text-foreground">
              Anil Kumar
            </span>
            <span className="truncate text-xs text-muted-foreground">
              Assistant Engineer (AE)
            </span>
          </div>
        </div>
      </div>
    </div>
  );
}
