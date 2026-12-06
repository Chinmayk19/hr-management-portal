import { cn } from "../../utils/cn";

const Card = ({ children, className, ...props }) => {
  return (
    <div
      {...props}
      className={cn(
        "rounded-xl border border-border bg-surface p-6 shadow-sm",
        className
      )}
    >
      {children}
    </div>
  );
};

export default Card;