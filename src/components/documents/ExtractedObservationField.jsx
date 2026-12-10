import Input from "../Input.jsx";

function ExtractedObservationField({ observation, onChange }) {
  return (
    <div className="flex items-center justify-between gap-4 rounded-md border border-slate-100 px-3 py-2 dark:border-slate-700">
      <div>
        <p className="text-sm font-medium text-slate-900 dark:text-slate-100">{observation.testName}</p>
        <p className="text-xs text-slate-500 dark:text-slate-400">
          Reference: {observation.refLow}–{observation.refHigh} {observation.unit}
        </p>
      </div>
      <div className="flex items-center gap-2">
        <div className="w-24">
          <Input
            type="number"
            step="0.1"
            value={observation.value}
            onChange={(event) => onChange({ ...observation, value: Number(event.target.value) })}
          />
        </div>
        <span className="text-xs text-slate-500 dark:text-slate-400">{observation.unit}</span>
        <span className="rounded-full bg-slate-100 px-2 py-0.5 text-xs text-slate-500 dark:bg-slate-700 dark:text-slate-400">
          {Math.round(observation.confidence * 100)}% confident
        </span>
      </div>
    </div>
  );
}

export default ExtractedObservationField;
