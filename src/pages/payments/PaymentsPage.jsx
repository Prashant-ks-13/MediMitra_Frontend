import { useEffect, useState } from "react";
import { getPayments, refundPayment } from "../../api/paymentsApi.js";
import PaymentHistoryCard from "../../components/payments/PaymentHistoryCard.jsx";

function PaymentsPage() {
  const [payments, setPayments] = useState(null);

  useEffect(() => {
    getPayments().then(setPayments);
  }, []);

  async function handleRefund(paymentId) {
    const updated = await refundPayment(paymentId);
    setPayments((prev) => prev.map((payment) => (payment.id === paymentId ? updated : payment)));
  }

  return (
    <div className="flex flex-col gap-6">
      <div>
        <h1 className="text-xl font-semibold text-slate-900 dark:text-slate-100">Payments</h1>
        <p className="mt-1 text-sm text-slate-500 dark:text-slate-400">Your payment and refund history.</p>
      </div>

      {!payments ? (
        <p className="text-sm text-slate-400 dark:text-slate-500">Loading…</p>
      ) : payments.length === 0 ? (
        <p className="text-sm text-slate-400 dark:text-slate-500">No payments yet.</p>
      ) : (
        <div className="flex flex-col gap-3">
          {payments.map((payment) => (
            <PaymentHistoryCard key={payment.id} payment={payment} onRefund={handleRefund} />
          ))}
        </div>
      )}
    </div>
  );
}

export default PaymentsPage;
