import {
  Users,
  UserCheck,
  UserX,
  CalendarClock,
} from "lucide-react";

import StatCard from "./StatCard";

const DashboardStats = ({ overview }) => {
  const stats = [
    {
      title: "Total Employees",
      value: overview.totalEmployees,
      icon: Users,
      variant: "primary",
    },
    {
      title: "Active Employees",
      value: overview.activeEmployees,
      icon: UserCheck,
      variant: "success",
    },
    {
      title: "Inactive Employees",
      value: overview.inactiveEmployees,
      icon: UserX,
      variant: "danger",
    },
    {
      title: "On Leave",
      value: overview.onLeaveEmployees,
      icon: CalendarClock,
      variant: "warning",
    },
  ];

  return (
    <div className="grid min-w-0 grid-cols-1 gap-3 sm:grid-cols-2 sm:gap-4 xl:grid-cols-4">
      {stats.map((stat) => (
        <StatCard
          key={stat.title}
          {...stat}
          value={stat.value.toLocaleString("en-IN")}
        />
      ))}
    </div>
  );
};

export default DashboardStats;