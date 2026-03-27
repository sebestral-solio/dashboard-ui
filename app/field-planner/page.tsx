"use client";

import * as React from "react";
import dynamic from "next/dynamic";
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

// Dynamically import map component to avoid SSR issues with Leaflet
const FieldMap = dynamic(() => import("@/components/field-map"), { 
  ssr: false,
  loading: () => (
    <div className="flex h-full w-full items-center justify-center bg-zinc-950">
      <div className="text-muted-foreground animate-pulse flex flex-col items-center gap-4">
        <RiRoadMapLine className="h-12 w-12 opacity-20" />
        <span className="text-xs uppercase tracking-widest opacity-40">Loading spatial environment...</span>
      </div>
    </div>
  )
});

import { useSection } from "@/components/section-context";

const ALL_INSPECTIONS = [
  // Koramangala S2
  { order: 1, rr: "RR-BENG-1102", name: "Galaxy Apartments", issue: "Critical Bypass", risk: 98, lat: "12.934", lng: "77.610", sectionId: "S2" },
  { order: 2, rr: "RR-BENG-4892", name: "Modern Silk House", issue: "Tariff Misuse", risk: 82, lat: "12.936", lng: "77.612", sectionId: "S2" },
  { order: 3, rr: "RR-BENG-3341", name: "Karnataka Bakery", issue: "Neutral Shift", risk: 74, lat: "12.931", lng: "77.608", sectionId: "S2" },
  
  // Jayanagar J5
  { order: 1, rr: "RR-BENG-2241", name: "Premier Sweets", issue: "Commercial Misuse", risk: 88, lat: "12.925", lng: "77.585", sectionId: "J5" },
  { order: 2, rr: "RR-BENG-5562", name: "Zenith Tech Park", issue: "Bypass Theft", risk: 96, lat: "12.928", lng: "77.589", sectionId: "J5" },

  // Indiranagar I1
  { order: 1, rr: "RR-BENG-7781", name: "Indiranagar Club", issue: "Bypass Theft", risk: 99, lat: "12.978", lng: "77.642", sectionId: "I1" },
  { order: 2, rr: "RR-BENG-8821", name: "Cafe Coffee Day", issue: "Tariff Misuse", risk: 85, lat: "12.972", lng: "77.646", sectionId: "I1" },
];

export default function FieldPlannerPage() {
  const { activeSection } = useSection();
  const inspectionList = ALL_INSPECTIONS.filter(i => i.sectionId === activeSection.id);
  return (
    <div className="flex h-[calc(100vh-60px)] flex-col overflow-hidden">
      <div className="flex items-center justify-between p-8 border-b border-border bg-card/20 shrink-0">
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

        {/* Real Map Area */}
        <div className="flex-1 relative overflow-hidden bg-zinc-950">
          <FieldMap inspections={inspectionList} />

          {/* Persistent Overlays */}
          <div className="absolute top-6 left-6 z-400 pointer-events-none">
             <Card className="px-3 py-1.5 border-border bg-background/60 backdrop-blur-md rounded-full shadow-lg">
                <div className="flex items-center gap-2 text-[10px] font-medium tracking-tight uppercase text-muted-foreground">
                   <div className="h-2 w-2 rounded-full bg-blue-500"></div>
                   {activeSection.name}
                </div>
             </Card>
          </div>
          
          {/* Map Controls */}
          <div className="absolute bottom-6 right-6 flex flex-col gap-2 z-400">
            <Button size="icon" variant="outline" className="bg-background/80 border-border text-foreground hover:bg-background rounded-full h-10 w-10 shadow-lg">
                <RiRoadMapLine className="h-5 w-5" />
            </Button>
            <Button size="icon" variant="outline" className="bg-background/80 border-border text-foreground hover:bg-background rounded-full h-10 w-10 shadow-lg">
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
