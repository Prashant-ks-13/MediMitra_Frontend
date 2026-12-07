export const PATHS = {
  login: "/login",
  signup: "/signup",
  verifyOtp: "/verify-otp",
  mfa: "/mfa",
  dashboard: "/dashboard",
  records: "/records",
  doctors: "/doctors",
  doctorBooking: "/doctors/:doctorId/book",
  appointmentDetails: "/appointments/:appointmentId",
};

export function doctorBookingPath(doctorId) {
  return `/doctors/${doctorId}/book`;
}

export function appointmentDetailsPath(appointmentId) {
  return `/appointments/${appointmentId}`;
}
