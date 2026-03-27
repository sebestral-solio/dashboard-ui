"use client";

import * as React from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { RiFlashlightLine, RiUserLine } from "@remixicon/react";

import {
  Sidebar,
  SidebarContent,
  SidebarFooter,
  SidebarHeader,
  SidebarMenu,
  SidebarMenuButton,
  SidebarMenuItem,
  SidebarRail,
  useSidebar,
} from "@/components/ui/sidebar";
import { navigation } from "@/lib/navigation";
import { ThemeToggle } from "@/components/theme-toggle";

export function AppSidebar({ ...props }: React.ComponentProps<typeof Sidebar>) {
  const pathname = usePathname();
  const { state } = useSidebar();
  const isCollapsed = state === "collapsed";

  return (
    <Sidebar collapsible="icon" {...props}>
      <SidebarHeader className="h-16 border-b border-sidebar-border bg-sidebar px-4 flex-row items-center justify-between">
        <div className="flex items-center gap-3">
          <div className="flex h-9 w-9 items-center justify-center rounded-lg bg-blue-600 dark:bg-blue-500 text-white shadow-lg">
            <RiFlashlightLine className="h-6 w-6" />
          </div>
          <span className="text-lg font-bold tracking-tight text-sidebar-foreground group-data-[collapsible=icon]:hidden">
            BESCOM AI
          </span>
        </div>
        <div className="group-data-[collapsible=icon]:hidden">
          <ThemeToggle />
        </div>
      </SidebarHeader>

      <SidebarContent className="px-2 py-4">
        <SidebarMenu>
          {navigation.map((item) => {
            const isActive = pathname === item.href;
            return (
              <SidebarMenuItem key={item.href}>
                <SidebarMenuButton
                  asChild
                  isActive={isActive}
                  tooltip={item.name}
                  className="transition-colors"
                >
                  <Link href={item.href}>
                    <item.icon className="h-5 w-5" />
                    <span className="text-[13px]">{item.name}</span>
                  </Link>
                </SidebarMenuButton>
              </SidebarMenuItem>
            );
          })}
        </SidebarMenu>
      </SidebarContent>

      <SidebarFooter className="border-t border-sidebar-border bg-sidebar p-4 mt-auto">
        <SidebarMenu>
          <SidebarMenuItem>
            <SidebarMenuButton
              size="lg"
              className="px-0 group-data-[collapsible=icon]:justify-center"
            >
              <div className="flex h-9 w-9 items-center justify-center rounded-full bg-blue-600/20 text-blue-600 dark:text-blue-400 shrink-0">
                <RiUserLine className="h-5 w-5" />
              </div>
              <div className="flex flex-col ml-3 overflow-hidden text-left group-data-[collapsible=icon]:hidden">
                <span className="truncate text-sm font-medium text-sidebar-foreground">
                  Anil Kumar
                </span>
                <span className="truncate text-xs text-sidebar-foreground/60">
                  Assistant Engineer (AE)
                </span>
              </div>
            </SidebarMenuButton>
          </SidebarMenuItem>
        </SidebarMenu>
      </SidebarFooter>
      <SidebarRail />
    </Sidebar>
  );
}
