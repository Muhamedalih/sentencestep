"use client";

import { motion } from "framer-motion";

import { useLocale } from "@/components/providers/locale-provider";
import { tierSupportLabel } from "@/lib/levels";
import type { PassageTier } from "@/lib/passages/tiers";
import { cn } from "@/lib/utils";

/**
 * The phone's level tabs for the Passages and Series lists: the Stories page's pill bar (same
 * classes), shown below 768 px only. A laptop keeps every level on one page, as before.
 */
export function PhoneLevelBar({
  tiers,
  active,
  onSelect,
  layoutId,
  className,
}: {
  tiers: readonly PassageTier[];
  active: PassageTier;
  onSelect: (tier: PassageTier) => void;
  /** Each page's own sliding pill. */
  layoutId: string;
  className?: string;
}) {
  const { locale } = useLocale();
  if (tiers.length < 2) return null;
  return (
    <div className={cn("bg-muted flex rounded-[10px] p-[3px] md:hidden", className)}>
      {tiers.map((tier) => (
        <button
          key={tier}
          type="button"
          onClick={() => onSelect(tier)}
          aria-pressed={tier === active}
          className={cn(
            "relative flex-1 rounded-lg px-3.5 py-1.5 text-[13px] font-semibold transition-colors duration-150",
            tier === active ? "text-primary" : "text-muted-foreground hover:text-foreground",
          )}
        >
          {tier === active && (
            <motion.span
              layoutId={layoutId}
              aria-hidden="true"
              className="bg-brand-muted absolute inset-0 rounded-lg"
              transition={{ type: "spring", stiffness: 420, damping: 34 }}
            />
          )}
          <span dir="auto" className="relative">
            {locale ? tierSupportLabel(tier, locale) : tier}
          </span>
        </button>
      ))}
    </div>
  );
}
