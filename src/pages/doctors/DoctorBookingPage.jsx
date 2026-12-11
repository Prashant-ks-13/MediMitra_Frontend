import { useEffect, useState } from "react";
import { useNavigate, useParams } from "react-router-dom";
import { getDoctor } from "../../api/providerDirectoryApi.js";
import { getDoctorSlots, bookAppointment } from "../../api/schedulingApi.js";
import { createPaymentIntent } from "../../api/paymentsApi.js";
import SlotPicker from "../../components/doctors/SlotPicker.jsx";
import Button from "../../components/Button.jsx";
import { formatMoney } from "../../lib/formatMoney.js";
import { paymentCheckoutPath } from "../../app/paths.js";
import { useAuth } from "../../context/AuthContext.jsx";

const MODES = [
  { value: "IN_PERSON", label: "In person" },
  { value: "VIDEO", label: "Video call" },
];

function DoctorBookingPage() {
  const { doctorId } = useParams();
  const navigate = useNavigate();
  const { session } = useAuth();
  const [doctor, setDoctor] = useState(null);
  const [slots, setSlots] = useState(null);
  const [selectedSlot, setSelectedSlot] = useState(null);
  const [mode, setMode] = useState("IN_PERSON");
  const [reason, setReason] = useState("");
  const [error, setError] = useState("");
  const [submitting, setSubmitting] = useState(false);

  useEffect(() => {
    getDoctor(doctorId).then(setDoctor);
    getDoctorSlots(doctorId).then(setSlots);
  }, [doctorId]);

  async function handleConfirm() {
    setError("");
    setSubmitting(true);
    try {
      const appointment = await bookAppointment({
        doctor,
        slot: selectedSlot,
        mode,
        reason,
        patientEmail: session?.email,
      });
      const payment = await createPaymentIntent({
        type: "APPOINTMENT",
        referenceId: appointment.id,
        amount: appointment.consultationFee,
        description: `Consultation with ${doctor.fullName}`,
      });
      navigate(paymentCheckoutPath(payment.id));
    } catch (err) {
      setError(err.message);
      getDoctorSlots(doctorId).then(setSlots);
      setSelectedSlot(null);
    } finally {
      setSubmitting(false);
    }
  }

  if (!doctor || !slots) {
    return <p className="text-sm text-slate-400 dark:text-slate-500">Loading…</p>;
  }

  return (
    <div className="flex flex-col gap-6">
      <div>
        <h1 className="text-xl font-semibold text-slate-900 dark:text-slate-100">{doctor.fullName}</h1>
        <p className="mt-1 text-sm text-slate-500 dark:text-slate-400">
          {doctor.specialty} · {doctor.clinicName}, {doctor.city}
        </p>
        <p className="mt-1 text-sm text-slate-700 dark:text-slate-300">Consultation fee: {formatMoney(doctor.consultationFee)}</p>
      </div>

      <div className="rounded-xl border border-slate-200 bg-white p-4 shadow-sm dark:border-slate-700 dark:bg-slate-800">
        <p className="mb-3 text-sm font-semibold text-slate-700 dark:text-slate-300">Choose a slot</p>
        <SlotPicker slots={slots} selectedSlotId={selectedSlot?.id} onSelect={setSelectedSlot} />
      </div>

      {selectedSlot ? (
        <div className="rounded-xl border border-slate-200 bg-white p-4 shadow-sm dark:border-slate-700 dark:bg-slate-800">
          <p className="mb-3 text-sm font-semibold text-slate-700 dark:text-slate-300">Visit details</p>
          <div className="flex flex-col gap-4">
            <div className="flex gap-2">
              {MODES.map((option) => (
                <button
                  key={option.value}
                  type="button"
                  onClick={() => setMode(option.value)}
                  className={`rounded-md border px-3 py-1.5 text-sm ${
                    mode === option.value
                      ? "border-brand-500 bg-brand-50 text-brand-700 dark:border-brand-500 dark:bg-brand-900/40 dark:text-brand-300"
                      : "border-slate-200 text-slate-600 dark:border-slate-700 dark:text-slate-300"
                  }`}
                >
                  {option.label}
                </button>
              ))}
            </div>
            <textarea
              placeholder="Reason for visit (optional)"
              value={reason}
              onChange={(event) => setReason(event.target.value)}
              className="rounded-md border border-slate-300 px-3 py-2 text-sm dark:border-slate-600 dark:bg-slate-800 dark:text-slate-100"
              rows={3}
            />
            {error ? <p className="text-sm text-red-600 dark:text-red-400">{error}</p> : null}
            <div className="w-48">
              <Button onClick={handleConfirm} loading={submitting}>
                Confirm and pay
              </Button>
            </div>
          </div>
        </div>
      ) : null}
    </div>
  );
}

export default DoctorBookingPage;
