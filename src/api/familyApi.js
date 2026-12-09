import { mockRequest } from "./mockClient.js";
import { readFamily, writeFamily } from "./familyStorage.js";
import { ApiError } from "./ApiError.js";

export function getFamilyMembers() {
  return mockRequest(() => readFamily());
}

export function inviteCaregiver({ caregiverName, caregiverEmail, relationship }) {
  return mockRequest(() => {
    const members = readFamily();
    if (members.some((member) => member.caregiverEmail === caregiverEmail)) {
      throw new ApiError("This person is already linked to your account.", "ALREADY_LINKED");
    }
    const member = {
      id: `fam-${Date.now()}`,
      caregiverName,
      caregiverEmail,
      relationship,
      status: "PENDING",
    };
    members.push(member);
    writeFamily(members);
    return member;
  });
}

export function revokeFamilyAccess(memberId) {
  return mockRequest(() => {
    const members = readFamily().filter((member) => member.id !== memberId);
    writeFamily(members);
    return true;
  });
}
