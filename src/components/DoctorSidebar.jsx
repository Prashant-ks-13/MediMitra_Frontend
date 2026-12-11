import { NavLink, Link } from "react-router-dom";
import { DOCTOR_NAV_ITEMS } from "../app/doctorNavConfig.js";
import { PATHS } from "../app/paths.js";

function DoctorSidebar() {
  return (
    <aside className="hidden w-64 shrink-0 border-r border-slate-200 bg-white p-4 md:block dark:border-slate-700 dark:bg-slate-800">
      <p className="mb-1 px-3 text-lg font-bold text-brand-700 dark:text-brand-400">MediMitra</p>
      <p className="mb-6 px-3 text-xs uppercase tracking-wide text-slate-400 dark:text-slate-500">Doctor portal</p>
      <nav className="flex flex-col gap-1">
        {DOCTOR_NAV_ITEMS.map((item) => (
          <NavLink
            key={item.label}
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
        ))}
      </nav>
      <Link
        to={PATHS.dashboard}
        className="mt-6 block px-3 text-xs font-medium text-slate-400 hover:text-slate-600 dark:text-slate-500 dark:hover:text-slate-300"
      >
        Back to patient portal
      </Link>
    </aside>
  );
}

export default DoctorSidebar;
