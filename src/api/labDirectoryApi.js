import { mockRequest } from "./mockClient.js";

const MOCK_LABS = [
  { id: "lab-1", name: "MetroPath Diagnostics", city: "Mumbai", homeCollection: true },
  { id: "lab-2", name: "ClearView Labs", city: "Bengaluru", homeCollection: true },
  { id: "lab-3", name: "CityCare Pathology", city: "Delhi", homeCollection: false },
];

const MOCK_TESTS = {
  "lab-1": [
    { id: "test-1", name: "HbA1c", category: "Diabetes", price: 60000 },
    { id: "test-2", name: "Fasting blood sugar", category: "Diabetes", price: 25000 },
    { id: "test-3", name: "Lipid profile", category: "Heart", price: 80000 },
  ],
  "lab-2": [
    { id: "test-4", name: "Thyroid profile (TSH, T3, T4)", category: "Thyroid", price: 90000 },
    { id: "test-5", name: "Complete blood count", category: "General", price: 40000 },
  ],
  "lab-3": [
    { id: "test-6", name: "Liver function test", category: "Liver", price: 70000 },
    { id: "test-7", name: "Vitamin D", category: "General", price: 150000 },
  ],
};

export function getLabs() {
  return mockRequest(() => MOCK_LABS);
}

export function getLab(labId) {
  return mockRequest(() => MOCK_LABS.find((lab) => lab.id === labId) ?? null);
}

export function getLabTests(labId) {
  return mockRequest(() => MOCK_TESTS[labId] ?? []);
}
