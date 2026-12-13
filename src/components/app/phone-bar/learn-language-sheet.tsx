"use client";

import { useEffect } from "react";
import { Check, ChevronLeft, ChevronRight } from "lucide-react";

import { LockBodyScroll } from "@/components/app/lock-body-scroll";
import { LEARN_LANGUAGE_NAMES, useLearnLanguageSwitch } from "@/components/app/learn-language-chip";
import { useLocale } from "@/components/providers/locale-provider";
import { useGermanNew } from "@/hooks/use-video-new";
import { TARGET_LANGUAGES, type TargetLanguage } from "@/lib/learn-language";
import { learnLanguageStrings } from "@/lib/learn-language-strings";

import { Glyph, Group, rowClass, TILES, type Tile } from "./phone-top-bar";
import { PHONE_BAR, phoneBarStrings } from "./strings";

/** Each learning language's tile in the side menu and the sheet: EN blue, DE teal. */
const LANGUAGE_TILE: Record<TargetLanguage, Tile> = { en: "blue", de: "teal" };
const CODE: Record<TargetLanguage, string> = { en: "EN", de: "DE" };

function Badge({ language }: { language: TargetLanguage }) {
  return (
    <Glyph tile={LANGUAGE_TILE[language]}>
      <span className="text-[13px] font-bold tracking-wide">{CODE[language]}</span>
    </Glyph>
  );
}

/**
 * The first row of the phone side menu (permission phoneLearnLanguage): the language being learned
 * (EN / DE badge) and «Switch to …» under it. A tap closes the menu and opens the sheet.
 */
export function LearnLanguageRow({
  current,
  onOpen,
}: {
  current: TargetLanguage;
  onOpen: () => void;
}) {
  const { locale } = useLocale();
  const s = learnLanguageStrings(locale);
  const other = TARGET_LANGUAGES.find((language) => language !== current) ?? current;
  return (
    <Group>
      <button type="button" onClick={onOpen} className={rowClass} aria-haspopup="dialog">
        <Badge language={current} />
        <span className="min-w-0 flex-1 text-left" dir="auto">
          <span className="block truncate">{s.learningTitle}</span>
          <span
            className="block truncate text-[13px] font-medium"
            style={{ color: PHONE_BAR.mute }}
            dir="auto"
          >
            {s.switchTo.replace("{lang}", LEARN_LANGUAGE_NAMES[other])}
          </span>
        </span>
        <ChevronRight className="size-5 shrink-0" style={{ color: PHONE_BAR.mute }} aria-hidden />
      </button>
    </Group>
  );
}

/**
 * The sheet from the bottom with English and Deutsch as two big rows. Always mounted beside the
 * side menu (not inside it), so the German level pop-up survives the sheet closing.
 */
export function LearnLanguageSheet({
  current,
  open,
  onClose,
}: {
  current: TargetLanguage;
  open: boolean;
  onClose: () => void;
}) {
  const { locale, dir } = useLocale();
  const s = learnLanguageStrings(locale);
  const bar = phoneBarStrings(locale);
  const { busy, choose, levelPopup } = useLearnLanguageSwitch(current);
  const germanIsNew = useGermanNew(current === "de");

  useEffect(() => {
    if (!open) return;
    const onKey = (event: KeyboardEvent) => event.key === "Escape" && onClose();
    document.addEventListener("keydown", onKey);
    return () => document.removeEventListener("keydown", onKey);
  }, [open, onClose]);

  return (
    <>
      {levelPopup}
      {open && (
        <div
          className="fixed inset-0 z-[80] md:hidden"
          role="dialog"
          aria-modal="true"
          aria-label={s.learningTitle}
        >
          <LockBodyScroll />
          <button
            type="button"
            aria-label={bar.close}
            onClick={onClose}
            className="absolute inset-0 [animation:phone-menu-fade_.2s_ease-out] bg-black/60"
          />
          <div
            dir={dir}
            className="absolute inset-x-0 bottom-0 [animation:phone-sheet-up_.24s_cubic-bezier(.2,.8,.2,1)] rounded-t-3xl px-4 pt-3 pb-[max(1.5rem,env(safe-area-inset-bottom))] text-left"
            style={{ background: PHONE_BAR.drawer, color: PHONE_BAR.ink }}
          >
            <style>{`@keyframes phone-sheet-up{from{transform:translateY(100%)}to{transform:none}}@keyframes phone-menu-fade{from{opacity:0}to{opacity:1}}`}</style>
            <div
              className="mx-auto mb-4 h-1.5 w-11 rounded-full"
              style={{ background: PHONE_BAR.hairline }}
            />
            <h2 className="text-left text-[19px] font-bold" dir="auto">
              {s.learningTitle}
            </h2>
            <p
              className="mt-0.5 mb-4 text-left text-[13.5px]"
              dir="auto"
              style={{ color: PHONE_BAR.mute }}
            >
              {s.learningNote}
            </p>
            <div className="flex flex-col gap-2.5">
              {TARGET_LANGUAGES.map((language) => {
                const selected = language === current;
                return (
                  <button
                    key={language}
                    type="button"
                    disabled={busy}
                    aria-pressed={selected}
                    onClick={() => {
                      onClose();
                      void choose(language);
                    }}
                    className="flex min-h-[4.25rem] w-full items-center gap-3.5 rounded-2xl border px-3.5 py-3 text-start transition-transform active:scale-[0.99]"
                    style={{
                      background: PHONE_BAR.row,
                      borderColor: selected ? "#5b8cff" : "transparent",
                    }}
                  >
                    <Badge language={language} />
                    <span className="min-w-0 flex-1">
                      <span className="flex items-center gap-2 text-[16px] font-semibold" dir="ltr">
                        {LEARN_LANGUAGE_NAMES[language]}
                        {language === "de" && germanIsNew && (
                          <span
                            className="rounded-full px-2 py-px text-[11px] leading-4 font-bold"
                            style={{ background: TILES.teal.fill, color: TILES.teal.ink }}
                            dir={dir}
                          >
                            {s.newWord}
                          </span>
                        )}
                      </span>
                      <span
                        className="block text-left text-[13px]"
                        dir="auto"
                        style={{ color: PHONE_BAR.mute }}
                      >
                        {language === "de" ? s.germanNote : s.englishNote}
                      </span>
                    </span>
                    {selected ? (
                      <Check className="size-5 shrink-0 text-[#5b8cff]" aria-hidden />
                    ) : dir === "rtl" ? (
                      <ChevronLeft
                        className="size-5 shrink-0"
                        style={{ color: PHONE_BAR.mute }}
                        aria-hidden
                      />
                    ) : (
                      <ChevronRight
                        className="size-5 shrink-0"
                        style={{ color: PHONE_BAR.mute }}
                        aria-hidden
                      />
                    )}
                  </button>
                );
              })}
            </div>
          </div>
        </div>
      )}
    </>
  );
}
