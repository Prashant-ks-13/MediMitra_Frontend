import { mockRequest } from "./mockClient.js";
import { readPayments, writePayments } from "./paymentStorage.js";
import { ApiError } from "./ApiError.js";

export function createPaymentIntent({ type, referenceId, amount, description }) {
  return mockRequest(() => {
    const payments = readPayments();
    const payment = {
      id: `pay-${Date.now()}`,
      type,
      referenceId,
      amount,
      description,
      status: "PENDING",
      createdAt: new Date().toISOString(),
    };
    payments.push(payment);
    writePayments(payments);
    return payment;
  });
}

export function getPayment(paymentId) {
  return mockRequest(() => readPayments().find((payment) => payment.id === paymentId) ?? null);
}

export function getPayments() {
  return mockRequest(() =>
    [...readPayments()].sort((a, b) => new Date(b.createdAt) - new Date(a.createdAt)),
  );
}

export function confirmPayment(paymentId, method) {
  return mockRequest(() => {
    const payments = readPayments();
    const payment = payments.find((entry) => entry.id === paymentId);
    if (!payment) {
      throw new ApiError("Payment not found.", "NOT_FOUND");
    }
    payment.status = "SUCCEEDED";
    payment.method = method;
    writePayments(payments);
    return payment;
  });
}

export function refundPayment(paymentId) {
  return mockRequest(() => {
    const payments = readPayments();
    const payment = payments.find((entry) => entry.id === paymentId);
    if (!payment) {
      throw new ApiError("Payment not found.", "NOT_FOUND");
    }
    payment.status = "REFUNDED";
    writePayments(payments);
    return payment;
  });
}
