import { formatDateTime } from "../../lib/formatDate.js";

const MODE_LABELS = {
  IN_PERSON: "In person",
  VIDEO: "Video call",
};

function UpcomingAppointments({ appointments }) {
  return (
    <div className="rounded-xl border border-slate-200 bg-white p-4 shadow-sm dark:border-slate-700 dark:bg-slate-800">
      <p className="mb-3 text-sm font-semibold text-slate-700 dark:text-slate-300">Upcoming appointments</p>
      {appointments.length === 0 ? (
        <p className="text-sm text-slate-400 dark:text-slate-500">No appointments scheduled.</p>
      ) : (
        <div className="flex flex-col gap-3">
          {appointments.map((appointment) => (
            <div
              key={appointment.id}
              className="flex items-center justify-between rounded-md border border-slate-100 px-3 py-2 dark:border-slate-700"
            >
              <div>
                <p className="text-sm font-medium text-slate-900 dark:text-slate-100">{appointment.doctorName}</p>
                <p className="text-xs text-slate-500 dark:text-slate-400">{appointment.specialty}</p>
              </div>
              <div className="text-right">
                <p className="text-xs text-slate-600 dark:text-slate-400">{formatDateTime(appointment.scheduledAt)}</p>
                <p className="text-xs text-brand-600 dark:text-brand-400">{MODE_LABELS[appointment.mode]}</p>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}

export default UpcomingAppointments;
