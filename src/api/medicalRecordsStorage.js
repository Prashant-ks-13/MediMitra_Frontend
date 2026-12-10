const ENCOUNTERS_KEY = "medimitra.mock.encounters";

const SEED_ENCOUNTERS = [
  {
    id: "enc-3",
    visitAt: "2026-11-20T09:30:00+05:30",
    doctorName: "Dr. Anita Rao",
    specialty: "Endocrinology",
    chiefComplaint: "Follow-up for rising blood sugar",
    doctorNotes: "Fasting glucose still elevated. Adjusting metformin dose and rechecking in 6 weeks.",
    source: "VISIT",
    observations: [
      {
        id: "obs-5",
        testCode: "HBA1C",
        testName: "HbA1c",
        value: 7.4,
        unit: "%",
        refLow: 4,
        refHigh: 5.6,
        flag: "HIGH",
        observedAt: "2026-11-20T09:00:00+05:30",
      },
      {
        id: "obs-6",
        testCode: "FBS",
        testName: "Fasting blood sugar",
        value: 138,
        unit: "mg/dL",
        refLow: 70,
        refHigh: 100,
        flag: "HIGH",
        observedAt: "2026-11-20T09:00:00+05:30",
      },
    ],
    prescription: {
      id: "rx-3",
      items: [{ medicineName: "Metformin", dosage: "500mg", frequency: "Twice daily", durationDays: 42 }],
    },
  },
  {
    id: "enc-2",
    visitAt: "2026-09-02T11:00:00+05:30",
    doctorName: "Dr. Imran Qureshi",
    specialty: "General Physician",
    chiefComplaint: "Routine annual check-up",
    doctorNotes: "Blood pressure improved since last visit. Continue current medication.",
    source: "VISIT",
    observations: [
      {
        id: "obs-3",
        testCode: "BP_SYS",
        testName: "Blood pressure (systolic)",
        value: 124,
        unit: "mmHg",
        refLow: 90,
        refHigh: 120,
        flag: "NORMAL",
        observedAt: "2026-09-02T10:45:00+05:30",
      },
    ],
    prescription: null,
  },
  {
    id: "enc-1",
    visitAt: "2026-05-14T15:15:00+05:30",
    doctorName: "Dr. Anita Rao",
    specialty: "Endocrinology",
    chiefComplaint: "Initial diabetes screening",
    doctorNotes: "Early signs of insulin resistance. Lifestyle changes recommended before medication.",
    source: "VISIT",
    observations: [
      {
        id: "obs-1",
        testCode: "HBA1C",
        testName: "HbA1c",
        value: 6.1,
        unit: "%",
        refLow: 4,
        refHigh: 5.6,
        flag: "HIGH",
        observedAt: "2026-05-14T15:00:00+05:30",
      },
    ],
    prescription: null,
  },
];

export function readEncounters() {
  const raw = localStorage.getItem(ENCOUNTERS_KEY);
  return raw ? JSON.parse(raw) : SEED_ENCOUNTERS;
}

export function writeEncounters(encounters) {
  localStorage.setItem(ENCOUNTERS_KEY, JSON.stringify(encounters));
}
