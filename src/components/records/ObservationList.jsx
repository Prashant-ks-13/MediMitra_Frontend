const FLAG_CLASSES = {
  HIGH: "bg-amber-50 text-amber-700",
  LOW: "bg-amber-50 text-amber-700",
  NORMAL: "bg-brand-50 text-brand-700",
};

function ObservationList({ observations }) {
  if (observations.length === 0) {
    return <p className="text-sm text-slate-400">No lab results recorded for this visit.</p>;
  }

  return (
    <div className="flex flex-col gap-2">
      {observations.map((observation) => (
        <div
          key={observation.id}
          className="flex items-center justify-between rounded-md border border-slate-100 px-3 py-2"
        >
          <div>
            <p className="text-sm font-medium text-slate-900">{observation.testName}</p>
            <p className="text-xs text-slate-500">
              Reference: {observation.refLow}–{observation.refHigh} {observation.unit}
            </p>
          </div>
          <div className="text-right">
            <p className="text-sm font-semibold text-slate-900">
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
