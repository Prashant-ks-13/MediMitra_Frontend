import { NavLink, Link } from "react-router-dom";
import { NAV_SECTIONS } from "../app/navConfig.js";
import { PATHS } from "../app/paths.js";

function NavItem({ item }) {
  if (item.status === "planned") {
    return (
      <span className="flex items-center justify-between rounded-md px-3 py-2 text-sm text-slate-400 dark:text-slate-500">
        {item.label}
        <span className="rounded-full bg-slate-100 px-2 py-0.5 text-xs dark:bg-slate-700">Soon</span>
      </span>
    );
  }

  return (
    <NavLink
      to={item.path}
      className={({ isActive }) =>
        `block rounded-md px-3 py-2 text-sm font-medium ${
          isActive
            ? "bg-brand-50 text-brand-700 dark:bg-brand-900/40 dark:text-brand-300"
            : "text-slate-600 hover:bg-slate-50 dark:text-slate-300 dark:hover:bg-slate-700"
        }`
      }
    >
      {item.label}
    </NavLink>
  );
}

function Sidebar() {
  return (
    <aside className="hidden w-64 shrink-0 border-r border-slate-200 bg-white p-4 md:block dark:border-slate-700 dark:bg-slate-800">
      <p className="mb-6 px-3 text-lg font-bold text-brand-700 dark:text-brand-400">MediMitra</p>
      <nav className="flex flex-col gap-6">
        {NAV_SECTIONS.map((section) => (
          <div key={section.title}>
            <p className="mb-2 px-3 text-xs font-semibold uppercase tracking-wide text-slate-400 dark:text-slate-500">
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
      <Link
        to={PATHS.doctorAppointments}
        className="mt-6 block px-3 text-xs font-medium text-slate-400 hover:text-slate-600 dark:text-slate-500 dark:hover:text-slate-300"
      >
        Switch to doctor portal
      </Link>
    </aside>
  );
}

export default Sidebar;
