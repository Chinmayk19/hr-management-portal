import { useId } from "react";
import { ChevronDown } from "lucide-react";
import { cn } from "../../utils/cn";

const Select = ({
  label,
  error,
  options = [],
  placeholder = "Select an option",
  className,
  id,
  ...props
}) => {
  const generatedId = useId();
  const selectId = id || generatedId;

  return (
    <div className="flex w-full flex-col gap-1.5">
      {label && (
        <label
          htmlFor={selectId}
          className="text-sm font-medium"
        >
          {label}
        </label>
      )}

      <div className="relative w-full">
        <select
          {...props}
          id={selectId}
          aria-invalid={Boolean(error)}
          aria-describedby={
            error ? `${selectId}-error` : undefined
          }
          className={cn(
            "h-10 w-full cursor-pointer appearance-none rounded-lg",
            "border border-border bg-surface px-3 pr-10 text-sm",
            "focus:border-primary focus:outline-none focus:ring-2 focus:ring-primary/20",
            "disabled:cursor-not-allowed disabled:opacity-50",
            error &&
              "border-danger focus:border-danger focus:ring-danger/20",
            className
          )}
        >
          {placeholder && (
            <option value="" disabled>
              {placeholder}
            </option>
          )}

          {options.map((option) => (
            <option
              key={option.value}
              value={option.value}
            >
              {option.label}
            </option>
          ))}
        </select>

        <ChevronDown
          size={16}
          className="pointer-events-none absolute right-3 top-1/2 -translate-y-1/2 text-text-secondary"
        />
      </div>

      {error && (
        <p
          id={`${selectId}-error`}
          className="text-xs text-danger"
        >
          {error}
        </p>
      )}
    </div>
  );
};

export default Select;