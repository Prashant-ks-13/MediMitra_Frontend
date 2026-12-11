import { mockRequest } from "./mockClient.js";
import { readAvailabilityRules, writeAvailabilityRules } from "./doctorAvailabilityStorage.js";

export const DAYS_OF_WEEK = ["Sunday", "Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday"];

export function getAvailability() {
  return mockRequest(() =>
    [...readAvailabilityRules()].sort((a, b) => a.dayOfWeek - b.dayOfWeek),
  );
}

export function addAvailabilityRule({ dayOfWeek, startTime, endTime }) {
  return mockRequest(() => {
    const rules = readAvailabilityRules();
    const rule = { id: `avail-${Date.now()}`, dayOfWeek: Number(dayOfWeek), startTime, endTime };
    rules.push(rule);
    writeAvailabilityRules(rules);
    return rule;
  });
}

export function removeAvailabilityRule(ruleId) {
  return mockRequest(() => {
    const rules = readAvailabilityRules().filter((rule) => rule.id !== ruleId);
    writeAvailabilityRules(rules);
    return true;
  });
}
