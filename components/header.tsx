"use client";

import { 
  DropdownMenu, 
  DropdownMenuContent, 
  DropdownMenuItem, 
  DropdownMenuTrigger 
} from "@/components/ui/dropdown-menu";
import { RiExpandUpDownLine, RiMapPinLine } from "@remixicon/react";
import { SidebarTrigger } from "@/components/ui/sidebar";
import { useSection } from "@/components/section-context";
import { cn } from "@/lib/utils";

export function Header() {
  const { activeSection, setActiveSection, sections } = useSection();

  return (
    <header className="flex h-14 items-center gap-4 border-b bg-background/50 backdrop-blur px-6 lg:h-[60px] shrink-0 sticky top-0 z-50">
      <SidebarTrigger className="-ml-1" />
      <div className="h-6 w-px bg-border/50" />
      <span className="text-sm font-medium text-muted-foreground mr-auto">
        Analytics Dashboard
      </span>
      
      <DropdownMenu>
        <DropdownMenuTrigger asChild>
          <button className="flex items-center gap-2 rounded-lg border border-border bg-card/40 px-3 py-1.5 transition-all hover:bg-accent/50 outline-none">
            <div className={cn(
              "flex h-5 w-5 items-center justify-center rounded-full bg-blue-600/10 text-blue-600 dark:text-blue-400",
            )}>
              <RiMapPinLine className="h-3 w-3" />
            </div>
            <span className="text-xs font-semibold text-foreground">{activeSection.name}</span>
            <RiExpandUpDownLine className="h-3.5 w-3.5 text-muted-foreground" />
          </button>
        </DropdownMenuTrigger>
        <DropdownMenuContent align="end" className="w-56 border-border bg-popover/90 backdrop-blur-md">
          {sections.map((section) => (
            <DropdownMenuItem 
              key={section.id} 
              className="gap-3 py-2 cursor-pointer focus:bg-blue-600/10"
              onClick={() => setActiveSection(section)}
            >
              <div className={cn(
                "h-2 w-2 rounded-full",
                activeSection.id === section.id ? "bg-blue-500 shadow-[0_0_8px_rgba(59,130,246,0.6)]" : "bg-muted-foreground/30"
              )} />
              <div>
                 <div className="text-sm font-medium">{section.name}</div>
                 <div className="text-[10px] text-muted-foreground uppercase tracking-widest">
                   {activeSection.id === section.id ? "Active Now" : "Switch Section"}
                 </div>
              </div>
            </DropdownMenuItem>
          ))}
        </DropdownMenuContent>
      </DropdownMenu>
    </header>
  );
}
