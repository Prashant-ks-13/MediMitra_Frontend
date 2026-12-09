const PAYMENTS_KEY = "medimitra.mock.payments";

export function readPayments() {
  const raw = localStorage.getItem(PAYMENTS_KEY);
  return raw ? JSON.parse(raw) : [];
}

export function writePayments(payments) {
  localStorage.setItem(PAYMENTS_KEY, JSON.stringify(payments));
}
