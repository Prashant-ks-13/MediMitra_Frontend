const ACTIONS = [
  { label: "Book a doctor" },
  { label: "Book a lab test" },
  { label: "Upload a report" },
];

function QuickActions() {
  return (
    <div className="rounded-xl border border-slate-200 bg-white p-4 shadow-sm">
      <p className="mb-3 text-sm font-semibold text-slate-700">Quick actions</p>
      <div className="flex flex-col gap-2">
        {ACTIONS.map((action) => (
          <button
            key={action.label}
            type="button"
            disabled
            className="flex items-center justify-between rounded-md border border-slate-200 px-3 py-2 text-left text-sm text-slate-400"
          >
            {action.label}
            <span className="rounded-full bg-slate-100 px-2 py-0.5 text-xs">Soon</span>
          </button>
        ))}
      </div>
    </div>
  );
}

export default QuickActions;
