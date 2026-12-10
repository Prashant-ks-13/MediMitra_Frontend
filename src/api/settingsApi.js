import { mockRequest } from "./mockClient.js";

const PROFILE_KEY = "medimitra.mock.profile";

export function getProfile(email) {
  return mockRequest(() => {
    const raw = localStorage.getItem(PROFILE_KEY);
    const profile = raw ? JSON.parse(raw) : { displayName: "", phone: "" };
    return { email, ...profile };
  });
}

export function updateProfile({ displayName, phone }) {
  return mockRequest(() => {
    const profile = { displayName, phone };
    localStorage.setItem(PROFILE_KEY, JSON.stringify(profile));
    return profile;
  });
}
