const CONSENTS_KEY = "medimitra.mock.consents";

const SEED_CONSENTS = [
  {
    id: "consent-1",
    granteeName: "Asha Singh",
    granteeType: "CAREGIVER",
    scopes: ["RECORDS_READ", "BOOKING"],
    purpose: "Follow health progress and book visits",
    validUntil: "2027-06-01T00:00:00+05:30",
    status: "ACTIVE",
  },
];

export function readConsents() {
  const raw = localStorage.getItem(CONSENTS_KEY);
  return raw ? JSON.parse(raw) : SEED_CONSENTS;
}

export function writeConsents(consents) {
  localStorage.setItem(CONSENTS_KEY, JSON.stringify(consents));
}
