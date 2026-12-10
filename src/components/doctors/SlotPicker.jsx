import { formatDay, formatTime } from "../../lib/formatDate.js";

function groupByDay(slots) {
  const groups = new Map();
  slots.forEach((slot) => {
    const key = formatDay(slot.startAt);
    if (!groups.has(key)) {
      groups.set(key, []);
    }
    groups.get(key).push(slot);
  });
  return groups;
}

function SlotPicker({ slots, selectedSlotId, onSelect }) {
  if (slots.length === 0) {
    return <p className="text-sm text-slate-400 dark:text-slate-500">No upcoming slots for this doctor.</p>;
  }

  const groups = groupByDay(slots);

  return (
    <div className="flex flex-col gap-4">
      {[...groups.entries()].map(([day, daySlots]) => (
        <div key={day}>
          <p className="mb-2 text-xs font-semibold uppercase tracking-wide text-slate-400 dark:text-slate-500">{day}</p>
          <div className="flex flex-wrap gap-2">
            {daySlots.map((slot) => (
              <button
                key={slot.id}
                type="button"
                onClick={() => onSelect(slot)}
                className={`rounded-md border px-3 py-1.5 text-sm ${
                  selectedSlotId === slot.id
                    ? "border-brand-500 bg-brand-50 text-brand-700 dark:border-brand-500 dark:bg-brand-900/40 dark:text-brand-300"
                    : "border-slate-200 bg-white text-slate-700 hover:bg-slate-50 dark:border-slate-700 dark:bg-slate-800 dark:text-slate-300 dark:hover:bg-slate-700"
                }`}
              >
                {formatTime(slot.startAt)}
              </button>
            ))}
          </div>
        </div>
      ))}
    </div>
  );
}

export default SlotPicker;
