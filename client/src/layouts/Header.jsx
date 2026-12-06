import { useLocation, useNavigate } from "react-router-dom";
import { LogOut } from "lucide-react";
import { toast } from "sonner";
import { useAuth } from "../features/auth/hooks/useAuth";

const pageTitles = {
  "/dashboard": "Dashboard",
  "/employees": "Employees",
};

const Header = () => {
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
    <header className="flex h-16 shrink-0 items-center justify-between border-b border-border bg-surface px-6">
      <h2 className="text-lg font-semibold">
        {pageTitles[pathname] || "HR Portal"}
      </h2>

      <div className="flex items-center gap-4">
        <div className="flex items-center gap-3">
          <div className="flex size-10 items-center justify-center rounded-full bg-primary/10 font-semibold text-primary">
            {initials}
          </div>

          <div className="hidden sm:block">
            <p className="text-sm font-medium">
              {user?.name}
            </p>

            <p className="text-xs text-text-secondary">
              {user?.email}
            </p>
          </div>
        </div>

        <div className="h-8 w-px bg-border" />

        <button
          type="button"
          onClick={handleLogout}
          title="Logout"
          aria-label="Logout"
          className="flex cursor-pointer items-center gap-2 rounded-lg px-3 py-2 text-sm font-medium text-text-secondary transition-colors hover:bg-danger/10 hover:text-danger"
        >
          <LogOut size={18} />
          <span className="hidden sm:inline">Logout</span>
        </button>
      </div>
    </header>
  );
};

export default Header;