import Button from "../Button.jsx";
import { formatDateTime } from "../../lib/formatDate.js";
import { formatMoney } from "../../lib/formatMoney.js";

const STATUS_CLASSES = {
  PENDING: "bg-amber-50 text-amber-700",
  SUCCEEDED: "bg-brand-50 text-brand-700",
  REFUNDED: "bg-slate-100 text-slate-500",
};

function PaymentHistoryCard({ payment, onRefund }) {
  return (
    <div className="flex items-center justify-between rounded-xl border border-slate-200 bg-white p-4 shadow-sm">
      <div>
        <p className="text-sm font-medium text-slate-900">{payment.description}</p>
        <p className="text-xs text-slate-500">{formatDateTime(payment.createdAt)}</p>
      </div>
      <div className="flex items-center gap-3">
        <div className="text-right">
          <p className="text-sm font-semibold text-slate-900">{formatMoney(payment.amount)}</p>
          <span className={`inline-block rounded-full px-2 py-0.5 text-xs font-medium ${STATUS_CLASSES[payment.status]}`}>
            {payment.status}
          </span>
        </div>
        {payment.status === "SUCCEEDED" ? (
          <div className="w-24">
            <Button variant="secondary" onClick={() => onRefund(payment.id)}>
              Refund
            </Button>
          </div>
        ) : null}
      </div>
    </div>
  );
}

export default PaymentHistoryCard;
