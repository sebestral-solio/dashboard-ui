"use client";

import * as React from "react";
import { use } from "react";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import {
  RiArrowLeftLine,
  RiInformationLine,
  RiErrorWarningLine,
  RiThunderstormsLine,
  RiFlashlightLine,
  RiHistoryLine,
  RiArrowDownSLine,
} from "@remixicon/react";
import { Card } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import {
  AreaChart,
  Area,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
  Line,
  PieChart,
  Pie,
  Cell,
} from "recharts";
import Link from "next/link";
import { incidents, mockChartData, pieData, COLORS } from "@/lib/mock-data";

export default function IncidentDetailPage({ params }: { params: Promise<{ id: string }> }) {
  const { id } = use(params);
  const incident = incidents.find((i) => i.id === id);

  if (!incident) {
    return (
      <div className="flex flex-col items-center justify-center h-screen gap-4">
        <h1 className="text-2xl font-bold">Incident Not Found</h1>
        <Link href="/incidents">
          <Button variant="outline">Back to Incidents</Button>
        </Link>
      </div>
    );
  }

  return (
    <div className="flex flex-col gap-8 p-8 animate-in fade-in duration-500">
      <div className="flex items-center justify-between">
        <Link href="/incidents">
          <Button variant="ghost" className="gap-2 text-muted-foreground hover:text-foreground">
            <RiArrowLeftLine className="h-4 w-4" />
            Back to Feed
          </Button>
        </Link>
        <div className="flex gap-2">
            <DropdownMenu>
              <DropdownMenuTrigger asChild>
                <Button className="gap-2 bg-blue-600 hover:bg-blue-500 text-white shadow-lg shadow-blue-500/20">
                    Take Action
                    <RiArrowDownSLine className="h-4 w-4" />
                </Button>
              </DropdownMenuTrigger>
              <DropdownMenuContent align="end" className="w-56 border-border bg-popover text-popover-foreground">
                <DropdownMenuLabel>Enforcement Actions</DropdownMenuLabel>
                <DropdownMenuSeparator />
                <DropdownMenuItem className="gap-2 focus:bg-blue-600/10 focus:text-blue-600 dark:focus:text-blue-400 cursor-pointer">
                    <RiFlashlightLine className="h-4 w-4" />
                    Send Section 126 Notice
                </DropdownMenuItem>
                <DropdownMenuItem className="gap-2 focus:bg-blue-600/10 focus:text-blue-600 dark:focus:text-blue-400 cursor-pointer">
                    <RiErrorWarningLine className="h-4 w-4" />
                    Request Physical Inspection
                </DropdownMenuItem>
                <DropdownMenuSeparator />
                <DropdownMenuItem className="gap-2 focus:bg-muted cursor-pointer">
                    Case History
                </DropdownMenuItem>
                <DropdownMenuItem className="gap-2 focus:bg-muted cursor-pointer">
                    Export Forensics (PDF)
                </DropdownMenuItem>
              </DropdownMenuContent>
            </DropdownMenu>
        </div>
      </div>

      <div className="flex flex-col md:flex-row md:items-end justify-between gap-6">
        <div>
          <div className="flex items-center gap-3 mb-4">
            <Badge variant="outline" className="text-rose-600 dark:text-rose-400 border-rose-600/30 dark:border-rose-400/30 bg-rose-600/10 dark:bg-rose-400/10">
              {incident.severity} Investigation
            </Badge>
            <span className="text-sm font-mono text-muted-foreground">{incident.id}</span>
          </div>
          <h1 className="text-4xl font-bold tracking-tight text-foreground">{incident.customer}</h1>
          <p className="text-muted-foreground mt-2 text-lg">
             Meter forensics and load pattern analysis for <span className="text-foreground font-semibold uppercase">{incident.type}</span> identification.
          </p>
        </div>
        <div className="flex flex-col items-end gap-1">
            <span className="text-xs text-muted-foreground uppercase font-bold tracking-widest">Revenue at Risk</span>
            <span className="text-4xl font-black text-rose-600 dark:text-rose-500 leading-none">{incident.loss}</span>
        </div>
      </div>

      <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
        <Card className="border-border bg-card/40 p-6 backdrop-blur-sm">
          <p className="text-xs text-muted-foreground font-medium uppercase tracking-wider">Sanctioned Load</p>
          <p className="text-2xl font-bold mt-2 text-foreground">{incident.sanctioned}</p>
        </Card>
        <Card className="border-border bg-card/40 p-6 backdrop-blur-sm">
          <p className="text-xs text-muted-foreground font-medium uppercase tracking-wider">Observed Max Demand</p>
          <p className="text-2xl font-bold mt-2 text-foreground">{incident.demand}</p>
        </Card>
        <Card className="border-border bg-card/40 p-6 backdrop-blur-sm ring-1 ring-rose-600/20 dark:ring-rose-400/20">
          <p className="text-xs text-muted-foreground font-medium uppercase tracking-wider">Contractual Breach</p>
          <p className="text-2xl font-bold mt-2 text-rose-600 dark:text-rose-400">
            {parseFloat(incident.demand) > parseFloat(incident.sanctioned) ? 
              `+${(parseFloat(incident.demand) - parseFloat(incident.sanctioned)).toFixed(1)} kW` : "0.0 kW"}
          </p>
        </Card>
        <Card className="border-border bg-card/40 p-6 backdrop-blur-sm ring-1 ring-emerald-600/20 dark:ring-emerald-400/20">
          <p className="text-xs text-muted-foreground font-medium uppercase tracking-wider">Projected Penalty</p>
          <p className="text-2xl font-bold mt-2 text-emerald-600 dark:text-emerald-400">₹44,200</p>
        </Card>
      </div>

      <Tabs defaultValue="forensics" className="w-full">
        <TabsList className="bg-muted/50 border border-border p-1 mb-6">
          <TabsTrigger value="forensics" className="data-[state=active]:bg-background">Meter Forensics</TabsTrigger>
          <TabsTrigger value="parameters" className="data-[state=active]:bg-background">Live Parameters</TabsTrigger>
          <TabsTrigger value="events" className="data-[state=active]:bg-background">Event Log</TabsTrigger>
        </TabsList>
        
        <TabsContent value="forensics" className="space-y-6">
          <Card className="border-border bg-card/40 p-8">
            <h4 className="text-lg font-semibold mb-8 flex items-center gap-3">
              <RiThunderstormsLine className="text-blue-600 dark:text-blue-400 h-6 w-6" />
              Load Curve Comparison (Current vs 3M Baseline)
            </h4>
            <div className="h-[400px] w-full">
              <ResponsiveContainer width="100%" height="100%">
                <AreaChart data={mockChartData}>
                  <defs>
                    <linearGradient id="colorCurrent" x1="0" y1="0" x2="0" y2="1">
                      <stop offset="5%" stopColor="#3b82f6" stopOpacity={0.1}/>
                      <stop offset="95%" stopColor="#3b82f6" stopOpacity={0}/>
                    </linearGradient>
                  </defs>
                  <CartesianGrid strokeDasharray="3 3" stroke="currentColor" className="text-border" vertical={false} />
                  <XAxis dataKey="day" stroke="currentColor" className="text-muted-foreground" fontSize={12} tickLine={false} axisLine={false} />
                  <YAxis stroke="currentColor" className="text-muted-foreground" fontSize={12} tickLine={false} axisLine={false} tickFormatter={(v) => `${v} kW`} />
                  <Tooltip 
                    contentStyle={{ backgroundColor: "var(--popover)", border: "1px solid var(--border)", color: "var(--popover-foreground)" }}
                  />
                  <Area type="monotone" dataKey="current" stroke="#3b82f6" fillOpacity={1} fill="url(#colorCurrent)" strokeWidth={2} />
                  <Line type="monotone" dataKey="baseline" stroke="#475569" strokeDasharray="5 5" dot={false} strokeWidth={1.5} />
                </AreaChart>
              </ResponsiveContainer>
            </div>
          </Card>

          <div className="grid lg:grid-cols-2 gap-6">
            <Card className="border-border bg-card/40 p-8">
              <h4 className="text-sm font-semibold mb-6 text-muted-foreground tracking-wide uppercase">Consumption Churn Analysis</h4>
              <div className="h-[250px] w-full flex items-center justify-center relative">
                <ResponsiveContainer width="100%" height="100%">
                  <PieChart>
                    <Pie
                      data={pieData}
                      cx="50%"
                      cy="50%"
                      innerRadius={80}
                      outerRadius={100}
                      paddingAngle={5}
                      dataKey="value"
                    >
                      {pieData.map((entry, index) => (
                        <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
                      ))}
                    </Pie>
                    <Tooltip />
                  </PieChart>
                </ResponsiveContainer>
                <div className="absolute flex flex-col items-center">
                  <span className="text-4xl font-black text-foreground">85%</span>
                  <span className="text-xs text-muted-foreground uppercase tracking-widest">Commercial</span>
                </div>
              </div>
              <div className="mt-8 grid grid-cols-2 gap-4">
                  <div className="flex items-center gap-2">
                       <div className="h-3 w-3 rounded-sm bg-blue-500" />
                       <span className="text-xs text-muted-foreground">Commercial Load</span>
                  </div>
                  <div className="flex items-center gap-2">
                       <div className="h-3 w-3 rounded-sm bg-zinc-800" />
                       <span className="text-xs text-muted-foreground">Domestic Baseline</span>
                  </div>
              </div>
            </Card>
            
            <Card className="border-border bg-card/40 p-8 flex flex-col justify-center gap-8">
              <div className="flex items-start gap-5">
                <div className="bg-blue-600/10 dark:bg-blue-500/10 p-4 rounded-2xl text-blue-600 dark:text-blue-400 shadow-sm">
                  <RiInformationLine className="h-7 w-7" />
                </div>
                <div>
                  <p className="text-lg font-bold text-foreground">Pattern Match Detected</p>
                  <p className="text-sm text-muted-foreground leading-relaxed mt-1">
                    Residential ID detected with 85% commercial load pattern peaking between 9 AM and 6 PM. High confidence tariff misuse.
                  </p>
                </div>
              </div>
              <div className="flex items-start gap-5">
                <div className="bg-rose-600/10 dark:bg-rose-500/10 p-4 rounded-2xl text-rose-600 dark:text-rose-400 shadow-sm">
                  <RiErrorWarningLine className="h-7 w-7" />
                </div>
                <div>
                  <p className="text-lg font-bold text-foreground">Phase Anomaly (Bypass)</p>
                  <p className="text-sm text-muted-foreground leading-relaxed mt-1">
                    Current I1 differs from neutral return by 2.4A. Suspected earth-loop bypass or neutral disconnect.
                  </p>
                </div>
              </div>
            </Card>
          </div>
        </TabsContent>

        <TabsContent value="parameters">
          <Card className="border-border bg-card/40 p-12 text-center">
              <RiHistoryLine className="h-12 w-12 text-muted-foreground/20 mx-auto mb-4" />
              <p className="text-lg text-muted-foreground">Real-time meter parameters stream will be connected here.</p>
          </Card>
        </TabsContent>
      </Tabs>

      {/* Actions moved to Header Dropdown */}
    </div>
  );
}
