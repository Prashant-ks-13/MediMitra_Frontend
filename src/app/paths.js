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
  family: "/family",
  consents: "/consents",
  labs: "/labs",
  labBooking: "/labs/:labId/book",
  labOrderDetails: "/lab-orders/:orderId",
  payments: "/payments",
  paymentCheckout: "/payments/:paymentId/checkout",
  notifications: "/notifications",
  settings: "/settings",
  documents: "/documents",
  documentReview: "/documents/:documentId/review",
  insights: "/insights",
  doctorAvailability: "/doctor/availability",
  doctorAppointments: "/doctor/appointments",
  doctorAppointmentSummary: "/doctor/appointments/:appointmentId/summary",
  doctorAppointmentNotes: "/doctor/appointments/:appointmentId/notes",
};

export function doctorAppointmentSummaryPath(appointmentId) {
  return `/doctor/appointments/${appointmentId}/summary`;
}

export function doctorAppointmentNotesPath(appointmentId) {
  return `/doctor/appointments/${appointmentId}/notes`;
}

export function documentReviewPath(documentId) {
  return `/documents/${documentId}/review`;
}

export function paymentCheckoutPath(paymentId) {
  return `/payments/${paymentId}/checkout`;
}

export function doctorBookingPath(doctorId) {
  return `/doctors/${doctorId}/book`;
}

export function appointmentDetailsPath(appointmentId) {
  return `/appointments/${appointmentId}`;
}

export function labBookingPath(labId) {
  return `/labs/${labId}/book`;
}

export function labOrderDetailsPath(orderId) {
  return `/lab-orders/${orderId}`;
}
