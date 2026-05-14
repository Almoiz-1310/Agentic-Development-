/**
 * Admin dashboard access. Set ADMIN_EMAILS to a comma-separated list of
 * allowed addresses. In development, if unset, any signed-in user may open
 * /admin. In production, ADMIN_EMAILS must be set or no one is allowed.
 */
export function isAllowedAdminEmail(email: string | null | undefined): boolean {
  if (!email) return false;
  const raw = process.env.ADMIN_EMAILS?.trim();
  if (!raw) {
    return process.env.NODE_ENV !== "production";
  }
  const allowed = raw
    .split(",")
    .map((s) => s.trim().toLowerCase())
    .filter(Boolean);
  return allowed.includes(email.toLowerCase());
}
