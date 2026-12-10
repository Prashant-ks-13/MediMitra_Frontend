function ExtractedMedicineField({ medicine }) {
  return (
    <div className="flex items-center justify-between gap-4 rounded-md border border-slate-100 px-3 py-2 dark:border-slate-700">
      <div>
        <p className="text-sm font-medium text-slate-900 dark:text-slate-100">{medicine.medicineName}</p>
        <p className="text-xs text-slate-500 dark:text-slate-400">
          {medicine.dosage} · {medicine.frequency} · {medicine.durationDays} days
        </p>
      </div>
      <span className="rounded-full bg-slate-100 px-2 py-0.5 text-xs text-slate-500 dark:bg-slate-700 dark:text-slate-400">
        {Math.round(medicine.confidence * 100)}% confident
      </span>
    </div>
  );
}

export default ExtractedMedicineField;
