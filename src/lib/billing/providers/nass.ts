// STAND-IN: the real adapter is not in this public repository.

import type { NassAdapter } from "./nass-contract";

/**
 * The real adapter is written over this file when the site is published (the repository secret
 * CARD_ADAPTER, see deploy/README.md, "The private payment file"), and a commit that holds the real
 * one is refused (scripts/private-adapter.mjs). Null means Nass is not there, whatever the settings
 * say: every card payment stays with Wayl.
 */
export const createNassProvider: NassAdapter = null;
