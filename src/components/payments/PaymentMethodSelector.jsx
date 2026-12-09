const METHODS = [
  { value: "UPI", label: "UPI" },
  { value: "CARD", label: "Card" },
  { value: "NETBANKING", label: "Netbanking" },
];

function PaymentMethodSelector({ method, onChange }) {
  return (
    <div className="flex gap-2">
      {METHODS.map((option) => (
        <button
          key={option.value}
          type="button"
          onClick={() => onChange(option.value)}
          className={`rounded-md border px-3 py-1.5 text-sm ${
            method === option.value
              ? "border-brand-500 bg-brand-50 text-brand-700 dark:border-brand-500 dark:bg-brand-900/40 dark:text-brand-300"
              : "border-slate-200 text-slate-600 dark:border-slate-700 dark:text-slate-300"
          }`}
        >
          {option.label}
        </button>
      ))}
    </div>
  );
}

export default PaymentMethodSelector;
