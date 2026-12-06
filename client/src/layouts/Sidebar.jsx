import { NavLink } from "react-router-dom";
import {
  LayoutDashboard,
  Users,
  Building2,
  X,
} from "lucide-react";

import { cn } from "../utils/cn";

const navigation = [
  {
    label: "Dashboard",
    path: "/dashboard",
    icon: LayoutDashboard,
  },
  {
    label: "Employees",
    path: "/employees",
    icon: Users,
  },
];

const Sidebar = ({
  isMobile = false,
  onClose,
}) => {
  return (
    <aside
      className={cn(
        "flex h-full shrink-0 flex-col bg-surface",
        isMobile
          ? "w-full"
          : "hidden w-20 border-r border-border lg:flex xl:w-64"
      )}
    >
      <div
        className={cn(
          "flex h-16 shrink-0 items-center gap-3 border-b border-border",
          isMobile
            ? "px-4"
            : "justify-center px-3 xl:justify-start xl:px-6"
        )}
      >
        <div className="shrink-0 rounded-lg bg-primary p-2 text-white">
          <Building2 size={20} />
        </div>

        <h1
          className={cn(
            "whitespace-nowrap text-lg font-bold",
            !isMobile && "hidden xl:block"
          )}
        >
          HR Portal
        </h1>

        {isMobile && (
          <button
            type="button"
            onClick={onClose}
            aria-label="Close navigation"
            className="ml-auto flex size-10 cursor-pointer items-center justify-center rounded-lg text-text-secondary hover:bg-background"
          >
            <X size={22} />
          </button>
        )}
      </div>

      <nav
        aria-label="Main navigation"
        className={cn(
          "min-h-0 flex-1 space-y-1 overflow-y-auto",
          isMobile ? "p-4" : "p-3 xl:p-4"
        )}
      >
        <p
          className={cn(
            "mb-3 px-3 text-xs font-semibold uppercase text-text-secondary",
            !isMobile && "hidden xl:block"
          )}
        >
          Management
        </p>

        {navigation.map(({ label, path, icon: Icon }) => (
          <NavLink
            key={path}
            to={path}
            title={label}
            aria-label={label}
            onClick={isMobile ? onClose : undefined}
            className={({ isActive }) =>
              cn(
                "flex min-h-11 items-center gap-3 rounded-lg px-3 py-2.5 text-sm font-medium transition-colors",
                !isMobile &&
                  "justify-center xl:justify-start",
                isActive
                  ? "bg-primary/10 text-primary"
                  : "text-text-secondary hover:bg-slate-100"
              )
            }
          >
            <Icon size={20} className="shrink-0" />

            <span
              className={cn(
                !isMobile && "hidden xl:inline"
              )}
            >
              {label}
            </span>
          </NavLink>
        ))}
      </nav>

      <div className="shrink-0 border-t border-border p-4 text-center text-xs text-text-secondary">
        <span
          className={cn(
            !isMobile && "hidden xl:inline"
          )}
        >
          HR Management Portal v1.0
        </span>

        {!isMobile && (
          <span className="xl:hidden">v1.0</span>
        )}
      </div>
    </aside>
  );
};

export default Sidebar;