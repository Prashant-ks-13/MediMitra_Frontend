import { PATHS } from "./paths.js";

export const NAV_SECTIONS = [
  {
    title: "Overview",
    items: [
      { label: "Dashboard", path: PATHS.dashboard, status: "active" },
      { label: "Notifications", path: PATHS.notifications, status: "active" },
    ],
  },
  {
    title: "Health",
    items: [
      { label: "Medical records", path: PATHS.records, status: "active" },
      { label: "Documents", path: PATHS.documents, status: "active" },
      { label: "AI insights", path: PATHS.insights, status: "active" },
      { label: "AI assistant", path: "/assistant", status: "planned" },
    ],
  },
  {
    title: "Bookings",
    items: [
      { label: "Doctors", path: PATHS.doctors, status: "active" },
      { label: "Lab tests", path: PATHS.labs, status: "active" },
      { label: "Payments", path: PATHS.payments, status: "active" },
    ],
  },
  {
    title: "Account",
    items: [
      { label: "Family & caregivers", path: PATHS.family, status: "active" },
      { label: "Consents", path: PATHS.consents, status: "active" },
      { label: "Settings", path: PATHS.settings, status: "active" },
    ],
  },
];
