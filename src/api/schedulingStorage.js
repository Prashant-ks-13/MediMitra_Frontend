const APPOINTMENTS_KEY = "medimitra.mock.appointments";

export function readAppointments() {
  const raw = localStorage.getItem(APPOINTMENTS_KEY);
  return raw ? JSON.parse(raw) : [];
}

export function writeAppointments(appointments) {
  localStorage.setItem(APPOINTMENTS_KEY, JSON.stringify(appointments));
}
