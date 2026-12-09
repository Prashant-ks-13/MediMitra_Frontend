const FAMILY_KEY = "medimitra.mock.family";

const SEED_FAMILY = [
  {
    id: "fam-1",
    caregiverName: "Asha Singh",
    caregiverEmail: "asha@example.com",
    relationship: "Daughter",
    status: "ACTIVE",
  },
];

export function readFamily() {
  const raw = localStorage.getItem(FAMILY_KEY);
  return raw ? JSON.parse(raw) : SEED_FAMILY;
}

export function writeFamily(members) {
  localStorage.setItem(FAMILY_KEY, JSON.stringify(members));
}
