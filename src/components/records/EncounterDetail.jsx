import { formatDateTime } from "../../lib/formatDate.js";
import ObservationList from "./ObservationList.jsx";
import PrescriptionList from "./PrescriptionList.jsx";

function EncounterDetail({ encounter }) {
  return (
    <div className="flex flex-col gap-6 rounded-xl border border-slate-200 bg-white p-4 shadow-sm">
      <div>
        <p className="text-xs text-slate-500">{formatDateTime(encounter.visitAt)}</p>
        <h2 className="mt-1 text-lg font-semibold text-slate-900">{encounter.chiefComplaint}</h2>
        <p className="text-sm text-slate-500">
          {encounter.doctorName} · {encounter.specialty}
        </p>
      </div>

      <div>
        <p className="mb-2 text-sm font-semibold text-slate-700">Doctor's notes</p>
        <p className="text-sm text-slate-700">{encounter.doctorNotes}</p>
      </div>

      <div>
        <p className="mb-2 text-sm font-semibold text-slate-700">Lab results</p>
        <ObservationList observations={encounter.observations} />
      </div>

      <div>
        <p className="mb-2 text-sm font-semibold text-slate-700">Prescription</p>
        <PrescriptionList prescription={encounter.prescription} />
      </div>
    </div>
  );
}

export default EncounterDetail;
