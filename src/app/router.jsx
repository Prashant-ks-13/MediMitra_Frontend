import { createBrowserRouter, Navigate } from "react-router-dom";
import { PATHS } from "./paths.js";
import NotFoundPage from "../pages/NotFoundPage.jsx";
import LoginPage from "../pages/auth/LoginPage.jsx";
import SignupPage from "../pages/auth/SignupPage.jsx";
import OtpPage from "../pages/auth/OtpPage.jsx";
import MfaPage from "../pages/auth/MfaPage.jsx";
import DashboardPage from "../pages/dashboard/DashboardPage.jsx";
import RecordsPage from "../pages/records/RecordsPage.jsx";
import DoctorsPage from "../pages/doctors/DoctorsPage.jsx";
import DoctorBookingPage from "../pages/doctors/DoctorBookingPage.jsx";
import AppointmentDetailsPage from "../pages/appointments/AppointmentDetailsPage.jsx";
import FamilyPage from "../pages/family/FamilyPage.jsx";
import ConsentsPage from "../pages/consents/ConsentsPage.jsx";
import LabsPage from "../pages/labs/LabsPage.jsx";
import LabBookingPage from "../pages/labs/LabBookingPage.jsx";
import LabOrderDetailsPage from "../pages/labOrders/LabOrderDetailsPage.jsx";
import PaymentsPage from "../pages/payments/PaymentsPage.jsx";
import PaymentCheckoutPage from "../pages/payments/PaymentCheckoutPage.jsx";
import NotificationsPage from "../pages/notifications/NotificationsPage.jsx";
import SettingsPage from "../pages/settings/SettingsPage.jsx";
import DocumentsPage from "../pages/documents/DocumentsPage.jsx";
import DocumentReviewPage from "../pages/documents/DocumentReviewPage.jsx";
import InsightsPage from "../pages/insights/InsightsPage.jsx";
import ProtectedRoute from "./ProtectedRoute.jsx";
import AppLayout from "./layouts/AppLayout.jsx";
import DoctorLayout from "./layouts/DoctorLayout.jsx";
import DoctorAppointmentsPage from "../pages/doctorPortal/DoctorAppointmentsPage.jsx";
import DoctorAvailabilityPage from "../pages/doctorPortal/DoctorAvailabilityPage.jsx";
import PreVisitSummaryPage from "../pages/doctorPortal/PreVisitSummaryPage.jsx";
import VisitNotesPage from "../pages/doctorPortal/VisitNotesPage.jsx";

export const router = createBrowserRouter([
  {
    path: "/",
    element: <Navigate to={PATHS.login} replace />,
  },
  {
    path: PATHS.login,
    element: <LoginPage />,
  },
  {
    path: PATHS.signup,
    element: <SignupPage />,
  },
  {
    path: PATHS.verifyOtp,
    element: <OtpPage />,
  },
  {
    path: PATHS.mfa,
    element: <MfaPage />,
  },
  {
    element: <ProtectedRoute />,
    children: [
      {
        element: <AppLayout />,
        children: [
          {
            path: PATHS.dashboard,
            element: <DashboardPage />,
          },
          {
            path: PATHS.records,
            element: <RecordsPage />,
          },
          {
            path: PATHS.doctors,
            element: <DoctorsPage />,
          },
          {
            path: PATHS.doctorBooking,
            element: <DoctorBookingPage />,
          },
          {
            path: PATHS.appointmentDetails,
            element: <AppointmentDetailsPage />,
          },
          {
            path: PATHS.family,
            element: <FamilyPage />,
          },
          {
            path: PATHS.consents,
            element: <ConsentsPage />,
          },
          {
            path: PATHS.labs,
            element: <LabsPage />,
          },
          {
            path: PATHS.labBooking,
            element: <LabBookingPage />,
          },
          {
            path: PATHS.labOrderDetails,
            element: <LabOrderDetailsPage />,
          },
          {
            path: PATHS.payments,
            element: <PaymentsPage />,
          },
          {
            path: PATHS.paymentCheckout,
            element: <PaymentCheckoutPage />,
          },
          {
            path: PATHS.notifications,
            element: <NotificationsPage />,
          },
          {
            path: PATHS.settings,
            element: <SettingsPage />,
          },
          {
            path: PATHS.documents,
            element: <DocumentsPage />,
          },
          {
            path: PATHS.documentReview,
            element: <DocumentReviewPage />,
          },
          {
            path: PATHS.insights,
            element: <InsightsPage />,
          },
        ],
      },
      {
        element: <DoctorLayout />,
        children: [
          {
            path: PATHS.doctorAppointments,
            element: <DoctorAppointmentsPage />,
          },
          {
            path: PATHS.doctorAvailability,
            element: <DoctorAvailabilityPage />,
          },
          {
            path: PATHS.doctorAppointmentSummary,
            element: <PreVisitSummaryPage />,
          },
          {
            path: PATHS.doctorAppointmentNotes,
            element: <VisitNotesPage />,
          },
        ],
      },
    ],
  },
  {
    path: "*",
    element: <NotFoundPage />,
  },
]);
