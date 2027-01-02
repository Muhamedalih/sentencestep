import { Check } from "lucide-react";

import { nassCardStrings } from "@/lib/billing/nass-card-strings";
import type { SupportLocale } from "@/lib/i18n/locales";
import { cn } from "@/lib/utils";

/** One line of the note, with its amount kept in its own direction inside right-to-left text. */
export function NassNoteLine({ text, slot, value }: { text: string; slot: string; value: string }) {
  const [before, after] = text.split(slot);
  return (
    <>
      {before}
      <bdi dir="ltr" className="whitespace-nowrap">
        {value}
      </bdi>
      {after}
    </>
  );
}

/**
 * Two calm lines above the pay button for a buyer whose card button leads to Nass (permission nassCard):
 * the dinar figure Nass's page shows is the dollar price they chose. Drawn only while paying by card.
 * `onDark` is the upgrade pop-up, whose colours do not follow the theme.
 */
export function NassCardNote({
  locale,
  dinars,
  price,
  onDark = false,
  className,
}: {
  locale: SupportLocale | null;
  dinars: string;
  price: string;
  onDark?: boolean;
  className?: string;
}) {
  const s = nassCardStrings(locale);
  return (
    <p dir="auto" className={cn("flex items-start gap-2.5 text-start", className)}>
      <Check
        className={cn("mt-[3px] size-4 shrink-0", onDark ? "text-[#34d399]" : "text-success")}
        strokeWidth={2.6}
        aria-hidden="true"
      />
      <span className="min-w-0">
        <span
          className={cn(
            "block text-[13.5px] leading-[1.6] font-medium",
            onDark ? "text-[#e4e5ee]" : "text-foreground",
          )}
        >
          <NassNoteLine text={s.noteTitle} slot="{dinars}" value={dinars} />
        </span>
        <span
          className={cn(
            "block text-[12.5px] leading-[1.6]",
            onDark ? "text-[#a3a3b3]" : "text-muted-foreground",
          )}
        >
          <NassNoteLine text={s.noteText} slot="{price}" value={price} />
        </span>
      </span>
    </p>
  );
}
