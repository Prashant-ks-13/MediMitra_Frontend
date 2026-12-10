import { useEffect, useState } from "react";
import { useNavigate, useParams } from "react-router-dom";
import { getDocument } from "../../api/documentsApi.js";
import { getExtractionByDocument, confirmExtraction } from "../../api/documentIntelligenceApi.js";
import ExtractedObservationField from "../../components/documents/ExtractedObservationField.jsx";
import ExtractedMedicineField from "../../components/documents/ExtractedMedicineField.jsx";
import Button from "../../components/Button.jsx";
import { PATHS } from "../../app/paths.js";

function DocumentReviewPage() {
  const { documentId } = useParams();
  const navigate = useNavigate();
  const [document, setDocument] = useState(undefined);
  const [extraction, setExtraction] = useState(undefined);
  const [observations, setObservations] = useState([]);
  const [submitting, setSubmitting] = useState(false);

  useEffect(() => {
    getDocument(documentId).then(setDocument);
    getExtractionByDocument(documentId).then((result) => {
      setExtraction(result);
      setObservations(result?.observations ?? []);
    });
  }, [documentId]);

  function updateObservation(index, updated) {
    setObservations((prev) => prev.map((entry, i) => (i === index ? updated : entry)));
  }

  async function handleConfirm() {
    setSubmitting(true);
    try {
      await confirmExtraction({ document, extraction, observations, medicines: extraction.medicines });
      navigate(PATHS.records);
    } finally {
      setSubmitting(false);
    }
  }

  if (document === undefined || extraction === undefined) {
    return <p className="text-sm text-slate-400 dark:text-slate-500">Loading…</p>;
  }

  return (
    <div className="flex flex-col gap-6">
      <div>
        <h1 className="text-xl font-semibold text-slate-900 dark:text-slate-100">Review extracted values</h1>
        <p className="mt-1 text-sm text-slate-500 dark:text-slate-400">{document.fileName}</p>
      </div>

      <div className="max-w-xl rounded-xl border border-slate-200 bg-white p-6 shadow-sm dark:border-slate-700 dark:bg-slate-800">
        {observations.length > 0 ? (
          <div className="mb-4 flex flex-col gap-2">
            <p className="text-sm font-semibold text-slate-700 dark:text-slate-300">Lab values</p>
            {observations.map((observation, index) => (
              <ExtractedObservationField
                key={observation.testCode}
                observation={observation}
                onChange={(updated) => updateObservation(index, updated)}
              />
            ))}
          </div>
        ) : null}

        {extraction.medicines.length > 0 ? (
          <div className="mb-4 flex flex-col gap-2">
            <p className="text-sm font-semibold text-slate-700 dark:text-slate-300">Medicines</p>
            {extraction.medicines.map((medicine) => (
              <ExtractedMedicineField key={medicine.medicineName} medicine={medicine} />
            ))}
          </div>
        ) : null}

        <div className="w-48">
          <Button onClick={handleConfirm} loading={submitting}>
            Confirm and save
          </Button>
        </div>
      </div>
    </div>
  );
}

export default DocumentReviewPage;
