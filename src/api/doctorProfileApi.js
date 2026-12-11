import { mockRequest } from "./mockClient.js";

const MY_DOCTOR_PROFILE = {
  id: "me-doctor",
  fullName: "Dr. You",
  specialty: "General Physician",
  clinicName: "MediMitra Clinic",
};

export function getMyDoctorProfile() {
  return mockRequest(() => MY_DOCTOR_PROFILE);
}
