const SEVERITY_CLASSES = {
  ATTENTION: "bg-amber-50 text-amber-700",
  IMPROVED: "bg-brand-50 text-brand-700",
};

const SEVERITY_LABELS = {
  ATTENTION: "Needs attention",
  IMPROVED: "Improved",
};

function RecentInsights({ insights }) {
  return (
    <div className="rounded-xl border border-slate-200 bg-white p-4 shadow-sm">
      <p className="mb-3 text-sm font-semibold text-slate-700">Recent insights</p>
      {insights.length === 0 ? (
        <p className="text-sm text-slate-400">No insights yet.</p>
      ) : (
        <div className="flex flex-col gap-3">
          {insights.map((insight) => (
            <div key={insight.id} className="rounded-md border border-slate-100 px-3 py-2">
              <span
                className={`inline-block rounded-full px-2 py-0.5 text-xs font-medium ${SEVERITY_CLASSES[insight.severity]}`}
              >
                {SEVERITY_LABELS[insight.severity]}
              </span>
              <p className="mt-2 text-sm text-slate-700">{insight.summary}</p>
              {insight.suggestedSpecialty ? (
                <p className="mt-1 text-xs text-slate-500">
                  Suggested specialist: {insight.suggestedSpecialty}
                </p>
              ) : null}
            </div>
          ))}
        </div>
      )}
    </div>
  );
}

export default RecentInsights;
