"use client";

import { authApi, type TokenResponse } from "./api";

const KEY = "isaat.auth";

export type AuthState = TokenResponse & { username?: string };

export function loadAuth(): AuthState | null {
  if (typeof window === "undefined") return null;
  const raw = window.localStorage.getItem(KEY);
  if (!raw) return null;
  try {
    return JSON.parse(raw) as AuthState;
  } catch {
    return null;
  }
}

export function saveAuth(state: AuthState | null) {
  if (typeof window === "undefined") return;
  if (!state) window.localStorage.removeItem(KEY);
  else window.localStorage.setItem(KEY, JSON.stringify(state));
}

export function roleHome(roles: string[]): string {
  if (roles.includes("ETUDIANT")) return "/etudiant";
  if (roles.includes("ALUMNI") || roles.includes("ENTREPRISE")) return "/partenaires";
  if (roles.includes("ENSEIGNANT") || roles.includes("ADMINISTRATION") || roles.includes("ADMIN_SYS")) return "/personnel";
  return "/";
}

export async function refreshSession(): Promise<AuthState | null> {
  const current = loadAuth();
  if (!current?.refreshToken) return null;
  try {
    const next = await authApi.refresh({ refreshToken: current.refreshToken });
    const merged = { ...next, username: current.username };
    saveAuth(merged);
    return merged;
  } catch {
    saveAuth(null);
    return null;
  }
}

export function hasRole(state: AuthState | null, allowed: string[]): boolean {
  if (!state) return false;
  return state.roles.some((r) => allowed.includes(r));
}
