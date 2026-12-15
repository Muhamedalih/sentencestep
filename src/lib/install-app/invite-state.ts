"use client";

import { parseInviteMemory, type InviteMemory } from "@/lib/install-app/platform";

/** What this browser remembers about the install invite (see inviteDue). Never throws. */
const KEY = "ss_install_invite";

export function readInviteMemory(): InviteMemory {
  try {
    return parseInviteMemory(window.localStorage.getItem(KEY));
  } catch {
    return { later: [] };
  }
}

function write(change: (memory: InviteMemory) => InviteMemory) {
  try {
    window.localStorage.setItem(KEY, JSON.stringify(change(readInviteMemory())));
  } catch {
    // Private mode: the invite may come back sooner, which is harmless.
  }
}

export function rememberLater(now = Date.now()): void {
  write((m) => ({ ...m, later: [...m.later, now] }));
}

export function rememberDragged(now = Date.now()): void {
  write((m) => ({ ...m, draggedAt: now }));
}

export function rememberInstalled(): void {
  write((m) => ({ ...m, installed: true }));
}
