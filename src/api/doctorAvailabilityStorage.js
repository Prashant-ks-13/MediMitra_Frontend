const AVAILABILITY_KEY = "medimitra.mock.doctorAvailability";

const SEED_RULES = [
  { id: "avail-1", dayOfWeek: 1, startTime: "09:00", endTime: "13:00" },
  { id: "avail-2", dayOfWeek: 3, startTime: "09:00", endTime: "13:00" },
  { id: "avail-3", dayOfWeek: 5, startTime: "14:00", endTime: "18:00" },
];

export function readAvailabilityRules() {
  const raw = localStorage.getItem(AVAILABILITY_KEY);
  return raw ? JSON.parse(raw) : SEED_RULES;
}

export function writeAvailabilityRules(rules) {
  localStorage.setItem(AVAILABILITY_KEY, JSON.stringify(rules));
}
