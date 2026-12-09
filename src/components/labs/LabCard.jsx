import { Link } from "react-router-dom";
import { labBookingPath } from "../../app/paths.js";
import Button from "../Button.jsx";

function LabCard({ lab }) {
  return (
    <div className="flex items-center justify-between rounded-xl border border-slate-200 bg-white p-4 shadow-sm dark:border-slate-700 dark:bg-slate-800">
      <div>
        <p className="text-sm font-semibold text-slate-900 dark:text-slate-100">{lab.name}</p>
        <p className="text-xs text-slate-500 dark:text-slate-400">{lab.city}</p>
        {lab.homeCollection ? (
          <span className="mt-1 inline-block rounded-full bg-brand-50 px-2 py-0.5 text-xs text-brand-700 dark:bg-brand-900/40 dark:text-brand-300">
            Home collection available
          </span>
        ) : null}
      </div>
      <div className="w-32">
        <Link to={labBookingPath(lab.id)}>
          <Button type="button">Book tests</Button>
        </Link>
      </div>
    </div>
  );
}

export default LabCard;
