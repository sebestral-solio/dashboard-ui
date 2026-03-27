"use client";

import * as React from "react";
import Link from "next/link";
import {
  RiSearchLine,
  RiFilter3Line,
  RiArrowRightLine,
} from "@remixicon/react";
import { Card } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Badge } from "@/components/ui/badge";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import { Button } from "@/components/ui/button";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuLabel,
  DropdownMenuRadioGroup,
  DropdownMenuRadioItem,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import { incidents } from "@/lib/mock-data";
import { useSection } from "@/components/section-context";

// Shared data moved to @/lib/mock-data

export default function IncidentsPage() {
  const { activeSection } = useSection();
  const [searchTerm, setSearchTerm] = React.useState("");
  const [severityFilter, setSeverityFilter] = React.useState("All");

  const filteredIncidents = incidents.filter((i) => {
    const isInSection = i.sectionId === activeSection.id;
    const matchesSearch =
      i.customer.toLowerCase().includes(searchTerm.toLowerCase()) ||
      i.id.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesSeverity =
      severityFilter === "All" || i.severity === severityFilter;
    return isInSection && matchesSearch && matchesSeverity;
  });

  return (
    <div className="flex flex-col gap-8 p-8">
      <div>
        <h1 className="text-3xl font-bold tracking-tight text-foreground">Incidents Feed</h1>
        <p className="text-muted-foreground mt-1">
          High-risk energy loss detection for your section.
        </p>
      </div>

      <div className="flex items-center justify-between gap-4">
        <div className="relative flex-1 max-w-sm">
          <RiSearchLine className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
          <Input
            placeholder="Search RR Number or Customer..."
            className="pl-9 border-border bg-card/40"
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
          />
        </div>
        <DropdownMenu>
          <DropdownMenuTrigger asChild>
            <Button variant="outline" className="border-border bg-card/40 gap-2 min-w-[120px]">
              <RiFilter3Line className="h-4 w-4" />
              {severityFilter === "All" ? "Filters" : severityFilter}
            </Button>
          </DropdownMenuTrigger>
          <DropdownMenuContent align="end" className="w-56 border-border bg-popover/90 backdrop-blur-md">
            <DropdownMenuLabel>Filter by Severity</DropdownMenuLabel>
            <DropdownMenuSeparator />
            <DropdownMenuRadioGroup value={severityFilter} onValueChange={setSeverityFilter}>
              <DropdownMenuRadioItem value="All" className="focus:bg-blue-600/10">All Levels</DropdownMenuRadioItem>
              <DropdownMenuRadioItem value="Critical" className="text-rose-500 focus:bg-rose-500/10">Critical</DropdownMenuRadioItem>
              <DropdownMenuRadioItem value="High" className="text-amber-500 focus:bg-amber-500/10">High</DropdownMenuRadioItem>
              <DropdownMenuRadioItem value="Medium" className="text-blue-500 focus:bg-blue-500/10">Medium</DropdownMenuRadioItem>
            </DropdownMenuRadioGroup>
          </DropdownMenuContent>
        </DropdownMenu>
      </div>

      <Card className="border-border bg-card/40 backdrop-blur-sm overflow-hidden">
        <Table>
          <TableHeader className="border-border">
            <TableRow className="hover:bg-transparent border-border">
              <TableHead className="text-muted-foreground">Consumer Details</TableHead>
              <TableHead className="text-muted-foreground">Anomaly Type</TableHead>
              <TableHead className="text-muted-foreground">Severity</TableHead>
              <TableHead className="text-muted-foreground">Revenue at Risk</TableHead>
              <TableHead className="text-muted-foreground">Status</TableHead>
              <TableHead className="text-muted-foreground text-right">Action</TableHead>
            </TableRow>
          </TableHeader>
          <TableBody>
            {filteredIncidents.map((incident) => (
              <TableRow key={incident.id} className="border-border/50 hover:bg-muted transition-colors">
                <TableCell>
                  <div className="text-sm font-medium text-foreground">{incident.customer}</div>
                  <div className="text-xs text-muted-foreground">{incident.id}</div>
                </TableCell>
                <TableCell>
                  <Badge variant="outline" className="border-border text-foreground font-normal">
                    {incident.type}
                  </Badge>
                </TableCell>
                <TableCell>
                  <div className="flex items-center gap-2">
                    <div className={cx(
                      "h-1.5 w-1.5 rounded-full",
                      incident.severity === "Critical" ? "bg-rose-500" : 
                      incident.severity === "High" ? "bg-amber-500" : "bg-blue-500"
                    )} />
                    <span className="text-sm text-muted-foreground">{incident.severity}</span>
                  </div>
                </TableCell>
                <TableCell className="font-semibold text-foreground">
                  {incident.loss}
                </TableCell>
                <TableCell>
                  <Badge className={cx(
                    "bg-transparent border-none p-0 text-xs",
                    incident.status === "Detected" ? "text-blue-400" : 
                    incident.status === "Under Analysis" ? "text-amber-400" : "text-emerald-400"
                  )}>
                    {incident.status}
                  </Badge>
                </TableCell>
                <TableCell className="text-right">
                  <Link href={`/incidents/${incident.id}`}>
                    <Button variant="ghost" size="sm" className="text-blue-600 dark:text-blue-400 hover:text-blue-500 dark:hover:text-blue-300 hover:bg-blue-400/10 transition-colors">
                      Investigate <RiArrowRightLine className="ml-2 h-4 w-4" />
                    </Button>
                  </Link>
                </TableCell>
              </TableRow>
            ))}
          </TableBody>
        </Table>
      </Card>
    </div>
  );
}

function cx(...args: (string | boolean | undefined)[]) {
  return args.filter(Boolean).join(" ");
}
