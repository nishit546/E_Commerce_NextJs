import { cookies } from "next/headers";

export interface AdminAuthResult {
  authorized: boolean;
  message?: string;
}

/**
 * Server-only placeholder authorization check for admin mutations.
 *
 * Limitations:
 * - This is a development-only placeholder because full authentication
 *   and user sessions are outside the scope of this assignment.
 * - Never trust client-submitted flags (e.g. `isAdmin` in FormData).
 * - In production, replace this with verified session/JWT and RBAC checks.
 */
export async function requireAdmin(): Promise<AdminAuthResult> {
  // Server-only environment toggle (defaults to authorized in dev demo unless explicitly disabled)
  if (process.env.ADMIN_DEMO_AUTHORIZED === "false") {
    return {
      authorized: false,
      message: "Unauthorized: admin access is disabled on the server.",
    };
  }

  // Optional server-side cookie check for testing unauthorized state
  const cookieStore = await cookies();
  const roleCookie = cookieStore.get("admin_demo_role")?.value;
  if (roleCookie === "guest") {
    return {
      authorized: false,
      message: "Unauthorized: admin privileges are required for this action.",
    };
  }

  return { authorized: true };
}
