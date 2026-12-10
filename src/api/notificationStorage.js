const NOTIFICATIONS_KEY = "medimitra.mock.notifications";

const SEED_NOTIFICATIONS = [
  {
    id: "notif-1",
    type: "REMINDER",
    title: "Upcoming appointment",
    message: "Your consultation with Dr. Anita Rao is in 2 days.",
    createdAt: "2026-12-08T09:00:00+05:30",
    read: false,
  },
  {
    id: "notif-2",
    type: "RESULT_READY",
    title: "Lab results ready",
    message: "Your HbA1c results from MetroPath Diagnostics are ready to view.",
    createdAt: "2026-12-06T14:30:00+05:30",
    read: false,
  },
  {
    id: "notif-3",
    type: "PAYMENT_RECEIPT",
    title: "Payment received",
    message: "We received your payment for the consultation with Dr. Imran Qureshi.",
    createdAt: "2026-12-02T11:15:00+05:30",
    read: true,
  },
  {
    id: "notif-4",
    type: "ALERT",
    title: "New health insight",
    message: "Your assistant flagged a rising trend in blood sugar readings.",
    createdAt: "2026-11-28T18:00:00+05:30",
    read: true,
  },
];

export function readNotifications() {
  const raw = localStorage.getItem(NOTIFICATIONS_KEY);
  return raw ? JSON.parse(raw) : SEED_NOTIFICATIONS;
}

export function writeNotifications(notifications) {
  localStorage.setItem(NOTIFICATIONS_KEY, JSON.stringify(notifications));
}
