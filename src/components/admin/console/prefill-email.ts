/**
 * Hands an email from an inbox item to the Give Premium form on the next page. It goes through the tab's
 * own storage, not the address, so a learner's email never lands in a URL, the history or a log.
 */
const KEY = "admin-give-premium-email";

export function rememberEmail(email: string): void {
  try {
    sessionStorage.setItem(KEY, email);
  } catch {
    // Storage blocked: the form simply opens empty.
  }
}

/** The email left by rememberEmail, once. */
export function takeEmail(): string {
  try {
    const email = sessionStorage.getItem(KEY) ?? "";
    sessionStorage.removeItem(KEY);
    return email;
  } catch {
    return "";
  }
}
