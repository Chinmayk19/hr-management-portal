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
    <Card className="min-w-0">
      <div className="flex min-w-0 items-start justify-between gap-3">
        <div className="min-w-0 flex-1">
          <p className="text-xs font-medium text-text-secondary sm:text-sm">
            {title}
          </p>

          <p
            title={String(value)}
            className="mt-2 wrap-anywhere text-2xl font-bold tabular-nums 2xl:text-3xl"
          >
            {value}
          </p>
        </div>

        <div
          className={cn(
            "flex size-10 shrink-0 items-center justify-center rounded-xl sm:size-12",
            variants[variant]
          )}
        >
          <Icon className="size-5 sm:size-6" />
        </div>
      </div>
    </Card>
  );
};

export default StatCard;