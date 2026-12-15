"use client";

import { useEffect } from "react";

import { startInstallCapture } from "@/lib/install-app/install-window";

/** Permission installApp: keeps Chrome's install window for the invite, and registers the service worker. */
export function InstallAppCapture() {
  useEffect(() => {
    startInstallCapture();
  }, []);
  return null;
}
