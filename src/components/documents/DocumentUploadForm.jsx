import { useState } from "react";
import FormField from "../FormField.jsx";
import Input from "../Input.jsx";
import Button from "../Button.jsx";
import { DOCUMENT_TYPES } from "../../api/documentsApi.js";

const TYPE_LABELS = {
  LAB_REPORT: "Lab report",
  PRESCRIPTION: "Prescription",
};

function DocumentUploadForm({ onUpload }) {
  const [fileName, setFileName] = useState("");
  const [documentType, setDocumentType] = useState(DOCUMENT_TYPES[0]);
  const [encounterDate, setEncounterDate] = useState("");
  const [submitting, setSubmitting] = useState(false);

  function handleFileChange(event) {
    const file = event.target.files?.[0];
    if (file) {
      setFileName(file.name);
    }
  }

  async function handleSubmit(event) {
    event.preventDefault();
    setSubmitting(true);
    try {
      await onUpload({ fileName, documentType, encounterDate });
      setFileName("");
      setEncounterDate("");
    } finally {
      setSubmitting(false);
    }
  }

  return (
    <form
      className="flex flex-col gap-4 rounded-xl border border-slate-200 bg-white p-4 shadow-sm dark:border-slate-700 dark:bg-slate-800"
      onSubmit={handleSubmit}
    >
      <p className="text-sm font-semibold text-slate-700 dark:text-slate-300">Upload a document</p>
      <FormField label="File" id="file">
        <input id="file" type="file" required onChange={handleFileChange} className="text-sm dark:text-slate-300" />
      </FormField>
      <FormField label="Document type" id="documentType">
        <select
          id="documentType"
          value={documentType}
          onChange={(event) => setDocumentType(event.target.value)}
          className="rounded-md border border-slate-300 px-3 py-2 text-sm dark:border-slate-600 dark:bg-slate-800 dark:text-slate-100"
        >
          {DOCUMENT_TYPES.map((type) => (
            <option key={type} value={type}>
              {TYPE_LABELS[type]}
            </option>
          ))}
        </select>
      </FormField>
      <FormField label="Visit or report date" id="encounterDate">
        <Input
          id="encounterDate"
          type="date"
          required
          value={encounterDate}
          onChange={(event) => setEncounterDate(event.target.value)}
        />
      </FormField>
      <div className="w-32">
        <Button type="submit" loading={submitting} disabled={!fileName}>
          Upload
        </Button>
      </div>
    </form>
  );
}

export default DocumentUploadForm;
