import { useLocation } from "react-router-dom";

const pageTitles = {
  "/dashboard": "Dashboard",
  "/employees": "Employees",
};

const Header = () => {
  const { pathname } = useLocation();

  return (
    <header className="flex h-16 shrink-0 items-center justify-between border-b border-border bg-surface px-6">
      <h2 className="text-lg font-semibold">
        {pageTitles[pathname] || "HR Portal"}
      </h2>

      <div className="flex items-center gap-3">
        <div className="flex size-10 items-center justify-center rounded-full bg-primary/10 font-semibold text-primary">
          HR
        </div>

        <div>
          <p className="text-sm font-medium">HR Manager</p>
          <p className="text-xs text-text-secondary">
            Human Resources
          </p>
        </div>
      </div>
    </header>
  );
};

export default Header;