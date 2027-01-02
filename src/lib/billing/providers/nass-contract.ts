import type { PaymentProvider } from "@/lib/billing/payment-provider";

/** The name stored on an order paid through Nass, and the last part of its webhook address. */
export const NASS_PROVIDER = "nass";

export interface NassConfig {
  username: string;
  password: string;
  /** Ours: signs the address each order's webhook comes to. */
  callbackSecret: string;
  /** "test" is the company's test server (its own credentials), "live" the real one. */
  environment: "live" | "test";
  fetch?: typeof fetch;
  now?: () => number;
}

/** What nass.ts gives the site: the adapter, or null in a copy of the code that does not have it. */
export type NassAdapter = ((config: NassConfig) => PaymentProvider) | null;
