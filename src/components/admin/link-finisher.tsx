"use client";

import { useLinkPending } from "@/hooks/use-link-pending";

/** Drop one inside a <Link> that only changes the query string: it draws nothing and makes sure the new page appears (see useLinkPending). */
export function LinkFinisher() {
  useLinkPending();
  return null;
}
