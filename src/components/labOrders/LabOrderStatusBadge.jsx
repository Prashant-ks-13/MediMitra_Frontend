const STATUS_CLASSES = {
  BOOKED: "bg-amber-50 text-amber-700",
  SAMPLE_COLLECTED: "bg-brand-50 text-brand-700",
  RESULTS_READY: "bg-brand-50 text-brand-700",
};

const STATUS_LABELS = {
  BOOKED: "Booked",
  SAMPLE_COLLECTED: "Sample collected",
  RESULTS_READY: "Results ready",
};

function LabOrderStatusBadge({ status }) {
  return (
    <span className={`inline-block rounded-full px-2 py-0.5 text-xs font-medium ${STATUS_CLASSES[status]}`}>
      {STATUS_LABELS[status]}
    </span>
  );
}

export default LabOrderStatusBadge;
