import { cache } from "react";
import { ROLE_EXTRAS } from "@/content";

// The office switches each role on and off, and edits its wording, in the CRM.
const HIRING_URL = process.env.HIRING_URL ?? "https://crm.allinonehomepro.com/api/hiring";
const TIMEOUT_MS = 5_000;

export type Role = { id: string; title: string; text: string };

function isOpenRole(role: unknown): role is Role {
  const { id, open, title, text } = (role ?? {}) as Record<string, unknown>;
  return open === true && typeof id === "string" && typeof title === "string" && !!title.trim() && typeof text === "string";
}

/** Roles that are open now. If the CRM does not answer, none, so the site never advertises a job that may be closed. */
export const getOpenRoles = cache(async () => {
  try {
    const response = await fetch(HIRING_URL, { signal: AbortSignal.timeout(TIMEOUT_MS) });
    if (!response.ok) throw new Error(`HTTP ${response.status}`);
    const answer = await response.json();
    if (!Array.isArray(answer?.roles)) throw new Error("No list of roles in the answer");
    return (answer.roles as unknown[]).filter(isOpenRole).map((role) => ({ ...role, ...ROLE_EXTRAS[role.id] }));
  } catch (cause) {
    console.error("Hiring roles could not be read, so they are hidden:", cause);
    return [];
  }
});
