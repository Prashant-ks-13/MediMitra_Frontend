const EXTRACTIONS_KEY = "medimitra.mock.extractions";

export function readExtractions() {
  const raw = localStorage.getItem(EXTRACTIONS_KEY);
  return raw ? JSON.parse(raw) : [];
}

export function writeExtractions(extractions) {
  localStorage.setItem(EXTRACTIONS_KEY, JSON.stringify(extractions));
}
