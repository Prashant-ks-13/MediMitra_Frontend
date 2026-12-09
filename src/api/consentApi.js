import { mockRequest } from "./mockClient.js";
import { readConsents, writeConsents } from "./consentStorage.js";

export const GRANTEE_TYPES = ["CAREGIVER", "DOCTOR", "LAB"];
export const CONSENT_SCOPES = ["RECORDS_READ", "BOOKING", "DOCUMENT_UPLOAD"];

export function getConsents() {
  return mockRequest(() => readConsents());
}

export function grantConsent({ granteeName, granteeType, scopes, purpose, validUntil }) {
  return mockRequest(() => {
    const consents = readConsents();
    const consent = {
      id: `consent-${Date.now()}`,
      granteeName,
      granteeType,
      scopes,
      purpose,
      validUntil,
      status: "ACTIVE",
    };
    consents.push(consent);
    writeConsents(consents);
    return consent;
  });
}

export function revokeConsent(consentId) {
  return mockRequest(() => {
    const consents = readConsents();
    const consent = consents.find((entry) => entry.id === consentId);
    if (consent) {
      consent.status = "REVOKED";
      writeConsents(consents);
    }
    return consent;
  });
}
