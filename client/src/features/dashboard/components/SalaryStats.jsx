import { Wallet, IndianRupee } from "lucide-react";
import StatCard from "./StatCard";

const currencyFormatter = new Intl.NumberFormat("en-IN", {
  style: "currency",
  currency: "INR",
  maximumFractionDigits: 0,
});

const SalaryStats = ({ overview }) => {
  return (
    <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
      <StatCard
        title="Total Salary"
        value={currencyFormatter.format(overview.totalSalary)}
        icon={Wallet}
        variant="primary"
      />

      <StatCard
        title="Average Salary"
        value={currencyFormatter.format(overview.averageSalary)}
        icon={IndianRupee}
        variant="success"
      />
    </div>
  );
};

export default SalaryStats;