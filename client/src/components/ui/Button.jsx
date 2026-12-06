import { LoaderCircle } from "lucide-react";
import { cn } from "../../utils/cn";

const variants = {
  primary: "bg-primary text-white hover:bg-primary-hover",
  secondary: "bg-slate-100 text-text-primary hover:bg-slate-200",
  outline: "border border-border bg-surface hover:bg-slate-50",
  danger: "bg-danger text-white hover:bg-red-700",
  ghost: "hover:bg-slate-100 text-text-primary",
};

const sizes = {
  sm: "h-8 px-3 text-sm",
  md: "h-10 px-4 text-sm",
  lg: "h-12 px-6 text-base",
};

const Button = ({
  children,
  variant = "primary",
  size = "md",
  type = "button",
  disabled = false,
  isLoading = false,
  className,
  ...props
}) => {
  return (
    <button
      {...props}
      type={type}
      disabled={disabled || isLoading}
      aria-busy={isLoading}
      className={cn(
        "inline-flex items-center justify-center gap-2",
        "rounded-lg font-medium transition-colors",
        "cursor-pointer whitespace-nowrap",
        "focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary",
        "disabled:cursor-not-allowed disabled:opacity-50",
        variants[variant],
        sizes[size],
        className
      )}
    >
      {isLoading && (
        <LoaderCircle
          className="size-4 animate-spin"
          aria-hidden="true"
        />
      )}
      {children}
    </button>
  );
};

export default Button;