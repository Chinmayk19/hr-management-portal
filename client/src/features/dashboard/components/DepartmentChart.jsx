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
      <h3 className="text-lg font-semibold">
        Department Distribution
      </h3>

      <p className="mt-1 text-sm text-text-secondary">
        Employee count by department
      </p>

      <div className="mt-6 h-80 w-full">
        {data.length === 0 ? (
          <div className="flex h-full items-center justify-center text-sm text-text-secondary">
            No department data available.
          </div>
        ) : (
          <ResponsiveContainer width="100%" height="100%">
            <BarChart
              data={data}
              margin={{ top: 10, right: 10, left: 0, bottom: 30 }}
            >
              <CartesianGrid
                strokeDasharray="3 3"
                vertical={false}
                stroke="#e2e8f0"
              />

              <XAxis
                dataKey="department"
                tick={{ fontSize: 11 }}
                tickLine={false}
                axisLine={false}
                interval={0}
                angle={-30}
                textAnchor="end"
              />

              <YAxis
                tick={{ fontSize: 12 }}
                tickLine={false}
                axisLine={false}
                allowDecimals={false}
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
                radius={[6, 6, 0, 0]}
                maxBarSize={48}
              />
            </BarChart>
          </ResponsiveContainer>
        )}
      </div>
    </Card>
  );
};

export default DepartmentChart;