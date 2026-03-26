export const incidents = [
  {
    id: "RR-BENG-4892",
    customer: "Modern Silk House",
    type: "Tariff Misuse",
    status: "Detected",
    severity: "High",
    loss: "₹42,000",
    sanctioned: "5.0 kW",
    demand: "8.2 kW",
  },
  {
    id: "RR-BENG-1102",
    customer: "Galaxy Apartments (Gate 1)",
    type: "Bypass Theft",
    status: "Under Analysis",
    severity: "Critical",
    loss: "₹1,12,000",
    sanctioned: "15.0 kW",
    demand: "0.4 kW",
  },
  {
    id: "RR-BENG-9983",
    customer: "Creative Studio Hub",
    type: "Load Violation",
    status: "Notice Sent",
    severity: "Medium",
    loss: "₹12,400",
    sanctioned: "3.0 kW",
    demand: "5.5 kW",
  },
  {
    id: "RR-BENG-2241",
    customer: "Premier Sweets & Condiments",
    type: "Commercial Misuse",
    status: "Detected",
    severity: "High",
    loss: "₹68,500",
    sanctioned: "2.0 kW",
    demand: "6.1 kW",
  },
];

export const mockChartData = [
  { day: "Mon", current: 400, baseline: 420 },
  { day: "Tue", current: 380, baseline: 410 },
  { day: "Wed", current: 150, baseline: 430 }, // Sudden drop
  { day: "Thu", current: 140, baseline: 420 },
  { day: "Fri", current: 160, baseline: 440 },
  { day: "Sat", current: 410, baseline: 450 },
  { day: "Sun", current: 430, baseline: 420 },
];

export const pieData = [
  { name: "Day (Commercial)", value: 85 },
  { name: "Night (Residential)", value: 15 },
];

export const COLORS = ["#3b82f6", "#1e293b"];
