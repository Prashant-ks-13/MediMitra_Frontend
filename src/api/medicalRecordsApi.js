import { mockRequest } from "./mockClient.js";
import { readEncounters, writeEncounters } from "./medicalRecordsStorage.js";

export function getTimeline() {
  return mockRequest(() =>
    [...readEncounters()].sort((a, b) => new Date(b.visitAt) - new Date(a.visitAt)),
  );
}

export function getObservationsByTestCode(testCode) {
  return mockRequest(() =>
    readEncounters()
      .flatMap((encounter) => encounter.observations)
      .filter((observation) => observation.testCode === testCode)
      .sort((a, b) => new Date(a.observedAt) - new Date(b.observedAt)),
  );
}

export function addEncounter(encounter) {
  return mockRequest(() => {
    const encounters = readEncounters();
    encounters.push(encounter);
    writeEncounters(encounters);
    return encounter;
  });
}
