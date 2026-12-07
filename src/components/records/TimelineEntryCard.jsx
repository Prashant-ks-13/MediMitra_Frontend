import { formatDateTime } from "../../lib/formatDate.js";

function TimelineEntryCard({ encounter, isActive, onSelect }) {
  return (
    <button
      type="button"
      onClick={() => onSelect(encounter.id)}
      className={`w-full rounded-md border px-3 py-2 text-left transition-colors ${
        isActive ? "border-brand-400 bg-brand-50" : "border-slate-200 bg-white hover:bg-slate-50"
      }`}
    >
      <p className="text-xs text-slate-500">{formatDateTime(encounter.visitAt)}</p>
      <p className="mt-1 text-sm font-medium text-slate-900">{encounter.chiefComplaint}</p>
      <p className="text-xs text-slate-500">
        {encounter.doctorName} · {encounter.specialty}
      </p>
    </button>
  );
}

export default TimelineEntryCard;
