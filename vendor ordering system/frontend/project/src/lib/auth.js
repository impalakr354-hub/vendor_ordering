const TOKEN_KEY = "vendor_ordering_token";
const USER_KEY = "vendor_ordering_user";

function normalizeRole(role) {
  return String(role || "USER")
    .replace(/^ROLE_/i, "")
    .trim()
    .toUpperCase();
}

export function setToken(token) {
  localStorage.setItem(TOKEN_KEY, token);
}

export function setAuthSession({ token, username, role }) {
  setToken(token);
  const normalizedRole = normalizeRole(role);
  localStorage.setItem(
    USER_KEY,
    JSON.stringify({ username: username || "", role: normalizedRole }),
  );
}

export function getToken() {
  return localStorage.getItem(TOKEN_KEY);
}

export function getCurrentUser() {
  const raw = localStorage.getItem(USER_KEY);
  if (!raw) {
    return null;
  }

  try {
    return JSON.parse(raw);
  } catch {
    localStorage.removeItem(USER_KEY);
    return null;
  }
}

export function isAdmin() {
  return normalizeRole(getCurrentUser()?.role) === "ADMIN";
}

export function hasRole(role) {
  return normalizeRole(getCurrentUser()?.role) === normalizeRole(role);
}

export function clearToken() {
  localStorage.removeItem(TOKEN_KEY);
  localStorage.removeItem(USER_KEY);
}

export function isAuthenticated() {
  return Boolean(getToken());
}
