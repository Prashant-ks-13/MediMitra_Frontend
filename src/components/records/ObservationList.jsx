const FLAG_CLASSES = {
  HIGH: "bg-amber-50 text-amber-700 dark:bg-amber-900/40 dark:text-amber-300",
  LOW: "bg-amber-50 text-amber-700 dark:bg-amber-900/40 dark:text-amber-300",
  NORMAL: "bg-brand-50 text-brand-700 dark:bg-brand-900/40 dark:text-brand-300",
};

function ObservationList({ observations }) {
  if (observations.length === 0) {
    return <p className="text-sm text-slate-400 dark:text-slate-500">No lab results recorded for this visit.</p>;
  }

  return (
    <div className="flex flex-col gap-2">
      {observations.map((observation) => (
        <div
          key={observation.id}
          className="flex items-center justify-between rounded-md border border-slate-100 px-3 py-2 dark:border-slate-700"
        >
          <div>
            <p className="text-sm font-medium text-slate-900 dark:text-slate-100">{observation.testName}</p>
            <p className="text-xs text-slate-500 dark:text-slate-400">
              Reference: {observation.refLow}–{observation.refHigh} {observation.unit}
            </p>
          </div>
          <div className="text-right">
            <p className="text-sm font-semibold text-slate-900 dark:text-slate-100">
              {observation.value} {observation.unit}
            </p>
            <span className={`inline-block rounded-full px-2 py-0.5 text-xs font-medium ${FLAG_CLASSES[observation.flag]}`}>
              {observation.flag}
            </span>
          </div>
        </div>
      ))}
    </div>
  );
}

export default ObservationList;
