"use client";

import * as React from "react";
import {
  RiMapPinLine,
  RiRoadMapLine,
  RiGroupLine,
  RiCheckboxCircleLine,
  RiRouteLine,
} from "@remixicon/react";
import { Card } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";

const inspectionList = [
  {
    order: 1,
    rr: "RR-BENG-1102",
    name: "Galaxy Apartments",
    issue: "Critical Bypass",
    risk: 98,
    lat: "12.934",
    lng: "77.610",
  },
  {
    order: 2,
    rr: "RR-BENG-4892",
    name: "Modern Silk House",
    issue: "Tariff Misuse",
    risk: 82,
    lat: "12.936",
    lng: "77.612",
  },
  {
    order: 3,
    rr: "RR-BENG-3341",
    name: "Karnataka Bakery",
    issue: "Neutral Shift",
    risk: 74,
    lat: "12.931",
    lng: "77.608",
  },
];

export default function FieldPlannerPage() {
  return (
    <div className="flex h-[calc(100vh-0px)] flex-col">
      <div className="flex items-center justify-between p-8 border-b border-border bg-card/20">
        <div>
          <h1 className="text-3xl font-bold tracking-tight text-foreground">Field Planner</h1>
          <p className="text-muted-foreground mt-1">
            Spatial risk mapping and inspection route optimization.
          </p>
        </div>
        <div className="flex gap-3">
          <Button variant="outline" className="border-border bg-card/40 gap-2">
            <RiGroupLine className="h-4 w-4" />
            Assign Team
          </Button>
          <Button className="bg-blue-600 hover:bg-blue-500 text-white gap-2">
            <RiRouteLine className="h-4 w-4" />
            Optimize Route
          </Button>
        </div>
      </div>

      <div className="flex flex-1 overflow-hidden">
        {/* Sidebar / List */}
        <div className="w-80 border-r border-border bg-muted/40 overflow-y-auto p-4 flex flex-col gap-4">
          <div className="flex items-center justify-between mb-2 px-1">
            <h3 className="text-sm font-bold uppercase tracking-widest text-muted-foreground">Scheduled Inspections</h3>
            <Badge className="bg-blue-600/10 dark:bg-blue-500/10 text-blue-600 dark:text-blue-400 border-none">{inspectionList.length}</Badge>
          </div>

          {inspectionList.map((item) => (
            <Card key={item.rr} className="p-4 border-border bg-card/60 transition-all hover:ring-1 hover:ring-blue-600/50 dark:hover:ring-blue-500/50 cursor-pointer group">
              <div className="flex items-start justify-between">
                <div className="flex h-6 w-6 items-center justify-center rounded-full bg-blue-600 dark:bg-blue-500 text-[10px] font-bold text-white">
                  {item.order}
                </div>
                <Badge variant="outline" className={cx(
                  "text-[10px] py-0 px-2",
                  item.risk > 90 ? "border-rose-500/40 text-rose-400 bg-rose-500/10" : "border-amber-500/40 text-amber-400 bg-amber-500/10"
                )}>
                  {item.risk}% Risk
                </Badge>
              </div>
              <div className="mt-3">
                <h4 className="text-sm font-semibold truncate group-hover:text-blue-600 dark:group-hover:text-blue-400 transition-colors uppercase tracking-tight text-foreground">{item.name}</h4>
                <p className="text-xs text-muted-foreground mt-0.5">{item.rr}</p>
                <div className="mt-3 flex items-center gap-2 text-[11px] text-muted-foreground">
                  <RiError className="h-3 w-3 text-amber-500" />
                  {item.issue}
                </div>
              </div>
            </Card>
          ))}
          
          <Button variant="ghost" className="mt-4 border-dashed border border-border text-muted-foreground text-xs py-8 hover:bg-muted">
            + Add Point to Route
          </Button>
        </div>

        {/* Map Placeholder Area */}
        <div className="flex-1 relative bg-zinc-950 dark:bg-black overflow-hidden">
          {/* Mock Map Background */}
          <div className="absolute inset-0 bg-[#030712] flex items-center justify-center pointer-events-none opacity-50">
             <RiRoadMapLine className="h-48 w-48 text-muted-foreground/20" />
             <div className="absolute text-muted-foreground/10 font-mono text-xs uppercase tracking-[1rem] -rotate-45 text-center">Koramangala S2 Grid</div>
          </div>
          
          {/* Pins */}
          {inspectionList.map((item) => (
            <div 
                key={`pin-${item.rr}`}
                className="absolute transform -translate-x-1/2 -translate-y-1/2 group"
                style={{
                    top: `${40 + (item.order * 15)}%`,
                    left: `${30 + (item.order * 20)}%`
                }}
            >
                <div className="relative">
                    <div className="absolute -inset-2 bg-blue-500/20 rounded-full blur-sm animate-pulse" />
                    <RiMapPinLine className={cx(
                        "h-8 w-8",
                        item.risk > 90 ? "text-rose-500" : "text-blue-500"
                    )} />
                    <div className="absolute top-0 right-0 h-2.5 w-2.5 bg-white border-2 border-blue-600 rounded-full" />
                </div>
                
                {/* Mini Tooltip */}
                <div className="absolute bottom-full left-1/2 -translate-x-1/2 mb-2 hidden group-hover:block whitespace-nowrap z-50">
                    <Card className="p-2 border-border bg-popover shadow-xl text-[10px]">
                        <p className="font-bold text-foreground">{item.name}</p>
                        <p className="text-muted-foreground">{item.rr}</p>
                    </Card>
                </div>
            </div>
          ))}

          {/* Map Controls */}
          <div className="absolute bottom-6 right-6 flex flex-col gap-2">
            <Button size="icon" variant="outline" className="bg-background/80 border-border text-foreground rounded-full h-10 w-10">
                <RiRoadMapLine className="h-5 w-5" />
            </Button>
            <Button size="icon" variant="outline" className="bg-background/80 border-border text-foreground rounded-full h-10 w-10">
                <RiCheckboxCircleLine className="h-5 w-5" />
            </Button>
          </div>
        </div>
      </div>
    </div>
  );
}

// Internal cx helper
function cx(...args: (string | boolean | undefined)[]) {
  return args.filter(Boolean).join(" ");
}

function RiError({ className }: { className?: string }) {
    return <div className={className}>⚠</div>;
}
