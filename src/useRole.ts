import { useState } from "react";
import { defaultRole, isRoleId, RoleId } from "./data/roles";

const storageKey = "role";

// Storage can be unavailable (private modes, blocked cookies); the page still works without it.
const remember = (role: RoleId) => {
  try {
    sessionStorage.setItem(storageKey, role);
  } catch {
    /* Not remembered across pages, which is fine. */
  }
};

const recall = () => {
  try {
    return sessionStorage.getItem(storageKey);
  } catch {
    return null;
  }
};

/** `?role=` wins, then the choice made earlier in this visit, then the default. */
const initialRole = (): RoleId => {
  const fromUrl = new URLSearchParams(window.location.search).get("role");
  if (isRoleId(fromUrl)) {
    remember(fromUrl);
    return fromUrl;
  }
  const saved = recall();
  return isRoleId(saved) ? saved : defaultRole;
};

export const useRole = () => {
  const [role, setRole] = useState(initialRole);

  // Keeps the address shareable without adding a history entry per switch.
  const changeRole = (next: RoleId) => {
    const url = new URL(window.location.href);
    url.searchParams.set("role", next);
    window.history.replaceState(null, "", url);
    remember(next);
    setRole(next);
  };

  return [role, changeRole] as const;
};
