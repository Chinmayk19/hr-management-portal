import { useLocation, useNavigate } from "react-router-dom";
import { LogOut, Menu } from "lucide-react";
import { toast } from "sonner";

import { useAuth } from "../features/auth/hooks/useAuth";

const pageTitles = {
  "/dashboard": "Dashboard",
  "/employees": "Employees",
};

const Header = ({
  onMenuClick,
  isMenuOpen = false,
}) => {
  const { pathname } = useLocation();
  const navigate = useNavigate();
  const { user, logout } = useAuth();

  const initials =
    user?.name
      ?.trim()
      .split(/\s+/)
      .slice(0, 2)
      .map((word) => word[0])
      .join("")
      .toUpperCase() || "HR";

  const handleLogout = () => {
    logout();
    toast.success("Logged out successfully");
    navigate("/login", { replace: true });
  };

  return (
    <header className="flex h-16 shrink-0 items-center justify-between gap-2 border-b border-border bg-surface px-3 sm:px-4 lg:px-6">
      <div className="flex min-w-0 items-center gap-2 sm:gap-3">
        <button
          type="button"
          onClick={onMenuClick}
          aria-label="Open navigation"
          aria-expanded={isMenuOpen}
          aria-controls="mobile-navigation"
          className="flex size-10 shrink-0 cursor-pointer items-center justify-center rounded-lg text-text-secondary transition-colors hover:bg-background lg:hidden"
        >
          <Menu size={23} />
        </button>

        <h2 className="truncate text-base font-semibold sm:text-lg">
          {pageTitles[pathname] || "HR Portal"}
        </h2>
      </div>

      <div className="flex shrink-0 items-center gap-2 sm:gap-4">
        <div className="flex min-w-0 items-center gap-3">
          <div
            title={user?.name}
            className="flex size-9 shrink-0 items-center justify-center rounded-full bg-primary/10 text-sm font-semibold text-primary sm:size-10"
          >
            {initials}
          </div>

          <div className="hidden min-w-0 max-w-48 sm:block">
            <p
              title={user?.name}
              className="truncate text-sm font-medium"
            >
              {user?.name}
            </p>

            <p
              title={user?.email}
              className="truncate text-xs text-text-secondary"
            >
              {user?.email}
            </p>
          </div>
        </div>

        <div className="hidden h-8 w-px bg-border sm:block" />

        <button
          type="button"
          onClick={handleLogout}
          title="Logout"
          aria-label="Logout"
          className="flex min-h-10 cursor-pointer items-center justify-center gap-2 rounded-lg px-2.5 py-2 text-sm font-medium text-text-secondary transition-colors hover:bg-danger/10 hover:text-danger sm:px-3"
        >
          <LogOut size={18} className="shrink-0" />

          <span className="hidden sm:inline">
            Logout
          </span>
        </button>
      </div>
    </header>
  );
};

export default Header;