import { useEffect, useState } from "react";
import { useNavigate, useParams } from "react-router-dom";
import { getAppointment, completeAppointment } from "../../api/schedulingApi.js";
import { getMyDoctorProfile } from "../../api/doctorProfileApi.js";
import { addEncounter } from "../../api/medicalRecordsApi.js";
import VisitNotesForm from "../../components/doctorPortal/VisitNotesForm.jsx";
import { PATHS } from "../../app/paths.js";

function VisitNotesPage() {
  const { appointmentId } = useParams();
  const navigate = useNavigate();
  const [appointment, setAppointment] = useState(undefined);
  const [doctorProfile, setDoctorProfile] = useState(null);

  useEffect(() => {
    getAppointment(appointmentId).then(setAppointment);
    getMyDoctorProfile().then(setDoctorProfile);
  }, [appointmentId]);

  async function handleSubmit({ chiefComplaint, doctorNotes, items }) {
    const now = new Date().toISOString();
    const encounter = {
      id: `enc-visit-${Date.now()}`,
      visitAt: now,
      doctorName: doctorProfile.fullName,
      specialty: doctorProfile.specialty,
      chiefComplaint,
      doctorNotes,
      source: "VISIT",
      observations: [],
      prescription: items.length > 0 ? { id: `rx-visit-${Date.now()}`, items } : null,
    };
    await addEncounter(encounter);
    await completeAppointment(appointmentId);
    navigate(PATHS.doctorAppointments);
  }

  if (appointment === undefined || !doctorProfile) {
    return <p className="text-sm text-slate-400 dark:text-slate-500">Loading…</p>;
  }

  return (
    <div className="flex flex-col gap-6">
      <div>
        <h1 className="text-xl font-semibold text-slate-900 dark:text-slate-100">Visit notes</h1>
        <p className="mt-1 text-sm text-slate-500 dark:text-slate-400">{appointment?.patientEmail}</p>
      </div>
      <div className="max-w-xl">
        <VisitNotesForm onSubmit={handleSubmit} />
      </div>
    </div>
  );
}

export default VisitNotesPage;
