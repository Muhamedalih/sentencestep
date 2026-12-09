import { EGYPT_COUNTRY } from "@/lib/billing/egypt-wallet/constants";

/**
 * Whether the upgrade pop-up (permission upgradeModal) is used for a visitor from `country`
 * (as resolvePricingCountry returns it). Everywhere, Egypt included (the owner's call, 2026-12-09):
 * a visitor in Egypt gets the same pop-up as everyone, in dollars, with a line saying Vodafone Cash
 * is there too. From 2026-11-27 to 2026-12-09 Egypt got the lock page and the plans page instead.
 */
export function upgradeModalForCountry(country: string | null): boolean {
  void country;
  return true;
}

/** The subscribe reminder keeps its own rule: not in Egypt (see subscribeReminderOpen). */
export function subscribeReminderForCountry(country: string | null): boolean {
  return country !== EGYPT_COUNTRY;
}

/**
 * An admin looking at the site as someone in Egypt: "now" is what Egyptians get today, "popup" the
 * pop-up (both are the pop-up since 2026-12-09; the view still draws Egypt's prices and payment line).
 */
export type EgyptView = "now" | "popup";

export function parseEgyptView(value: string | null | undefined): EgyptView | null {
  return value === "now" || value === "popup" ? value : null;
}

/** The same rule as upgradeModalForCountry, with an admin's Egypt view on top of it. */
export function upgradeModalForViewer(country: string | null, view: EgyptView | null): boolean {
  return view === "popup" || upgradeModalForCountry(country);
}
