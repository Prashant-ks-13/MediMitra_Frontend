import { Link } from "react-router-dom";
import Button from "../Button.jsx";
import { documentReviewPath } from "../../app/paths.js";

const TYPE_LABELS = {
  LAB_REPORT: "Lab report",
  PRESCRIPTION: "Prescription",
};

const STATUS_CLASSES = {
  UPLOADED: "bg-amber-50 text-amber-700 dark:bg-amber-900/40 dark:text-amber-300",
  EXTRACTED: "bg-brand-50 text-brand-700 dark:bg-brand-900/40 dark:text-brand-300",
  CONFIRMED: "bg-slate-100 text-slate-500 dark:bg-slate-700 dark:text-slate-400",
};

const STATUS_LABELS = {
  UPLOADED: "Processing",
  EXTRACTED: "Ready to review",
  CONFIRMED: "Added to records",
};

function DocumentCard({ document }) {
  return (
    <div className="flex items-center justify-between rounded-xl border border-slate-200 bg-white p-4 shadow-sm dark:border-slate-700 dark:bg-slate-800">
      <div>
        <p className="text-sm font-semibold text-slate-900 dark:text-slate-100">{document.fileName}</p>
        <p className="text-xs text-slate-500 dark:text-slate-400">{TYPE_LABELS[document.documentType]}</p>
        <span className={`mt-1 inline-block rounded-full px-2 py-0.5 text-xs font-medium ${STATUS_CLASSES[document.status]}`}>
          {STATUS_LABELS[document.status]}
        </span>
      </div>
      {document.status === "EXTRACTED" ? (
        <div className="w-28">
          <Link to={documentReviewPath(document.id)}>
            <Button type="button">Review</Button>
          </Link>
        </div>
      ) : null}
    </div>
  );
}

export default DocumentCard;
