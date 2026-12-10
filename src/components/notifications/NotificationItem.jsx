import { formatDateTime } from "../../lib/formatDate.js";

const TYPE_LABELS = {
  REMINDER: "Reminder",
  RESULT_READY: "Result ready",
  PAYMENT_RECEIPT: "Payment receipt",
  ALERT: "Alert",
};

function NotificationItem({ notification, onMarkRead }) {
  return (
    <button
      type="button"
      onClick={() => !notification.read && onMarkRead(notification.id)}
      className={`flex w-full items-start justify-between gap-4 rounded-xl border p-4 text-left shadow-sm ${
        notification.read
          ? "border-slate-200 bg-white dark:border-slate-700 dark:bg-slate-800"
          : "border-brand-300 bg-brand-50 dark:border-brand-600 dark:bg-brand-900/30"
      }`}
    >
      <div>
        <span className="text-xs font-semibold uppercase tracking-wide text-brand-600 dark:text-brand-400">
          {TYPE_LABELS[notification.type]}
        </span>
        <p className="mt-1 text-sm font-medium text-slate-900 dark:text-slate-100">{notification.title}</p>
        <p className="mt-1 text-sm text-slate-600 dark:text-slate-300">{notification.message}</p>
      </div>
      <p className="shrink-0 text-xs text-slate-400 dark:text-slate-500">{formatDateTime(notification.createdAt)}</p>
    </button>
  );
}

export default NotificationItem;
