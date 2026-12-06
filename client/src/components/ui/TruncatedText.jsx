import { cn } from "../../utils/cn";

const TruncatedText = ({ value, className }) => {
  const text = String(value ?? "");

  return (
    <span
      title={text}
      className={cn("block w-full min-w-0 truncate", className)}
    >
      {text}
    </span>
  );
};

export default TruncatedText;