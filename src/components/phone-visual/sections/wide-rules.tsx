"use client";

import dynamic from "next/dynamic";
import type { ComponentProps } from "react";

import type { RulesLibrary } from "@/components/today/rules-library";

const Library = dynamic(() =>
  import("@/components/today/rules-library").then((module) => module.RulesLibrary),
);

/**
 * The laptop's rules page, for a phone turned on its side: a phone is sent the rules once, as data, and not
 * the whole page of cards drawn by the server (half a megabyte), and draws them only when it is that wide.
 */
export function WideRules(props: ComponentProps<typeof RulesLibrary>) {
  return <Library {...props} />;
}
