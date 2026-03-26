"use client";

import * as React from "react";
import {
  RiMessage3Line,
  RiTimeLine,
  RiCheckDoubleLine,
  RiCloseCircleLine,
  RiFilePaperLine,
  RiExternalLinkLine,
} from "@remixicon/react";
import { Card } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Progress } from "@/components/ui/progress";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";

const cases = [
  {
    id: "CASE-2024-001",
    rr: "RR-BENG-4892",
    customer: "Modern Silk House",
    status: "Notice Sent",
    delivery: "Read",
    sentDate: "2024-03-20",
    daysLeft: 2,
    penaltyStatus: "Unpaid",
    type: "Tariff Misuse",
  },
  {
    id: "CASE-2024-002",
    rr: "RR-BENG-1102",
    customer: "Galaxy Apartments",
    status: "Under Analysis",
    delivery: "Delivered",
    sentDate: "2024-03-24",
    daysLeft: 6,
    penaltyStatus: "Pending",
    type: "Bypass Theft",
  },
  {
    id: "CASE-2024-003",
    rr: "RR-BENG-9983",
    customer: "Creative Studio Hub",
    status: "Final Warning",
    delivery: "Read",
    sentDate: "2024-03-18",
    daysLeft: 0,
    penaltyStatus: "Unpaid",
    type: "Load Violation",
  },
  {
    id: "CASE-2024-004",
    rr: "RR-BENG-2241",
    customer: "Premier Sweets",
    status: "Resolved",
    delivery: "Read",
    sentDate: "2024-03-15",
    daysLeft: 0,
    penaltyStatus: "Paid",
    type: "Commercial Misuse",
  },
];

export default function ActionTrackerPage() {
  return (
    <div className="flex flex-col gap-8 p-8">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold tracking-tight text-foreground">Action Tracker</h1>
          <p className="text-muted-foreground mt-1">
            Manage notice lifecycles and 7-day enforcement timelines.
          </p>
        </div>
        <div className="flex gap-3">
          <Button className="bg-blue-600 hover:bg-blue-500 text-white gap-2 font-medium shadow-lg shadow-blue-500/20">
            <RiFilePaperLine className="h-4 w-4" />
            Bulk Report
          </Button>
        </div>
      </div>

      <div className="grid gap-6 sm:grid-cols-3">
        <Card className="border-border bg-card/40 p-6 backdrop-blur-sm">
          <div className="flex items-center gap-4">
            <div className="bg-blue-600/10 dark:bg-blue-500/10 p-3 rounded-xl text-blue-600 dark:text-blue-400">
              <RiMessage3Line className="h-6 w-6" />
            </div>
            <div>
              <p className="text-sm font-medium text-muted-foreground uppercase tracking-tight">Active Notices</p>
              <h3 className="text-2xl font-bold text-foreground">12 Cases</h3>
            </div>
          </div>
        </Card>
        <Card className="border-border bg-card/40 p-6 backdrop-blur-sm">
          <div className="flex items-center gap-4">
            <div className="bg-amber-600/10 dark:bg-amber-500/10 p-3 rounded-xl text-amber-600 dark:text-amber-400">
              <RiTimeLine className="h-6 w-6" />
            </div>
            <div>
              <p className="text-sm font-medium text-muted-foreground uppercase tracking-tight">Expiring Soon</p>
              <h3 className="text-2xl font-bold text-foreground">4 Cases</h3>
            </div>
          </div>
        </Card>
        <Card className="border-rose-600/30 dark:border-rose-500/30 bg-card/40 p-6 backdrop-blur-sm ring-1 ring-rose-600/20 dark:ring-rose-500/20">
          <div className="flex items-center gap-4">
            <div className="bg-rose-600/10 dark:bg-rose-500/10 p-3 rounded-xl text-rose-600 dark:text-rose-400">
              <RiCloseCircleLine className="h-6 w-6" />
            </div>
            <div>
              <p className="text-sm font-medium text-muted-foreground uppercase tracking-tight">Ready for Disconnection</p>
              <h3 className="text-2xl font-bold text-foreground">1 Case</h3>
            </div>
          </div>
        </Card>
      </div>

      <Card className="border-border bg-card/40 backdrop-blur-sm overflow-hidden">
        <Table>
          <TableHeader className="border-border bg-muted/40">
            <TableRow className="hover:bg-transparent border-border">
              <TableHead className="text-muted-foreground">Case & RR Number</TableHead>
              <TableHead className="text-muted-foreground">Notice Delivery</TableHead>
              <TableHead className="text-muted-foreground">7-Day Timeline</TableHead>
              <TableHead className="text-muted-foreground">Penalty Status</TableHead>
              <TableHead className="text-muted-foreground text-right">Actions</TableHead>
            </TableRow>
          </TableHeader>
          <TableBody>
            {cases.map((c) => (
              <TableRow key={c.id} className="border-border/50 hover:bg-muted transition-colors group">
                <TableCell>
                  <div className="text-sm font-semibold text-foreground">{c.customer}</div>
                  <div className="flex items-center gap-2 mt-1">
                    <span className="text-xs text-blue-600 dark:text-blue-400 font-medium">{c.id}</span>
                    <span className="text-xs text-muted-foreground/50">•</span>
                    <span className="text-xs text-muted-foreground">{c.rr}</span>
                  </div>
                </TableCell>
                <TableCell>
                  <div className="flex items-center gap-2">
                    {c.delivery === "Read" ? (
                      <RiCheckDoubleLine className="h-4 w-4 text-blue-600 dark:text-blue-400" />
                    ) : (
                      <RiCheckDoubleLine className="h-4 w-4 text-muted-foreground/40" />
                    )}
                    <span className={cx(
                      "text-xs font-medium uppercase tracking-wider",
                      c.delivery === "Read" ? "text-blue-600 dark:text-blue-400" : "text-muted-foreground"
                    )}>
                      {c.delivery}
                    </span>
                  </div>
                  <p className="text-[10px] text-muted-foreground/80 mt-1">WhatsApp Verified</p>
                </TableCell>
                <TableCell className="min-w-[180px]">
                  <div className="flex flex-col gap-2">
                    <div className="flex items-center justify-between text-[10px] uppercase font-bold tracking-widest">
                      <span className={c.daysLeft <= 2 ? "text-rose-600 dark:text-rose-400" : "text-muted-foreground text-sm"}>
                         {c.status === "Resolved" ? "Closed" : `${c.daysLeft} Days Left`}
                      </span>
                      <span className="text-muted-foreground/60">{Math.round(((7 - c.daysLeft) / 7) * 100)}% Elapsed</span>
                    </div>
                    <Progress 
                      value={c.status === "Resolved" ? 100 : ((7 - c.daysLeft) / 7) * 100} 
                      className="h-1.5 bg-muted" 
                      indicatorClassName={
                        c.status === "Resolved" ? "bg-emerald-500" :
                        c.daysLeft <= 2 ? "bg-rose-500 animate-pulse" : "bg-blue-500"
                      }
                    />
                  </div>
                </TableCell>
                <TableCell>
                    <Badge variant="outline" className={cx(
                        "font-normal",
                        c.penaltyStatus === "Paid" ? "border-emerald-500/40 text-emerald-400 bg-emerald-500/10" :
                        c.penaltyStatus === "Unpaid" ? "border-rose-500/40 text-rose-400 bg-rose-500/10" :
                        "border-zinc-700 text-zinc-400"
                    )}>
                        {c.penaltyStatus}
                    </Badge>
                </TableCell>
                <TableCell className="text-right">
                    <div className="flex items-center justify-end gap-2 opacity-0 group-hover:opacity-100 transition-opacity">
                        <Button variant="ghost" size="sm" className="h-8 w-8 p-0 text-muted-foreground hover:text-foreground">
                            <RiExternalLinkLine className="h-4 w-4" />
                        </Button>
                        <Button variant="outline" size="sm" className="h-8 border-border bg-transparent text-xs hover:bg-muted disabled:opacity-30" disabled={c.status === "Resolved"}>
                            {c.daysLeft === 0 && c.penaltyStatus !== "Paid" ? "Initiate Cut" : "Resend"}
                        </Button>
                    </div>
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
