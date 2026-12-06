import { LoaderCircle } from "lucide-react";

const PageLoader = () => {
  return (
    <div
      role="status"
      className="flex min-h-screen items-center justify-center gap-3"
    >
      <LoaderCircle className="size-6 animate-spin text-primary" />

      <span className="text-sm text-text-secondary">
        Loading...
      </span>
    </div>
  );
};

export default PageLoader;