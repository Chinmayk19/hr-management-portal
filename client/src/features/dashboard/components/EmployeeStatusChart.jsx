import {
  PieChart,
  Pie,
  Cell,
  Tooltip,
  ResponsiveContainer,
} from "recharts";

import Card from "../../../components/ui/Card";

const EmployeeStatusChart = ({ overview }) => {
  const data = [
    {
      name: "Active",
      value: overview.activeEmployees,
      color: "#16a34a",
    },
    {
      name: "Inactive",
      value: overview.inactiveEmployees,
      color: "#dc2626",
    },
    {
      name: "On Leave",
      value: overview.onLeaveEmployees,
      color: "#d97706",
    },
  ];

  return (
    <Card className="min-w-0">
      <h3 className="text-base font-semibold sm:text-lg">
        Employee Status
      </h3>

      <p className="mt-1 text-sm text-text-secondary">
        Workforce status breakdown
      </p>

      <div className="relative mt-4 h-56 w-full min-w-0 sm:h-64">
        {overview.totalEmployees === 0 ? (
          <div className="flex h-full items-center justify-center text-center text-sm text-text-secondary">
            No employee data available.
          </div>
        ) : (
          <>
            <ResponsiveContainer
              width="100%"
              height="100%"
              minWidth={0}
            >
              <PieChart>
                <Pie
                  data={data}
                  dataKey="value"
                  nameKey="name"
                  innerRadius="65%"
                  outerRadius="90%"
                  paddingAngle={3}
                  stroke="none"
                >
                  {data.map((item) => (
                    <Cell
                      key={item.name}
                      fill={item.color}
                    />
                  ))}
                </Pie>

                <Tooltip
                  formatter={(value) =>
                    value.toLocaleString("en-IN")
                  }
                />
              </PieChart>
            </ResponsiveContainer>

            <div className="pointer-events-none absolute inset-0 flex flex-col items-center justify-center">
              <p className="text-xl font-bold tabular-nums sm:text-2xl">
                {overview.totalEmployees.toLocaleString("en-IN")}
              </p>

              <p className="text-xs text-text-secondary">
                Employees
              </p>
            </div>
          </>
        )}
      </div>

      <div className="mt-2 flex flex-wrap justify-center gap-x-4 gap-y-2">
        {data.map((item) => (
          <div
            key={item.name}
            className="flex items-center gap-2 text-xs"
          >
            <span
              className="size-2.5 shrink-0 rounded-full sm:size-3"
              style={{ backgroundColor: item.color }}
            />

            <span>{item.name}</span>

            <span className="font-semibold tabular-nums">
              {item.value.toLocaleString("en-IN")}
            </span>
          </div>
        ))}
      </div>
    </Card>
  );
};

export default EmployeeStatusChart;