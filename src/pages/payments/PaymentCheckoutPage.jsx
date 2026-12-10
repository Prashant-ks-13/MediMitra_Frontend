import { useEffect, useState } from "react";
import { useNavigate, useParams } from "react-router-dom";
import { getPayment, confirmPayment } from "../../api/paymentsApi.js";
import { confirmPayment as confirmAppointmentPayment } from "../../api/schedulingApi.js";
import PaymentMethodSelector from "../../components/payments/PaymentMethodSelector.jsx";
import Button from "../../components/Button.jsx";
import { formatMoney } from "../../lib/formatMoney.js";
import { appointmentDetailsPath, labOrderDetailsPath } from "../../app/paths.js";

function PaymentCheckoutPage() {
  const { paymentId } = useParams();
  const navigate = useNavigate();
  const [payment, setPayment] = useState(undefined);
  const [method, setMethod] = useState("UPI");
  const [submitting, setSubmitting] = useState(false);

  useEffect(() => {
    getPayment(paymentId).then(setPayment);
  }, [paymentId]);

  async function handlePay() {
    setSubmitting(true);
    try {
      const updated = await confirmPayment(paymentId, method);
      if (updated.type === "APPOINTMENT") {
        await confirmAppointmentPayment(updated.referenceId);
        navigate(appointmentDetailsPath(updated.referenceId));
      } else if (updated.type === "LAB_ORDER") {
        navigate(labOrderDetailsPath(updated.referenceId));
      }
    } finally {
      setSubmitting(false);
    }
  }

  if (payment === undefined) {
    return <p className="text-sm text-slate-400 dark:text-slate-500">Loading…</p>;
  }

  if (payment === null) {
    return <p className="text-sm text-slate-400 dark:text-slate-500">Payment not found.</p>;
  }

  return (
    <div className="flex flex-col gap-6">
      <h1 className="text-xl font-semibold text-slate-900 dark:text-slate-100">Checkout</h1>

      <div className="max-w-md rounded-xl border border-slate-200 bg-white p-6 shadow-sm dark:border-slate-700 dark:bg-slate-800">
        <p className="text-sm text-slate-500 dark:text-slate-400">{payment.description}</p>
        <p className="mt-1 text-2xl font-semibold text-slate-900 dark:text-slate-100">{formatMoney(payment.amount)}</p>

        <p className="mt-6 mb-2 text-sm font-semibold text-slate-700 dark:text-slate-300">Pay with</p>
        <PaymentMethodSelector method={method} onChange={setMethod} />

        <div className="mt-6 w-40">
          <Button onClick={handlePay} loading={submitting}>
            Pay now
          </Button>
        </div>
      </div>
    </div>
  );
}

export default PaymentCheckoutPage;
