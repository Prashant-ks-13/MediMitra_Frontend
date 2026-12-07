import { useEffect, useState } from "react";
import { Link, useParams } from "react-router-dom";
import { getAppointment } from "../../api/schedulingApi.js";
import AppointmentStatusBadge from "../../components/appointments/AppointmentStatusBadge.jsx";
import { formatDateTime } from "../../lib/formatDate.js";
import { formatMoney } from "../../lib/formatMoney.js";
import { PATHS } from "../../app/paths.js";

const MODE_LABELS = {
  IN_PERSON: "In person",
  VIDEO: "Video call",
};

function AppointmentDetailsPage() {
  const { appointmentId } = useParams();
  const [appointment, setAppointment] = useState(undefined);

  useEffect(() => {
    getAppointment(appointmentId).then(setAppointment);
  }, [appointmentId]);

  if (appointment === undefined) {
    return <p className="text-sm text-slate-400">Loading…</p>;
  }

  if (appointment === null) {
    return <p className="text-sm text-slate-400">Appointment not found.</p>;
  }

  return (
    <div className="flex flex-col gap-6">
      <div>
        <h1 className="text-xl font-semibold text-slate-900">Appointment details</h1>
        <p className="mt-1 text-sm text-slate-500">Confirmation and visit information.</p>
      </div>

      <div className="max-w-xl rounded-xl border border-slate-200 bg-white p-6 shadow-sm">
        <div className="flex items-center justify-between">
          <p className="text-lg font-semibold text-slate-900">{appointment.doctorName}</p>
          <AppointmentStatusBadge status={appointment.status} />
        </div>
        <p className="text-sm text-slate-500">{appointment.specialty}</p>

        <div className="mt-4 flex flex-col gap-2 text-sm text-slate-700">
          <p>When: {formatDateTime(appointment.scheduledAt)}</p>
          <p>Mode: {MODE_LABELS[appointment.mode]}</p>
          <p>Fee: {formatMoney(appointment.consultationFee)}</p>
          {appointment.reason ? <p>Reason: {appointment.reason}</p> : null}
        </div>

        <Link to={PATHS.dashboard} className="mt-6 inline-block text-sm font-medium text-brand-600">
          Back to dashboard
        </Link>
      </div>
    </div>
  );
}

export default AppointmentDetailsPage;
