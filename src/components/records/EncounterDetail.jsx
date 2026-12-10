import { formatDateTime } from "../../lib/formatDate.js";
import ObservationList from "./ObservationList.jsx";
import PrescriptionList from "./PrescriptionList.jsx";

function EncounterDetail({ encounter }) {
  return (
    <div className="flex flex-col gap-6 rounded-xl border border-slate-200 bg-white p-4 shadow-sm dark:border-slate-700 dark:bg-slate-800">
      <div>
        <p className="text-xs text-slate-500 dark:text-slate-400">{formatDateTime(encounter.visitAt)}</p>
        <h2 className="mt-1 text-lg font-semibold text-slate-900 dark:text-slate-100">{encounter.chiefComplaint}</h2>
        <p className="text-sm text-slate-500 dark:text-slate-400">
          {encounter.doctorName} · {encounter.specialty}
        </p>
      </div>

      <div>
        <p className="mb-2 text-sm font-semibold text-slate-700 dark:text-slate-300">Doctor's notes</p>
        <p className="text-sm text-slate-700 dark:text-slate-300">{encounter.doctorNotes}</p>
      </div>

      <div>
        <p className="mb-2 text-sm font-semibold text-slate-700 dark:text-slate-300">Lab results</p>
        <ObservationList observations={encounter.observations} />
      </div>

      <div>
        <p className="mb-2 text-sm font-semibold text-slate-700 dark:text-slate-300">Prescription</p>
        <PrescriptionList prescription={encounter.prescription} />
      </div>
    </div>
  );
}

export default EncounterDetail;
