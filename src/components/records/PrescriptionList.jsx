function PrescriptionList({ prescription }) {
  if (!prescription) {
    return <p className="text-sm text-slate-400 dark:text-slate-500">No prescription issued for this visit.</p>;
  }

  return (
    <div className="flex flex-col gap-2">
      {prescription.items.map((item) => (
        <div
          key={item.medicineName}
          className="flex items-center justify-between rounded-md border border-slate-100 px-3 py-2 dark:border-slate-700"
        >
          <div>
            <p className="text-sm font-medium text-slate-900 dark:text-slate-100">{item.medicineName}</p>
            <p className="text-xs text-slate-500 dark:text-slate-400">{item.frequency}</p>
          </div>
          <div className="text-right">
            <p className="text-sm text-slate-700 dark:text-slate-300">{item.dosage}</p>
            <p className="text-xs text-slate-500 dark:text-slate-400">{item.durationDays} days</p>
          </div>
        </div>
      ))}
    </div>
  );
}

export default PrescriptionList;
