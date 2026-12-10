import { mockRequest } from "./mockClient.js";
import { readExtractions, writeExtractions } from "./documentIntelligenceStorage.js";
import { markDocumentStatus } from "./documentsApi.js";
import { addEncounter } from "./medicalRecordsApi.js";

const LAB_REPORT_CANDIDATES = [
  { testCode: "HBA1C", testName: "HbA1c", value: 6.9, unit: "%", refLow: 4, refHigh: 5.6, confidence: 0.94 },
  {
    testCode: "FBS",
    testName: "Fasting blood sugar",
    value: 119,
    unit: "mg/dL",
    refLow: 70,
    refHigh: 100,
    confidence: 0.91,
  },
];

const PRESCRIPTION_CANDIDATES = [
  { medicineName: "Metformin", dosage: "500mg", frequency: "Twice daily", durationDays: 30, confidence: 0.88 },
];

function computeFlag(value, refLow, refHigh) {
  if (value < refLow) return "LOW";
  if (value > refHigh) return "HIGH";
  return "NORMAL";
}

export function requestExtraction(document) {
  return mockRequest(async () => {
    const extractions = readExtractions();
    const extraction = {
      id: `extraction-${Date.now()}`,
      documentId: document.id,
      status: "PENDING_REVIEW",
      observations: document.documentType === "LAB_REPORT" ? LAB_REPORT_CANDIDATES.map((c) => ({ ...c })) : [],
      medicines: document.documentType === "PRESCRIPTION" ? PRESCRIPTION_CANDIDATES.map((c) => ({ ...c })) : [],
    };
    extractions.push(extraction);
    writeExtractions(extractions);
    await markDocumentStatus(document.id, "EXTRACTED");
    return extraction;
  });
}

export function getExtractionByDocument(documentId) {
  return mockRequest(() => readExtractions().find((entry) => entry.documentId === documentId) ?? null);
}

export function confirmExtraction({ document, extraction, observations, medicines }) {
  return mockRequest(async () => {
    const now = new Date().toISOString();
    const encounter = {
      id: `enc-doc-${Date.now()}`,
      visitAt: document.encounterDate || now,
      doctorName: "Uploaded document",
      specialty: "Self-reported",
      chiefComplaint: document.documentType === "LAB_REPORT" ? "Lab report upload" : "Prescription upload",
      doctorNotes: "Added automatically from an uploaded document after your review.",
      source: "DOCUMENT_UPLOAD",
      observations: observations.map((observation, index) => ({
        id: `obs-doc-${Date.now()}-${index}`,
        testCode: observation.testCode,
        testName: observation.testName,
        value: observation.value,
        unit: observation.unit,
        refLow: observation.refLow,
        refHigh: observation.refHigh,
        flag: computeFlag(observation.value, observation.refLow, observation.refHigh),
        observedAt: document.encounterDate || now,
      })),
      prescription:
        medicines.length > 0
          ? { id: `rx-doc-${Date.now()}`, items: medicines.map(({ confidence, ...item }) => item) }
          : null,
    };

    await addEncounter(encounter);

    const extractions = readExtractions();
    const stored = extractions.find((entry) => entry.id === extraction.id);
    if (stored) {
      stored.status = "CONFIRMED";
      writeExtractions(extractions);
    }
    await markDocumentStatus(document.id, "CONFIRMED");
    return encounter;
  });
}
