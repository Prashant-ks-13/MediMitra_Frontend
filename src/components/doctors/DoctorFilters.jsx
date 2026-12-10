function DoctorFilters({ specialties, cities, specialty, city, onSpecialtyChange, onCityChange }) {
  return (
    <div className="flex flex-wrap gap-3">
      <select
        value={specialty}
        onChange={(event) => onSpecialtyChange(event.target.value)}
        className="rounded-md border border-slate-300 px-3 py-2 text-sm text-slate-700 dark:border-slate-600 dark:bg-slate-800 dark:text-slate-300"
      >
        <option value="">All specialties</option>
        {specialties.map((option) => (
          <option key={option} value={option}>
            {option}
          </option>
        ))}
      </select>
      <select
        value={city}
        onChange={(event) => onCityChange(event.target.value)}
        className="rounded-md border border-slate-300 px-3 py-2 text-sm text-slate-700 dark:border-slate-600 dark:bg-slate-800 dark:text-slate-300"
      >
        <option value="">All cities</option>
        {cities.map((option) => (
          <option key={option} value={option}>
            {option}
          </option>
        ))}
      </select>
    </div>
  );
}

export default DoctorFilters;
