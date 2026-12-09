import { formatMoney } from "../../lib/formatMoney.js";

function TestSelector({ tests, selectedIds, onToggle }) {
  return (
    <div className="flex flex-col gap-2">
      {tests.map((test) => (
        <label
          key={test.id}
          className="flex items-center justify-between rounded-md border border-slate-200 px-3 py-2 text-sm"
        >
          <span className="flex items-center gap-2">
            <input
              type="checkbox"
              checked={selectedIds.includes(test.id)}
              onChange={() => onToggle(test.id)}
            />
            <span>
              {test.name}
              <span className="ml-2 text-xs text-slate-400">{test.category}</span>
            </span>
          </span>
          <span className="font-medium text-slate-900">{formatMoney(test.price)}</span>
        </label>
      ))}
    </div>
  );
}

export default TestSelector;
