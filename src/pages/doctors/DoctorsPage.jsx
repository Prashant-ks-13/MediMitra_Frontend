import { useEffect, useState } from "react";
import { getDoctors, getSpecialties, getCities } from "../../api/providerDirectoryApi.js";
import DoctorFilters from "../../components/doctors/DoctorFilters.jsx";
import DoctorCard from "../../components/doctors/DoctorCard.jsx";

function DoctorsPage() {
  const [doctors, setDoctors] = useState(null);
  const [specialty, setSpecialty] = useState("");
  const [city, setCity] = useState("");

  useEffect(() => {
    getDoctors({ specialty, city }).then(setDoctors);
  }, [specialty, city]);

  return (
    <div className="flex flex-col gap-6">
      <div>
        <h1 className="text-xl font-semibold text-slate-900 dark:text-slate-100">Find a doctor</h1>
        <p className="mt-1 text-sm text-slate-500 dark:text-slate-400">Search by specialty and city, then book a slot.</p>
      </div>

      <DoctorFilters
        specialties={getSpecialties()}
        cities={getCities()}
        specialty={specialty}
        city={city}
        onSpecialtyChange={setSpecialty}
        onCityChange={setCity}
      />

      {!doctors ? (
        <p className="text-sm text-slate-400 dark:text-slate-500">Loading doctors…</p>
      ) : doctors.length === 0 ? (
        <p className="text-sm text-slate-400 dark:text-slate-500">No doctors match these filters.</p>
      ) : (
        <div className="flex flex-col gap-3">
          {doctors.map((doctor) => (
            <DoctorCard key={doctor.id} doctor={doctor} />
          ))}
        </div>
      )}
    </div>
  );
}

export default DoctorsPage;
