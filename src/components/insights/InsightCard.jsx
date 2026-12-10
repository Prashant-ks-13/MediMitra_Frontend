const SEVERITY_CLASSES = {
  ATTENTION: "bg-amber-50 text-amber-700 dark:bg-amber-900/40 dark:text-amber-300",
  IMPROVED: "bg-brand-50 text-brand-700 dark:bg-brand-900/40 dark:text-brand-300",
};

const SEVERITY_LABELS = {
  ATTENTION: "Needs attention",
  IMPROVED: "Improved",
};

function InsightCard({ insight, isActive, onSelect }) {
  return (
    <button
      type="button"
      onClick={() => onSelect(insight.testCode)}
      className={`w-full rounded-xl border p-4 text-left shadow-sm ${
        isActive
          ? "border-brand-400 bg-brand-50 dark:border-brand-600 dark:bg-brand-900/30"
          : "border-slate-200 bg-white hover:bg-slate-50 dark:border-slate-700 dark:bg-slate-800 dark:hover:bg-slate-700"
      }`}
    >
      <span
        className={`inline-block rounded-full px-2 py-0.5 text-xs font-medium ${SEVERITY_CLASSES[insight.severity]}`}
      >
        {SEVERITY_LABELS[insight.severity]}
      </span>
      <p className="mt-2 text-sm text-slate-700 dark:text-slate-300">{insight.summary}</p>
      {insight.suggestedSpecialty ? (
        <p className="mt-1 text-xs text-slate-500 dark:text-slate-400">
          Suggested specialist: {insight.suggestedSpecialty}
        </p>
      ) : null}
    </button>
  );
}

export default InsightCard;
