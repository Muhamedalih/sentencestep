"use client";

import { useState, type ReactNode } from "react";
import { Ellipsis, EllipsisVertical } from "lucide-react";

import { trackInAppStripAction } from "@/lib/analytics/track-actions";
import { OPENING } from "@/lib/first-visit/content";
import type { SupportLocale } from "@/lib/i18n/locales";
import { copyText, currentApp, leaveApp, outsideUrl } from "@/lib/in-app-strip/browser";
import { googleStartPath, type EmbeddedApp } from "@/lib/in-app-strip/exit";
import { stripPlatformFrom } from "@/lib/in-app-strip/strip";
import type { TargetLanguage } from "@/lib/learn-language";
import type { Tier } from "@/lib/level-test/engine";
import { cn } from "@/lib/utils";

import { Sheet, useLive } from "./parts";
import styles from "./first-visit.module.css";

/**
 * Google's button, wherever the visitor is. In a browser of its own it goes to Google (through
 * app/auth/google, which keeps the two languages on the way). Inside Instagram,
 * Facebook or TikTok, where Google refuses to open, the same touch opens the visitor's own browser,
 * straight on Google, with what was chosen here (see lib/in-app-strip/exit.ts); when that does not
 * happen a sheet says how to do it by hand. Put `parts` inside the visit's `.app`.
 */
export function useGoogleWay({
  language,
  learn,
  tier = null,
  prepare,
  onEmail,
}: {
  language: SupportLocale;
  learn: TargetLanguage;
  tier?: Tier | null;
  /** Runs before this page is left for Google, in a browser of its own. */
  prepare: (go: () => void) => void;
  onEmail: () => void;
}): { start: () => void; parts: ReactNode } {
  const live = useLive();
  const [stuck, setStuck] = useState<EmbeddedApp | null>(null);
  const pathFrom = (app: EmbeddedApp) => googleStartPath({ language, learn, tier, app });

  function start() {
    const app = currentApp();
    if (!app)
      return prepare(() =>
        window.location.assign(googleStartPath({ language, learn, tier: null, app: null })),
      );
    // Now, inside the touch: an iPhone opens nothing after it.
    void leaveApp(app, pathFrom(app), true).then((left) => {
      if (!left && live()) setStuck(app);
    });
  }

  return {
    start,
    parts: stuck && (
      <Stuck
        app={stuck}
        language={language}
        link={() => outsideUrl(pathFrom(stuck))}
        onEmail={onEmail}
        onClose={() => setStuck(null)}
      />
    ),
  };
}

function Stuck({
  app,
  language,
  link,
  onEmail,
  onClose,
}: {
  app: EmbeddedApp;
  language: SupportLocale;
  link: () => string;
  onEmail: () => void;
  onClose: () => void;
}) {
  const t = OPENING[language].stuck;
  const [copied, setCopied] = useState(false);
  const platform = stripPlatformFrom(navigator.userAgent);
  const Menu = platform === "android" ? EllipsisVertical : Ellipsis;
  const [before, after] = t.menu.split("{menu}");
  async function copy() {
    if (!(await copyText(link()))) return;
    setCopied(true);
    void trackInAppStripAction({ kind: "copy", app, platform, page: "register" }).catch(
      () => undefined,
    );
  }
  return (
    <Sheet title={t.title(t.apps[app])} onClose={onClose}>
      <ol className={styles.byHand} dir={language === "ar" ? "rtl" : "ltr"}>
        <li>
          <span>
            {before}
            <Menu aria-label="•••" />
            {after}
          </span>
        </li>
        <li>
          <span>{t.choose}</span>
        </li>
      </ol>
      <button
        type="button"
        className={cn(styles.button, styles.buttonWhite)}
        onClick={() => void copy()}
      >
        {copied ? t.copied : t.copy}
      </button>
      <button type="button" className={styles.startLink} onClick={onEmail}>
        {t.email}
      </button>
    </Sheet>
  );
}
