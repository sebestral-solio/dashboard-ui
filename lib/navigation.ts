import {
  RiDashboardLine,
  RiAlertLine,
  RiFileList3Line,
  RiMapPinLine,
  RiBarChartBoxLine,
} from "@remixicon/react";

export const navigation = [
  {
    name: "My Dashboard",
    href: "/dashboard",
    icon: RiDashboardLine,
  },
  {
    name: "Incidents",
    href: "/incidents",
    icon: RiAlertLine,
  },
  {
    name: "Action Tracker",
    href: "/action-tracker",
    icon: RiFileList3Line,
  },
  {
    name: "Field Planner",
    href: "/field-planner",
    icon: RiMapPinLine,
  },
  {
    name: "Success Reports",
    href: "/success-reports",
    icon: RiBarChartBoxLine,
  },
];
