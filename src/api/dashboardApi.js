import { mockRequest } from "./mockClient.js";

const MOCK_OVERVIEW = {
  stats: {
    familyMembers: 2,
    activeConsents: 3,
    pendingLabResults: 1,
  },
  upcomingAppointments: [
    {
      id: "appt-1",
      doctorName: "Dr. Anita Rao",
      specialty: "Endocrinology",
      scheduledAt: "2026-12-10T10:00:00+05:30",
      mode: "IN_PERSON",
    },
    {
      id: "appt-2",
      doctorName: "Dr. Imran Qureshi",
      specialty: "General Physician",
      scheduledAt: "2026-12-15T16:30:00+05:30",
      mode: "VIDEO",
    },
  ],
  recentInsights: [
    {
      id: "insight-1",
      severity: "ATTENTION",
      summary: "HbA1c has been rising over the last three readings.",
      suggestedSpecialty: "Endocrinology",
    },
    {
      id: "insight-2",
      severity: "IMPROVED",
      summary: "Blood pressure is back within the normal range.",
      suggestedSpecialty: null,
    },
  ],
};

export function getDashboardOverview() {
  return mockRequest(() => MOCK_OVERVIEW);
}
