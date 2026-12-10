const DOCUMENTS_KEY = "medimitra.mock.documents";

export function readDocuments() {
  const raw = localStorage.getItem(DOCUMENTS_KEY);
  return raw ? JSON.parse(raw) : [];
}

export function writeDocuments(documents) {
  localStorage.setItem(DOCUMENTS_KEY, JSON.stringify(documents));
}
