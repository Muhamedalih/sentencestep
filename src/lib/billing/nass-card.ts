export interface NassCardInputs {
  /** The "nassCard" permission, already decided for this visitor (admins only until it is opened). */
  open: boolean;
  /** The configured Nass server, or null while Nass's settings are not all set. */
  environment: "live" | "test" | null;
  isAdmin: boolean;
}

/**
 * Whether this visitor's card button leads to Nass instead of Wayl. The test
 * server is for admins only, whatever the permission says: a test payment still
 * grants real Premium.
 */
export function usesNassCard({ open, environment, isAdmin }: NassCardInputs): boolean {
  if (!open || environment === null) return false;
  return environment === "live" || isAdmin;
}
