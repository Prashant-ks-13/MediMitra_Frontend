import { mockRequest } from "./mockClient.js";

const MOCK_DOCTORS = [
  {
    id: "doc-1",
    fullName: "Dr. Anita Rao",
    specialty: "Endocrinology",
    city: "Mumbai",
    clinicName: "Sunrise Diabetes Clinic",
    consultationFee: 80000,
    rating: 4.8,
  },
  {
    id: "doc-2",
    fullName: "Dr. Imran Qureshi",
    specialty: "General Physician",
    city: "Mumbai",
    clinicName: "Family Care Centre",
    consultationFee: 50000,
    rating: 4.6,
  },
  {
    id: "doc-3",
    fullName: "Dr. Priya Nair",
    specialty: "Cardiology",
    city: "Bengaluru",
    clinicName: "HeartWell Hospital",
    consultationFee: 120000,
    rating: 4.9,
  },
  {
    id: "doc-4",
    fullName: "Dr. Karan Mehta",
    specialty: "Dermatology",
    city: "Delhi",
    clinicName: "Skin & Glow Clinic",
    consultationFee: 70000,
    rating: 4.5,
  },
  {
    id: "doc-5",
    fullName: "Dr. Leela Iyer",
    specialty: "Pediatrics",
    city: "Bengaluru",
    clinicName: "Little Steps Clinic",
    consultationFee: 60000,
    rating: 4.7,
  },
  {
    id: "doc-6",
    fullName: "Dr. Rohan Verma",
    specialty: "Orthopedics",
    city: "Delhi",
    clinicName: "Mobility Ortho Centre",
    consultationFee: 90000,
    rating: 4.4,
  },
];

export function getSpecialties() {
  return [...new Set(MOCK_DOCTORS.map((doctor) => doctor.specialty))];
}

export function getCities() {
  return [...new Set(MOCK_DOCTORS.map((doctor) => doctor.city))];
}

export function getDoctors({ specialty, city } = {}) {
  return mockRequest(() =>
    MOCK_DOCTORS.filter(
      (doctor) => (!specialty || doctor.specialty === specialty) && (!city || doctor.city === city),
    ),
  );
}

export function getDoctor(doctorId) {
  return mockRequest(() => MOCK_DOCTORS.find((doctor) => doctor.id === doctorId) ?? null);
}
