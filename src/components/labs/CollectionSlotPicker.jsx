import { formatDay } from "../../lib/formatDate.js";

function CollectionSlotPicker({ slots, selectedSlotId, onSelect }) {
  return (
    <div className="flex flex-wrap gap-2">
      {slots.map((slot) => (
        <button
          key={slot.id}
          type="button"
          onClick={() => onSelect(slot)}
          className={`rounded-md border px-3 py-1.5 text-sm ${
            selectedSlotId === slot.id
              ? "border-brand-500 bg-brand-50 text-brand-700"
              : "border-slate-200 bg-white text-slate-700 hover:bg-slate-50"
          }`}
        >
          {formatDay(slot.date)} · {slot.window}
        </button>
      ))}
    </div>
  );
}

export default CollectionSlotPicker;
