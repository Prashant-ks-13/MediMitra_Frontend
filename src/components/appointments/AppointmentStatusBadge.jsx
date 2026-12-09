const STATUS_CLASSES = {
  PENDING_PAYMENT: "bg-amber-50 text-amber-700 dark:bg-amber-900/40 dark:text-amber-300",
  CONFIRMED: "bg-brand-50 text-brand-700 dark:bg-brand-900/40 dark:text-brand-300",
  CANCELLED: "bg-red-50 text-red-700 dark:bg-red-900/40 dark:text-red-300",
};

const STATUS_LABELS = {
  PENDING_PAYMENT: "Pending payment",
  CONFIRMED: "Confirmed",
  CANCELLED: "Cancelled",
};

function AppointmentStatusBadge({ status }) {
  return (
    <span className={`inline-block rounded-full px-2 py-0.5 text-xs font-medium ${STATUS_CLASSES[status]}`}>
      {STATUS_LABELS[status]}
    </span>
  );
}

export default AppointmentStatusBadge;
