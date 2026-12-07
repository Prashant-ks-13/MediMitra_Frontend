import { NavLink } from "react-router-dom";
import { NAV_SECTIONS } from "../app/navConfig.js";

function NavItem({ item }) {
  if (item.status === "planned") {
    return (
      <span className="flex items-center justify-between rounded-md px-3 py-2 text-sm text-slate-400">
        {item.label}
        <span className="rounded-full bg-slate-100 px-2 py-0.5 text-xs">Soon</span>
      </span>
    );
  }

  return (
    <NavLink
      to={item.path}
      className={({ isActive }) =>
        `block rounded-md px-3 py-2 text-sm font-medium ${
          isActive ? "bg-brand-50 text-brand-700" : "text-slate-600 hover:bg-slate-50"
        }`
      }
    >
      {item.label}
    </NavLink>
  );
}

function Sidebar() {
  return (
    <aside className="hidden w-64 shrink-0 border-r border-slate-200 bg-white p-4 md:block">
      <p className="mb-6 px-3 text-lg font-bold text-brand-700">MediMitra</p>
      <nav className="flex flex-col gap-6">
        {NAV_SECTIONS.map((section) => (
          <div key={section.title}>
            <p className="mb-2 px-3 text-xs font-semibold uppercase tracking-wide text-slate-400">
              {section.title}
            </p>
            <div className="flex flex-col gap-1">
              {section.items.map((item) => (
                <NavItem key={item.label} item={item} />
              ))}
            </div>
          </div>
        ))}
      </nav>
    </aside>
  );
}

export default Sidebar;
