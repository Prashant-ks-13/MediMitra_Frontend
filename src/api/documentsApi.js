import { mockRequest } from "./mockClient.js";
import { readDocuments, writeDocuments } from "./documentStorage.js";

export const DOCUMENT_TYPES = ["LAB_REPORT", "PRESCRIPTION"];

export function uploadDocument({ fileName, documentType, encounterDate }) {
  return mockRequest(() => {
    const documents = readDocuments();
    const document = {
      id: `doc-${Date.now()}`,
      fileName,
      documentType,
      encounterDate,
      status: "UPLOADED",
      uploadedAt: new Date().toISOString(),
    };
    documents.push(document);
    writeDocuments(documents);
    return document;
  });
}

export function getDocuments() {
  return mockRequest(() =>
    [...readDocuments()].sort((a, b) => new Date(b.uploadedAt) - new Date(a.uploadedAt)),
  );
}

export function getDocument(documentId) {
  return mockRequest(() => readDocuments().find((document) => document.id === documentId) ?? null);
}

export function markDocumentStatus(documentId, status) {
  return mockRequest(() => {
    const documents = readDocuments();
    const document = documents.find((entry) => entry.id === documentId);
    if (document) {
      document.status = status;
      writeDocuments(documents);
    }
    return document;
  });
}
