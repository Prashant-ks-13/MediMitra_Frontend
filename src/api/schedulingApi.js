import { mockRequest } from "./mockClient.js";
import { readAppointments, writeAppointments } from "./schedulingStorage.js";
import { ApiError } from "./ApiError.js";

const SLOT_HOURS = [10, 13, 16];
const DAYS_AHEAD = 5;

function generateSlots(doctorId) {
  const slots = [];
  const now = new Date();
  for (let dayOffset = 1; dayOffset <= DAYS_AHEAD; dayOffset += 1) {
    const day = new Date(now);
    day.setDate(now.getDate() + dayOffset);
    SLOT_HOURS.forEach((hour) => {
      const startAt = new Date(day);
      startAt.setHours(hour, 0, 0, 0);
      slots.push({
        id: `${doctorId}-${startAt.toISOString()}`,
        doctorId,
        startAt: startAt.toISOString(),
      });
    });
  }
  return slots;
}

export function getDoctorSlots(doctorId) {
  return mockRequest(() => {
    const booked = new Set(readAppointments().map((appointment) => appointment.slotId));
    return generateSlots(doctorId).filter((slot) => !booked.has(slot.id));
  });
}

export function bookAppointment({ doctor, slot, mode, reason, patientEmail }) {
  return mockRequest(() => {
    const appointments = readAppointments();
    if (appointments.some((appointment) => appointment.slotId === slot.id)) {
      throw new ApiError("This slot was just taken. Please pick another.", "SLOT_UNAVAILABLE");
    }
    const appointment = {
      id: `appt-${Date.now()}`,
      doctorId: doctor.id,
      doctorName: doctor.fullName,
      specialty: doctor.specialty,
      slotId: slot.id,
      scheduledAt: slot.startAt,
      mode,
      reason,
      patientEmail,
      status: "PENDING_PAYMENT",
      consultationFee: doctor.consultationFee,
    };
    appointments.push(appointment);
    writeAppointments(appointments);
    return appointment;
  });
}

export function confirmPayment(appointmentId) {
  return mockRequest(() => {
    const appointments = readAppointments();
    const appointment = appointments.find((entry) => entry.id === appointmentId);
    if (!appointment) {
      throw new ApiError("Appointment not found.", "NOT_FOUND");
    }
    appointment.status = "CONFIRMED";
    writeAppointments(appointments);
    return appointment;
  });
}

export function getAppointment(appointmentId) {
  return mockRequest(() => readAppointments().find((entry) => entry.id === appointmentId) ?? null);
}

const QUEUE_STATUSES = ["CONFIRMED", "CHECKED_IN", "COMPLETED"];

export function getAppointmentQueue() {
  return mockRequest(() =>
    readAppointments()
      .filter((appointment) => QUEUE_STATUSES.includes(appointment.status))
      .sort((a, b) => new Date(a.scheduledAt) - new Date(b.scheduledAt)),
  );
}

export function checkInAppointment(appointmentId) {
  return mockRequest(() => {
    const appointments = readAppointments();
    const appointment = appointments.find((entry) => entry.id === appointmentId);
    if (!appointment) {
      throw new ApiError("Appointment not found.", "NOT_FOUND");
    }
    appointment.status = "CHECKED_IN";
    writeAppointments(appointments);
    return appointment;
  });
}

export function completeAppointment(appointmentId) {
  return mockRequest(() => {
    const appointments = readAppointments();
    const appointment = appointments.find((entry) => entry.id === appointmentId);
    if (!appointment) {
      throw new ApiError("Appointment not found.", "NOT_FOUND");
    }
    appointment.status = "COMPLETED";
    writeAppointments(appointments);
    return appointment;
  });
}
