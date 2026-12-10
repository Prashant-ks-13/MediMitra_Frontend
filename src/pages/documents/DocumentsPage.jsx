import { useEffect, useState } from "react";
import { getDocuments, uploadDocument } from "../../api/documentsApi.js";
import { requestExtraction } from "../../api/documentIntelligenceApi.js";
import DocumentUploadForm from "../../components/documents/DocumentUploadForm.jsx";
import DocumentCard from "../../components/documents/DocumentCard.jsx";

function DocumentsPage() {
  const [documents, setDocuments] = useState(null);

  useEffect(() => {
    getDocuments().then(setDocuments);
  }, []);

  async function handleUpload(form) {
    const document = await uploadDocument(form);
    setDocuments((prev) => [document, ...(prev ?? [])]);
    const extraction = await requestExtraction(document);
    setDocuments((prev) =>
      prev.map((entry) => (entry.id === document.id ? { ...entry, status: "EXTRACTED" } : entry)),
    );
    return extraction;
  }

  return (
    <div className="flex flex-col gap-6">
      <div>
        <h1 className="text-xl font-semibold text-slate-900 dark:text-slate-100">Documents</h1>
        <p className="mt-1 text-sm text-slate-500 dark:text-slate-400">
          Upload lab reports and prescriptions; confirmed values flow into your records.
        </p>
      </div>

      <div className="grid grid-cols-1 gap-4 lg:grid-cols-3">
        <div className="flex flex-col gap-3 lg:col-span-2">
          {!documents ? (
            <p className="text-sm text-slate-400 dark:text-slate-500">Loading…</p>
          ) : documents.length === 0 ? (
            <p className="text-sm text-slate-400 dark:text-slate-500">No documents uploaded yet.</p>
          ) : (
            documents.map((document) => <DocumentCard key={document.id} document={document} />)
          )}
        </div>
        <DocumentUploadForm onUpload={handleUpload} />
      </div>
    </div>
  );
}

export default DocumentsPage;
