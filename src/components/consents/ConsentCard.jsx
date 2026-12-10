import Button from "../Button.jsx";
import { formatDateTime } from "../../lib/formatDate.js";

const STATUS_CLASSES = {
  ACTIVE: "bg-brand-50 text-brand-700 dark:bg-brand-900/40 dark:text-brand-300",
  REVOKED: "bg-slate-100 text-slate-500 dark:bg-slate-700 dark:text-slate-400",
};

function ConsentCard({ consent, onRevoke }) {
  return (
    <div className="rounded-xl border border-slate-200 bg-white p-4 shadow-sm dark:border-slate-700 dark:bg-slate-800">
      <div className="flex items-center justify-between">
        <p className="text-sm font-semibold text-slate-900 dark:text-slate-100">{consent.granteeName}</p>
        <span className={`rounded-full px-2 py-0.5 text-xs font-medium ${STATUS_CLASSES[consent.status]}`}>
          {consent.status}
        </span>
      </div>
      <p className="text-xs text-slate-500 dark:text-slate-400">{consent.granteeType}</p>
      <p className="mt-2 text-sm text-slate-700 dark:text-slate-300">{consent.purpose}</p>
      <p className="mt-1 text-xs text-slate-500 dark:text-slate-400">Scopes: {consent.scopes.join(", ")}</p>
      <p className="text-xs text-slate-500 dark:text-slate-400">Valid until {formatDateTime(consent.validUntil)}</p>
      {consent.status === "ACTIVE" ? (
        <div className="mt-3 w-28">
          <Button variant="secondary" onClick={() => onRevoke(consent.id)}>
            Revoke
          </Button>
        </div>
      ) : null}
    </div>
  );
}

export default ConsentCard;
