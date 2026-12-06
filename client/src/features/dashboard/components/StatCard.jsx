import Card from "../../../components/ui/Card";
import { cn } from "../../../utils/cn";

const variants = {
  primary: "bg-primary/10 text-primary",
  success: "bg-green-100 text-green-700",
  danger: "bg-red-100 text-red-700",
  warning: "bg-amber-100 text-amber-700",
};

const StatCard = ({
  title,
  value,
  icon: Icon,
  variant = "primary",
}) => {
  return (
    <Card>
      <div className="flex items-center justify-between gap-4">
        <div>
          <p className="text-sm font-medium text-text-secondary">
            {title}
          </p>

          <p className="mt-2 text-3xl font-bold tabular-nums">
            {value}
          </p>
        </div>

        <div
          className={cn(
            "flex size-12 shrink-0 items-center justify-center rounded-xl",
            variants[variant]
          )}
        >
          <Icon size={24} />
        </div>
      </div>
    </Card>
  );
};

export default StatCard;