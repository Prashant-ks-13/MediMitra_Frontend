const ACTIONS = [
  { label: "Book a doctor" },
  { label: "Book a lab test" },
  { label: "Upload a report" },
];

function QuickActions() {
  return (
    <div className="rounded-xl border border-slate-200 bg-white p-4 shadow-sm dark:border-slate-700 dark:bg-slate-800">
      <p className="mb-3 text-sm font-semibold text-slate-700 dark:text-slate-300">Quick actions</p>
      <div className="flex flex-col gap-2">
        {ACTIONS.map((action) => (
          <button
            key={action.label}
            type="button"
            disabled
            className="flex items-center justify-between rounded-md border border-slate-200 px-3 py-2 text-left text-sm text-slate-400 dark:border-slate-700 dark:text-slate-500"
          >
            {action.label}
            <span className="rounded-full bg-slate-100 px-2 py-0.5 text-xs dark:bg-slate-700">Soon</span>
          </button>
        ))}
      </div>
    </div>
  );
}

export default QuickActions;
