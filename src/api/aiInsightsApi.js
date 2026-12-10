import { mockRequest } from "./mockClient.js";
import { readEncounters } from "./medicalRecordsStorage.js";

const SPECIALTY_BY_TEST_CODE = {
  HBA1C: "Endocrinology",
  FBS: "Endocrinology",
  BP_SYS: "Cardiology",
};

function groupObservationsByTestCode() {
  const groups = new Map();
  readEncounters().forEach((encounter) => {
    encounter.observations.forEach((observation) => {
      if (!groups.has(observation.testCode)) {
        groups.set(observation.testCode, []);
      }
      groups.get(observation.testCode).push(observation);
    });
  });
  return groups;
}

function buildInsights() {
  const groups = groupObservationsByTestCode();
  const insights = [];

  groups.forEach((observations, testCode) => {
    const sorted = [...observations].sort((a, b) => new Date(a.observedAt) - new Date(b.observedAt));
    const latest = sorted[sorted.length - 1];
    const previous = sorted.length > 1 ? sorted[sorted.length - 2] : null;

    if (latest.flag === "NORMAL" && (!previous || previous.flag === "NORMAL")) {
      return;
    }

    const severity = latest.flag === "NORMAL" ? "IMPROVED" : "ATTENTION";
    const direction = previous
      ? latest.value > previous.value
        ? "rising"
        : latest.value < previous.value
          ? "falling"
          : "steady"
      : null;

    insights.push({
      id: `insight-${testCode}`,
      testCode,
      testName: latest.testName,
      severity,
      summary:
        severity === "ATTENTION"
          ? `${latest.testName} is${direction ? ` ${direction} and` : ""} outside the normal range (${latest.value} ${latest.unit}).`
          : `${latest.testName} has returned to the normal range (${latest.value} ${latest.unit}).`,
      suggestedSpecialty: severity === "ATTENTION" ? (SPECIALTY_BY_TEST_CODE[testCode] ?? null) : null,
    });
  });

  return insights;
}

export function getInsights() {
  return mockRequest(() => buildInsights());
}

export function getAvailableTestCodes() {
  return mockRequest(() => [...groupObservationsByTestCode().keys()]);
}

export function getTrendSeries(testCode) {
  return mockRequest(() => {
    const groups = groupObservationsByTestCode();
    return (groups.get(testCode) ?? []).sort((a, b) => new Date(a.observedAt) - new Date(b.observedAt));
  });
}
