"use client";

import * as React from "react";
import {
  RiBarChartGroupedLine,
  RiCoinLine,
  RiCopperCoinLine,
  RiArrowLeftRightLine,
  RiPulseLine,
} from "@remixicon/react";
import { Card } from "@/components/ui/card";
import {
  BarChart,
  Bar,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
  Cell,
} from "recharts";

const performanceData = [
  { month: "Jan", recovered: 12000, lossRed: 1.2 },
  { month: "Feb", recovered: 18500, lossRed: 1.5 },
  { month: "Mar", recovered: 24200, lossRed: 2.1 },
  { month: "Apr", recovered: 32000, lossRed: 3.4 },
];

const categoryData = [
  { name: "Bypass Theft", value: 450000, color: "#3b82f6" },
  { name: "Tariff Misuse", value: 310000, color: "#10b981" },
  { name: "Load Breach", value: 120000, color: "#f59e0b" },
];

export default function SuccessReportsPage() {
  return (
    <div className="flex flex-col gap-8 p-8">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold tracking-tight text-foreground">Success Reports</h1>
          <p className="text-muted-foreground mt-1">
            Section-level energy recovery and loss reduction achievements.
          </p>
        </div>
      </div>

      <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
        <Card className="border-border bg-card/40 p-6 backdrop-blur-sm shadow-xl shadow-blue-500/5">
          <p className="text-xs font-bold text-muted-foreground uppercase tracking-widest">Units Recovered</p>
          <div className="flex items-end justify-between mt-2">
            <h3 className="text-2xl font-bold text-foreground">82,400 <span className="text-xs text-muted-foreground font-normal">kWh</span></h3>
            <div className="bg-blue-600/10 dark:bg-blue-500/10 p-1.5 rounded-lg text-blue-600 dark:text-blue-400">
              <RiBarChartGroupedLine className="h-4 w-4" />
            </div>
          </div>
          <div className="mt-4 h-1.5 w-full bg-muted rounded-full overflow-hidden">
             <div className="h-full bg-blue-500 w-[72%]" />
          </div>
          <p className="text-[10px] text-muted-foreground mt-2">72% of monthly target achieved</p>
        </Card>

        <Card className="border-border bg-card/40 p-6 backdrop-blur-sm shadow-xl shadow-emerald-500/5">
          <p className="text-xs font-bold text-muted-foreground uppercase tracking-widest">Revenue Realized</p>
          <div className="flex items-end justify-between mt-2">
            <h3 className="text-2xl font-bold text-foreground">₹12.4 Lakh</h3>
            <div className="bg-emerald-600/10 dark:bg-emerald-500/10 p-1.5 rounded-lg text-emerald-600 dark:text-emerald-400">
              <RiCoinLine className="h-4 w-4" />
            </div>
          </div>
          <p className="text-[10px] text-emerald-600 dark:text-emerald-500 mt-2 font-medium">+14.2% vs last month</p>
        </Card>

        <Card className="border-border bg-card/40 p-6 backdrop-blur-sm">
          <p className="text-xs font-bold text-muted-foreground uppercase tracking-widest">Loss Reduced</p>
          <div className="flex items-end justify-between mt-2">
            <h3 className="text-2xl font-bold text-foreground">-3.4%</h3>
            <div className="bg-rose-600/10 dark:bg-rose-500/10 p-1.5 rounded-lg text-rose-600 dark:text-rose-400">
              <RiPulseLine className="h-4 w-4" />
            </div>
          </div>
          <p className="text-[10px] text-muted-foreground mt-2">Improvement in AT&C Loss</p>
        </Card>

        <Card className="border-border bg-card/40 p-6 backdrop-blur-sm">
          <p className="text-xs font-bold text-muted-foreground uppercase tracking-widest">Penalty Compound</p>
          <div className="flex items-end justify-between mt-2">
            <h3 className="text-2xl font-bold text-foreground">₹4.2 Lakh</h3>
            <div className="bg-amber-600/10 dark:bg-amber-500/10 p-1.5 rounded-lg text-amber-600 dark:text-amber-400">
              <RiCopperCoinLine className="h-4 w-4" />
            </div>
          </div>
          <p className="text-[10px] text-muted-foreground mt-2">From Section 126/135</p>
        </Card>
      </div>

      <div className="grid gap-6 lg:grid-cols-2">
        <Card className="border-border bg-card/40 p-6 backdrop-blur-sm">
          <div className="flex items-center justify-between mb-8">
            <h3 className="text-lg font-bold text-foreground">Recovery Trend (kWh)</h3>
            <RiArrowLeftRightLine className="text-muted-foreground/60 h-4 w-4" />
          </div>
          <div className="h-[280px] w-full">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={performanceData}>
                <CartesianGrid strokeDasharray="3 3" stroke="currentColor" className="text-border" vertical={false} />
                <XAxis dataKey="month" stroke="currentColor" className="text-muted-foreground" fontSize={12} tickLine={false} axisLine={false} />
                <YAxis stroke="currentColor" className="text-muted-foreground" fontSize={12} tickLine={false} axisLine={false} />
                <Tooltip 
                    contentStyle={{ backgroundColor: "var(--popover)", border: "1px solid var(--border)", color: "var(--popover-foreground)" }}
                    cursor={{ fill: "currentColor", className: "text-muted/10" }}
                />
                <Bar dataKey="recovered" fill="#3b82f6" radius={[4, 4, 0, 0]} />
              </BarChart>
            </ResponsiveContainer>
          </div>
        </Card>

        <Card className="border-border bg-card/40 p-6 backdrop-blur-sm">
          <h3 className="text-lg font-bold text-foreground mb-6">Source of Recovery</h3>
          <div className="space-y-8 mt-4">
            {categoryData.map((cat) => (
               <div key={cat.name} className="space-y-3">
                    <div className="flex items-center justify-between text-sm">
                        <span className="text-muted-foreground font-medium">{cat.name}</span>
                        <span className="text-foreground font-bold">₹{(cat.value / 100000).toFixed(1)} Lakh</span>
                    </div>
                    <div className="h-2 w-full bg-muted rounded-full overflow-hidden">
                        <div 
                            className="h-full transition-all duration-500" 
                            style={{ 
                                width: `${(cat.value / 880000) * 100}%`,
                                backgroundColor: cat.color 
                            }} 
                        />
                    </div>
               </div>
            ))}
          </div>
          
          <div className="mt-12 p-4 rounded-xl border border-blue-600/20 dark:border-blue-500/20 bg-blue-600/5 dark:bg-blue-500/5">
             <p className="text-xs text-blue-600 dark:text-blue-400 font-semibold tracking-widest uppercase">AE Impact Note</p>
             <p className="text-xs text-muted-foreground leading-relaxed mt-2">
                Section S2 is currently leading in the Division for **Theft Detection Intensity**. Your actions have contributed to a **2.1% reduction** in technical/commercial gaps this quarter.
             </p>
          </div>
        </Card>
      </div>
    </div>
  );
}
