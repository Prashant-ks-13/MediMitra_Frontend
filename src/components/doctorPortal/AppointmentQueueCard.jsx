import { Link } from "react-router-dom";
import Button from "../Button.jsx";
import AppointmentStatusBadge from "../appointments/AppointmentStatusBadge.jsx";
import { formatDateTime } from "../../lib/formatDate.js";
import { doctorAppointmentSummaryPath, doctorAppointmentNotesPath } from "../../app/paths.js";

function AppointmentQueueCard({ appointment, onCheckIn }) {
  return (
    <div className="flex items-center justify-between rounded-xl border border-slate-200 bg-white p-4 shadow-sm dark:border-slate-700 dark:bg-slate-800">
      <div>
        <p className="text-sm font-semibold text-slate-900 dark:text-slate-100">{appointment.patientEmail}</p>
        <p className="text-xs text-slate-500 dark:text-slate-400">{formatDateTime(appointment.scheduledAt)}</p>
        {appointment.reason ? (
          <p className="mt-1 text-xs text-slate-500 dark:text-slate-400">{appointment.reason}</p>
        ) : null}
      </div>
      <div className="flex items-center gap-3">
        <AppointmentStatusBadge status={appointment.status} />
        {appointment.status === "CONFIRMED" ? (
          <div className="w-28">
            <Button type="button" onClick={() => onCheckIn(appointment.id)}>
              Check in
            </Button>
          </div>
        ) : null}
        {appointment.status === "CHECKED_IN" ? (
          <div className="flex gap-2">
            <Link to={doctorAppointmentSummaryPath(appointment.id)}>
              <Button type="button" variant="secondary">
                Summary
              </Button>
            </Link>
            <Link to={doctorAppointmentNotesPath(appointment.id)}>
              <Button type="button">Add notes</Button>
            </Link>
          </div>
        ) : null}
      </div>
    </div>
  );
}

export default AppointmentQueueCard;
