import { Link } from "react-router-dom";
import { formatMoney } from "../../lib/formatMoney.js";
import { doctorBookingPath } from "../../app/paths.js";
import Button from "../Button.jsx";

function DoctorCard({ doctor }) {
  return (
    <div className="flex items-center justify-between rounded-xl border border-slate-200 bg-white p-4 shadow-sm dark:border-slate-700 dark:bg-slate-800">
      <div>
        <p className="text-sm font-semibold text-slate-900 dark:text-slate-100">{doctor.fullName}</p>
        <p className="text-xs text-slate-500 dark:text-slate-400">
          {doctor.specialty} · {doctor.clinicName}, {doctor.city}
        </p>
        <p className="mt-1 text-xs text-brand-600 dark:text-brand-400">★ {doctor.rating}</p>
      </div>
      <div className="flex flex-col items-end gap-2">
        <p className="text-sm font-medium text-slate-900 dark:text-slate-100">{formatMoney(doctor.consultationFee)}</p>
        <div className="w-28">
          <Link to={doctorBookingPath(doctor.id)}>
            <Button type="button">Book</Button>
          </Link>
        </div>
      </div>
    </div>
  );
}

export default DoctorCard;
