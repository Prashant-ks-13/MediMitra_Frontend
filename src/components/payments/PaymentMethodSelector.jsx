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
            method === option.value ? "border-brand-500 bg-brand-50 text-brand-700" : "border-slate-200 text-slate-600"
          }`}
        >
          {option.label}
        </button>
      ))}
    </div>
  );
}

export default PaymentMethodSelector;
