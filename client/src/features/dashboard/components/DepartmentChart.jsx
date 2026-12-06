import {
  BarChart,
  Bar,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
} from "recharts";

import Card from "../../../components/ui/Card";

const DepartmentChart = ({ data }) => {
  return (
    <Card className="min-w-0">
      <h3 className="text-base font-semibold sm:text-lg">
        Department Distribution
      </h3>

      <p className="mt-1 text-sm text-text-secondary">
        Employee count by department
      </p>

      <div
        className="mt-4 w-full min-w-0 sm:mt-6"
        style={{
          height: Math.max(280, data.length * 42 + 40),
        }}
      >
        {data.length === 0 ? (
          <div className="flex h-full items-center justify-center text-center text-sm text-text-secondary">
            No department data available.
          </div>
        ) : (
          <ResponsiveContainer
            width="100%"
            height="100%"
            minWidth={0}
          >
            <BarChart
              data={data}
              layout="vertical"
              margin={{
                top: 10,
                right: 16,
                left: 0,
                bottom: 10,
              }}
            >
              <CartesianGrid
                strokeDasharray="3 3"
                horizontal={false}
                stroke="#e2e8f0"
              />

              <XAxis
                type="number"
                tick={{ fontSize: 10 }}
                tickLine={false}
                axisLine={false}
                allowDecimals={false}
                minTickGap={20}
              />

              <YAxis
                type="category"
                dataKey="department"
                width={90}
                tick={{ fontSize: 11 }}
                tickLine={false}
                axisLine={false}
                interval={0}
                tickFormatter={(value) =>
                  value.length > 13
                    ? `${value.slice(0, 12)}…`
                    : value
                }
              />

              <Tooltip
                cursor={{ fill: "#f1f5f9" }}
                formatter={(value) => [
                  value.toLocaleString("en-IN"),
                  "Employees",
                ]}
              />

              <Bar
                dataKey="count"
                fill="#4f46e5"
                radius={[0, 6, 6, 0]}
                maxBarSize={28}
              />
            </BarChart>
          </ResponsiveContainer>
        )}
      </div>
    </Card>
  );
};

export default DepartmentChart;