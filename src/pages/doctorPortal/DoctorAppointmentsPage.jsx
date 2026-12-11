import { useEffect, useState } from "react";
import { getAppointmentQueue, checkInAppointment } from "../../api/schedulingApi.js";
import AppointmentQueueCard from "../../components/doctorPortal/AppointmentQueueCard.jsx";

function DoctorAppointmentsPage() {
  const [appointments, setAppointments] = useState(null);

  useEffect(() => {
    getAppointmentQueue().then(setAppointments);
  }, []);

  async function handleCheckIn(appointmentId) {
    const updated = await checkInAppointment(appointmentId);
    setAppointments((prev) =>
      prev.map((appointment) => (appointment.id === appointmentId ? updated : appointment)),
    );
  }

  return (
    <div className="flex flex-col gap-6">
      <div>
        <h1 className="text-xl font-semibold text-slate-900 dark:text-slate-100">Appointment queue</h1>
        <p className="mt-1 text-sm text-slate-500 dark:text-slate-400">
          Confirmed visits, ready for check-in and notes.
        </p>
      </div>

      {!appointments ? (
        <p className="text-sm text-slate-400 dark:text-slate-500">Loading…</p>
      ) : appointments.length === 0 ? (
        <p className="text-sm text-slate-400 dark:text-slate-500">No confirmed appointments yet.</p>
      ) : (
        <div className="flex flex-col gap-3">
          {appointments.map((appointment) => (
            <AppointmentQueueCard key={appointment.id} appointment={appointment} onCheckIn={handleCheckIn} />
          ))}
        </div>
      )}
    </div>
  );
}

export default DoctorAppointmentsPage;
