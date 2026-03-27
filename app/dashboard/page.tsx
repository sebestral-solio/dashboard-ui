"use client";

import {
  RiArrowRightUpLine,
  RiArrowRightDownLine,
  RiFlashlightLine,
  RiMoneyRupeeCircleLine,
  RiShieldCheckLine,
  RiAlertLine,
  RiTimeLine,
} from "@remixicon/react";
import { Card } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Progress } from "@/components/ui/progress";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import { useSection } from "@/components/section-context";

const SECTION_DATA: Record<string, {
  kpis: any[],
  incidents: any[],
  progress: { detected: number, process: number, resolved: number },
  description: string
}> = {
  "S2": {
    description: "Assistant Engineer View: Koramangala East - Section S2",
    progress: { detected: 45, process: 12, resolved: 8 },
    kpis: [
      { name: "Total Energy (kWh)", value: "4.21M", change: "+12.3%", trend: "up", icon: RiFlashlightLine },
      { name: "Revenue Realized", value: "₹2.82 Cr", change: "-2.1%", trend: "down", icon: RiMoneyRupeeCircleLine },
      { name: "Loss Mitigation", value: "₹18.4 Lakh", change: "+4.5%", trend: "up", icon: RiShieldCheckLine },
      { name: "Bypass Risk", value: "28 Meters", change: "+2", trend: "down", icon: RiAlertLine },
    ],
    incidents: [
      { id: "RR-BENG-4892", name: "Modern Silk House", type: "Tariff Misuse", severity: "High", loss: "₹42,000" },
      { id: "RR-BENG-1102", name: "Galaxy Apartments (Gate 1)", type: "Bypass Theft", severity: "Critical", loss: "₹1,12,000" },
      { id: "RR-BENG-9983", name: "Creative Studio Hub", type: "Load Violation", severity: "Medium", loss: "₹12,400" },
    ]
  },
  "J5": {
    description: "Assistant Engineer View: Jayanagar South - Section J5",
    progress: { detected: 32, process: 18, resolved: 5 },
    kpis: [
      { name: "Total Energy (kWh)", value: "3.85M", change: "+8.1%", trend: "up", icon: RiFlashlightLine },
      { name: "Revenue Realized", value: "₹1.95 Cr", change: "+3.4%", trend: "up", icon: RiMoneyRupeeCircleLine },
      { name: "Loss Mitigation", value: "₹12.1 Lakh", change: "-1.2%", trend: "down", icon: RiShieldCheckLine },
      { name: "Bypass Risk", value: "15 Meters", change: "-4", trend: "up", icon: RiAlertLine },
    ],
    incidents: [
      { id: "RR-BENG-2241", name: "Premier Sweets", type: "Commercial Misuse", severity: "High", loss: "₹68,500" },
      { id: "RR-BENG-5562", name: "Zenith Tech Park", type: "Bypass Theft", severity: "Critical", loss: "₹2,45,000" },
    ]
  },
  "I1": {
    description: "Assistant Engineer View: Indiranagar - Section I1",
    progress: { detected: 58, process: 24, resolved: 14 },
    kpis: [
      { name: "Total Energy (kWh)", value: "5.12M", change: "+15.6%", trend: "up", icon: RiFlashlightLine },
      { name: "Revenue Realized", value: "₹4.10 Cr", change: "+5.2%", trend: "up", icon: RiMoneyRupeeCircleLine },
      { name: "Loss Mitigation", value: "₹24.8 Lakh", change: "+8.9%", trend: "up", icon: RiShieldCheckLine },
      { name: "Bypass Risk", value: "42 Meters", change: "+8", trend: "down", icon: RiAlertLine },
    ],
    incidents: [
      { id: "RR-BENG-7781", name: "Indiranagar Club", type: "Bypass Theft", severity: "Critical", loss: "₹3,12,000" },
      { id: "RR-BENG-8821", name: "Cafe Coffee Day", type: "Tariff Misuse", severity: "High", loss: "₹18,200" },
      { id: "RR-BENG-9912", name: "Aditi Residency", type: "Neutral Shift", severity: "Medium", loss: "₹9,400" },
    ]
  }
};

export default function DashboardPage() {
  const { activeSection } = useSection();
  const data = SECTION_DATA[activeSection.id] || SECTION_DATA["S2"];

  return (
    <div className="flex flex-col gap-8 p-8">
      {/* Header */}
      <div>
        <h1 className="text-3xl font-bold tracking-tight text-foreground">{activeSection.name} Overview</h1>
        <p className="text-muted-foreground mt-1">
          {data.description}
        </p>
      </div>

      {/* KPI Grid */}
      <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
        {data.kpis.map((kpi) => (
          <Card key={kpi.name} className="relative overflow-hidden border-border bg-card/40 p-6 backdrop-blur-sm">
            <div className="flex items-center justify-between">
              <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-muted">
                <kpi.icon className="h-6 w-6 text-blue-600 dark:text-blue-400" />
              </div>
              <Badge
                variant="secondary"
                className={cx(
                  "flex items-center gap-1 bg-transparent",
                  kpi.trend === "up" ? "text-emerald-600 dark:text-emerald-400" : "text-rose-600 dark:text-rose-400"
                )}
              >
                {kpi.trend === "up" ? (
                  <RiArrowRightUpLine className="h-3 w-3" />
                ) : (
                  <RiArrowRightDownLine className="h-3 w-3" />
                )}
                {kpi.change}
              </Badge>
            </div>
            <div className="mt-4">
              <p className="text-sm font-medium text-muted-foreground">{kpi.name}</p>
              <h3 className="mt-1 text-2xl font-bold text-foreground">
                {kpi.value}
              </h3>
            </div>
          </Card>
        ))}
      </div>

      <div className="grid gap-6 lg:grid-cols-3">
        {/* Section Loss Funnel */}
        <Card className="flex flex-col border-border bg-card/40 p-6 backdrop-blur-sm">
          <h3 className="text-lg font-semibold text-foreground">Section Loss Funnel</h3>
          <p className="text-sm text-muted-foreground mb-6">Revenue protection lifecycle</p>
          
          <div className="space-y-6 flex-1">
            <div className="space-y-2">
              <div className="flex items-center justify-between text-sm">
                <span className="text-muted-foreground">Detected Anomalies</span>
                <span className="font-medium text-foreground">{data.progress.detected} Cases</span>
              </div>
              <Progress value={100} className="h-2 bg-muted" indicatorClassName="bg-blue-500" />
            </div>
            <div className="space-y-2">
              <div className="flex items-center justify-between text-sm">
                <span className="text-muted-foreground">In-Process / Notice Sent</span>
                <span className="font-medium text-foreground">{data.progress.process} Cases</span>
              </div>
              <Progress value={(data.progress.process / data.progress.detected) * 100} className="h-2 bg-muted" indicatorClassName="bg-amber-500" />
            </div>
            <div className="space-y-2">
              <div className="flex items-center justify-between text-sm">
                <span className="text-muted-foreground">Resolved / Recovered</span>
                <span className="font-medium text-foreground">{data.progress.resolved} Cases</span>
              </div>
              <Progress value={(data.progress.resolved / data.progress.detected) * 100} className="h-2 bg-muted" indicatorClassName="bg-emerald-500" />
            </div>
          </div>
        </Card>

        {/* KERC Compliance Timeline */}
        <Card className="col-span-1 border-border bg-card/40 p-6 backdrop-blur-sm lg:col-span-2">
          <div className="flex items-center justify-between mb-6">
            <div>
              <h3 className="text-lg font-semibold text-foreground">Critical Enforcement</h3>
              <p className="text-sm text-muted-foreground">Meters needing immediate AE action</p>
            </div>
            <RiTimeLine className="h-5 w-5 text-rose-500 animate-pulse" />
          </div>

          <Table>
            <TableHeader className="border-border">
              <TableRow className="hover:bg-transparent border-border">
                <TableHead className="text-muted-foreground font-medium">Consumer</TableHead>
                <TableHead className="text-muted-foreground font-medium">Issue Type</TableHead>
                <TableHead className="text-muted-foreground font-medium">Status</TableHead>
                <TableHead className="text-muted-foreground font-medium text-right">Lost Rev.</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {data.incidents.map((incident) => (
                <TableRow key={incident.id} className="border-border/50 hover:bg-muted transition-colors">
                  <TableCell>
                    <div className="font-medium text-foreground">{incident.name}</div>
                    <div className="text-xs text-muted-foreground">{incident.id}</div>
                  </TableCell>
                  <TableCell>
                    <Badge variant="outline" className="border-border text-foreground">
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
                  <TableCell className="text-right font-semibold text-foreground">
                    {incident.loss}
                  </TableCell>
                </TableRow>
              ))}
            </TableBody>
          </Table>
        </Card>
      </div>
    </div>
  );
}

// Internal cx helper for simplicity
function cx(...args: (string | boolean | undefined)[]) {
  return args.filter(Boolean).join(" ");
}
