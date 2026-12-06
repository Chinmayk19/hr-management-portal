import { NavLink } from "react-router-dom";
import { LayoutDashboard, Users, Building2 } from "lucide-react";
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

const Sidebar = () => {
  return (
    <aside className="flex h-screen w-64 shrink-0 flex-col border-r border-border bg-surface">
      <div className="flex h-16 items-center gap-3 border-b border-border px-6">
        <div className="rounded-lg bg-primary p-2 text-white">
          <Building2 size={20} />
        </div>
        <h1 className="text-lg font-bold">HR Portal</h1>
      </div>

      <nav className="flex-1 space-y-1 p-4">
        <p className="mb-3 px-3 text-xs font-semibold uppercase text-text-secondary">
          Management
        </p>

        {navigation.map(({ label, path, icon: Icon }) => (
          <NavLink
            key={path}
            to={path}
            className={({ isActive }) =>
              cn(
                "flex items-center gap-3 rounded-lg px-3 py-2.5 text-sm font-medium transition-colors",
                isActive
                  ? "bg-primary/10 text-primary"
                  : "text-text-secondary hover:bg-slate-100"
              )
            }
          >
            <Icon size={19} />
            {label}
          </NavLink>
        ))}
      </nav>

      <div className="border-t border-border p-4 text-center text-xs text-text-secondary">
        HR Management Portal v1.0
      </div>
    </aside>
  );
};

export default Sidebar;