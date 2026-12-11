import Button from "../Button.jsx";
import { DAYS_OF_WEEK } from "../../api/doctorAvailabilityApi.js";

function AvailabilityRuleCard({ rule, onRemove }) {
  return (
    <div className="flex items-center justify-between rounded-xl border border-slate-200 bg-white p-4 shadow-sm dark:border-slate-700 dark:bg-slate-800">
      <div>
        <p className="text-sm font-semibold text-slate-900 dark:text-slate-100">{DAYS_OF_WEEK[rule.dayOfWeek]}</p>
        <p className="text-xs text-slate-500 dark:text-slate-400">
          {rule.startTime} – {rule.endTime}
        </p>
      </div>
      <div className="w-24">
        <Button type="button" variant="secondary" onClick={() => onRemove(rule.id)}>
          Remove
        </Button>
      </div>
    </div>
  );
}

export default AvailabilityRuleCard;
