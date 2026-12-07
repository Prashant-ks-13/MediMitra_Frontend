import { mockRequest } from "./mockClient.js";
import { readUsers, writeUsers, readSession, writeSession } from "./mockStorage.js";
import { ApiError } from "./ApiError.js";

// Fixed codes for the mock layer; a real backend would send these out-of-band.
export const DEV_OTP_CODE = "123456";
export const DEV_MFA_CODE = "000000";

function findUser(email) {
  return readUsers().find((user) => user.email.toLowerCase() === email.toLowerCase());
}

export function signup({ fullName, email, password }) {
  return mockRequest(() => {
    if (findUser(email)) {
      throw new ApiError("An account with this email already exists.", "EMAIL_TAKEN");
    }
    const users = readUsers();
    users.push({ fullName, email, password, verified: false });
    writeUsers(users);
    return { email, otpSent: true };
  });
}

export function login({ email, password }) {
  return mockRequest(() => {
    const user = findUser(email);
    if (!user || user.password !== password) {
      throw new ApiError("Invalid email or password.", "INVALID_CREDENTIALS");
    }
    if (!user.verified) {
      return { email, requiresOtp: true };
    }
    return { email, requiresMfa: true };
  });
}

export function requestOtp({ email }) {
  return mockRequest(() => {
    if (!findUser(email)) {
      throw new ApiError("No account found for this email.", "NOT_FOUND");
    }
    return { email, otpSent: true };
  });
}

export function verifyOtp({ email, code }) {
  return mockRequest(() => {
    if (code !== DEV_OTP_CODE) {
      throw new ApiError("Incorrect verification code.", "INVALID_OTP");
    }
    const users = readUsers();
    const user = users.find((entry) => entry.email.toLowerCase() === email.toLowerCase());
    if (!user) {
      throw new ApiError("No account found for this email.", "NOT_FOUND");
    }
    user.verified = true;
    writeUsers(users);
    return { email, requiresMfa: true };
  });
}

export function verifyMfa({ email, code }) {
  return mockRequest(() => {
    if (code !== DEV_MFA_CODE) {
      throw new ApiError("Incorrect authentication code.", "INVALID_MFA");
    }
    const session = { email, token: `mock-token-${Date.now()}` };
    writeSession(session);
    return session;
  });
}

export function logout() {
  return mockRequest(() => {
    writeSession(null);
    return true;
  });
}

export function getSession() {
  return readSession();
}
