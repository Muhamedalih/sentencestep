"use client";

import {
  Fragment,
  useActionState,
  useEffect,
  useId,
  useLayoutEffect,
  useRef,
  useState,
} from "react";
import type { ReactNode } from "react";
import dynamic from "next/dynamic";
import Link from "next/link";
import { useRouter } from "next/navigation";
import {
  ArrowLeft,
  Check,
  CreditCard,
  Headphones,
  Info,
  Languages,
  Library,
  ListOrdered,
  Loader2,
  Lock,
  MapPin,
  PencilLine,
  TrendingUp,
  X,
} from "lucide-react";

import { useClarityPlans } from "@/components/app/clarity-moments";
import { PayStrip } from "@/components/auth/in-app-browser-strip";
import { BlackFridayOffer } from "@/components/billing/black-friday-offer";
import { NassCardNote } from "@/components/billing/nass-card-note";
import { PopupText, SubscribePopupV2Offer } from "@/components/billing/subscribe-popup-v2-offer";
import { SubscribeReminderOffer } from "@/components/billing/subscribe-reminder-offer";
import {
  BinanceTile,
  MastercardPlate,
  VisaPlate,
  VodafoneTile,
} from "@/components/billing/payment-logos";
import { useFeatures } from "@/components/providers/feature-provider";
import { useLocale } from "@/components/providers/locale-provider";
import { upgradeSignInHref } from "@/lib/billing/after-payment";
import { binanceNeedText } from "@/lib/billing/binance/need";
import { nassCardStrings } from "@/lib/billing/nass-card-strings";
import { startCheckout } from "@/lib/billing/checkout-actions";
import type { CheckoutActionState } from "@/lib/billing/checkout-actions";
import type { WordsResult } from "@/lib/billing/lesson-finished";
import {
  BINANCE_PAY_METHOD,
  EGYPT_WALLET_METHOD,
  IRAQI_WALLET_METHODS,
} from "@/lib/billing/pay-methods";
import type { PlanView } from "@/lib/billing/plan-views";
import type { PlanId } from "@/lib/billing/plans";
import type { PopupMoment } from "@/lib/billing/popup-schedule";
import {
  loadUpgradeModal,
  loadUpgradeProgress,
  recordLockPagePress,
} from "@/lib/billing/upgrade-modal-actions";
import type { UpgradeModalData } from "@/lib/billing/upgrade-modal-data";
import type { GateKind } from "@/lib/billing/gate-source";
import { BLACK_FRIDAY_SOURCE } from "@/lib/billing/black-friday";
import { recordBlackFridayPress } from "@/lib/billing/black-friday-actions";
import { blackFridayStrings } from "@/lib/billing/black-friday-strings";
import { subscribePopupV2Strings } from "@/lib/billing/subscribe-popup-v2-strings";
import { SUBSCRIBE_REMINDER_SOURCE } from "@/lib/billing/subscribe-reminder";
import { recordSubscribeReminderPress } from "@/lib/billing/subscribe-reminder-actions";
import { subscribeReminderStrings } from "@/lib/billing/subscribe-reminder-strings";
import { upgradeModalStrings } from "@/lib/billing/upgrade-modal-strings";
import type { UpgradeModalStrings } from "@/lib/billing/upgrade-modal-strings";
import {
  swapSheetOpen,
  upgradeClosed,
  upgradeLoading,
  upgradeOpened,
} from "@/lib/billing/upgrade-swap";
import { isSupportLocale } from "@/lib/i18n/locales";
import { giftChipText } from "@/lib/billing/wallet-gift";
import type { GateProgress } from "@/lib/progress/honest-numbers";
import { lockBodyScroll } from "@/lib/ui/scroll-lock";
import { cn } from "@/lib/utils";

/** What opened the pop-up: the address of a plans link, or a locked card's own lesson page. */
export interface UpgradeModalRequest {
  /** The query string of the plans link that was pressed ("" for a locked card). */
  search: string;
  /** The lesson page a locked card stands for, so paying can lead back to it. */
  next: string | null;
  /** The title of the locked card that was pressed, shown at the top; null for a plain link. */
  title: string | null;
  /** Where the press would have gone without the pop-up: used when the pop-up cannot open (null: it just closes). */
  fallbackHref: string | null;
  /**
   * "blackFriday": opened by the Black Friday pop-up (permission blackFriday), whose first step is the sale.
   * "subscribeReminder": opened by the subscribe reminder (permission subscribeReminder), the same frame at normal prices.
   */
  variant?: "blackFriday" | "subscribeReminder";
  /** Opened from a Premium series episode (permission episodeLockSale, the wait's small link): the plans first, under this heading. */
  heading?: string | null;
  startAt?: "pay";
  /** Permission subscribePopupV2: what the pop-up opened after, and the word round's own result when it was one. */
  popup?: { moment: PopupMoment; result: WordsResult | null };
  /** The offer as a page on the quiet stage (permission wordActs), after a word round's «Continue». */
  page?: boolean;
  /** Not a pop-up but a lock page with the offer on it (see LockedOffer): what is locked there and the way back. */
  lockPage?: { kind: GateKind; label: string; back: { label: string; href: string } };
}

/** Only for the page after a word round on the quiet stage; its ground is drawn while it loads. */
const StageSubscribe = dynamic(
  () => import("@/components/word-acts/stage-subscribe").then((all) => all.StageSubscribe),
  { ssr: false, loading: () => null },
);

const initialState: CheckoutActionState = {};
const PLAN_NAME_KEYS = { "1m": "plan1m", "3m": "plan3m", "6m": "plan6m" } as const;
const PLAN_MONTHS: Record<PlanId, number> = { "1m": 1, "3m": 3, "6m": 6 };

type Method = "card" | "binance" | "egypt";

const STAR_PATH = "M12 3.2l2.5 5.6 6.1.6-4.6 4.1 1.3 6-5.3-3.1-5.3 3.1 1.3-6-4.6-4.1 6.1-.6z";

const FOCUSABLE =
  'a[href], button:not([disabled]), input:not([disabled]), [tabindex]:not([tabindex="-1"])';

/** The same words with each {name} replaced by a node, so an amount can keep its own left-to-right direction. */
function Template({ text, values }: { text: string; values: Record<string, ReactNode> }) {
  return (
    <>
      {text.split(/(\{\w+\})/).map((part, index) => {
        const name = /^\{(\w+)\}$/.exec(part)?.[1];
        if (name && name in values) return <Fragment key={index}>{values[name]}</Fragment>;
        return part ? <Fragment key={index}>{part}</Fragment> : null;
      })}
    </>
  );
}

function Amount({ children, strong = false }: { children: ReactNode; strong?: boolean }) {
  return <bdi className={cn(strong && "font-medium text-white")}>{children}</bdi>;
}

/** Five golden stars filled by the average (the last one partly) that shine one after the other. */
function ShiningStars({ value, label }: { value: number; label: string }) {
  const id = useId().replace(/:/g, "");
  return (
    <span dir="ltr" role="img" aria-label={label} className="inline-flex gap-0.5">
      {[0, 1, 2, 3, 4].map((index) => {
        const fill = Math.min(1, Math.max(0, value - index));
        return (
          <svg
            key={index}
            width="18"
            height="18"
            viewBox="0 0 24 24"
            aria-hidden="true"
            className="upgrade-star"
            style={{ animationDelay: `${index * 0.18}s` }}
          >
            <defs>
              <linearGradient id={`${id}-${index}`}>
                <stop offset={fill} style={{ stopColor: "var(--th-star,#f6b533)" }} />
                <stop offset={fill} stopColor="#ffffff" stopOpacity="0.22" />
              </linearGradient>
            </defs>
            <path
              d={STAR_PATH}
              fill={`url(#${id}-${index})`}
              style={{ stroke: fill > 0 ? "var(--th-star,#f6b533)" : "none" }}
              strokeWidth="1.4"
              strokeLinejoin="round"
            />
          </svg>
        );
      })}
    </span>
  );
}

/** The frame of the redesigned subscribe pop-up, shared by the lock pages (LockedOffer). */
export const SUBSCRIBE_FRAME =
  "max-w-[400px] rounded-[24px] border border-[#2a2a36] bg-[#0d0d12] px-4 pt-6 pb-4 text-white sm:px-5";

const BIG_BUTTON =
  "upgrade-pulse flex h-[68px] w-full items-center justify-center rounded-[20px] bg-[#ececf0] px-4 text-[19px] font-bold text-[#101114] shadow-[0_8px_28px_rgba(255,255,255,0.1),0_6px_18px_rgba(0,0,0,0.5)] outline-none transition duration-150 hover:-translate-y-px hover:bg-white focus-visible:ring-2 focus-visible:ring-white focus-visible:ring-offset-2 focus-visible:ring-offset-[#16171d] active:scale-[0.985] disabled:animate-none disabled:opacity-70 sm:text-[21px]";

/** The egp price of a plan per month, in whole pounds. */
function egpPerMonth(plan: PlanView): number {
  return Math.round(Number(plan.egp) / PLAN_MONTHS[plan.id]);
}

/** Starts the pop-up's own reads; whoever opens the pop-up calls it (a press on the mouse already does, a moment before the click). */
export function startUpgradeModalLoad(
  request: UpgradeModalRequest,
  /** Read before anything is shown: the view is counted when it is (recordSubscribePageView). */
  ahead = false,
): Promise<UpgradeModalData | null> {
  return loadUpgradeModal(
    request.search,
    request.next,
    request.variant ?? "upgrade",
    request.popup
      ? { opened: request.popup.moment, ownResult: request.popup.result !== null }
      : null,
    ahead,
  );
}

export function UpgradeModal({
  request,
  dataPromise,
  onClose,
  quietStart = false,
}: {
  request: UpgradeModalRequest;
  /** The pop-up's figures (see startUpgradeModalLoad), already on their way when this opens. */
  dataPromise: Promise<UpgradeModalData | null>;
  onClose: () => void;
  /**
   * Permission profileV2: the dimmed page waits a moment before it shows, so a press that turns out
   * to have nothing to buy (a subscriber) just goes to the plans page without a flash.
   */
  quietStart?: boolean;
}) {
  const router = useRouter();
  const { locale, displayLocale } = useLocale();
  const { rollouts } = useFeatures();
  const titleId = useId();
  const panelRef = useRef<HTMLDivElement>(null);
  const [data, setData] = useState<UpgradeModalData | null>(null);
  // As a page: the offer fills the screen, and the way to pay is the usual window standing on it.
  const [step, setStep] = useState<"offer" | "pay">("offer");
  const page = request.page === true;
  const pageOffer = page && step === "offer";
  // The new look (permission subscribePopupV2), whatever opened the pop-up: what the server prepared decides.
  const v2 = data ? data.popupV2 !== null : !request.variant && rollouts.subscribePopupV2;
  // Black Friday, the subscribe reminder and the new look share one frame, in the middle of every screen.
  const framed = request.variant !== undefined || v2;
  // The redesigned subscribe pop-up speaks one language in both its steps.
  const s = upgradeModalStrings(v2 || request.popup ? (locale ?? displayLocale) : locale);
  const [slow, setSlow] = useState(false);
  const [dimmed, setDimmed] = useState(!quietStart);
  // Pressed on a sheet (a word set's): the sheet stays, its button waiting, until the pop-up is drawn.
  // Then the sheet shrinks away while the pop-up grows in its place (useUpgradeSwap).
  const [fromSheet] = useState(swapSheetOpen);
  const pressed = !request.variant && !request.popup;
  const closeNow = useRef(onClose);
  useEffect(() => {
    closeNow.current = onClose;
  });
  useEffect(() => {
    if (pressed) upgradeLoading(() => closeNow.current());
    return upgradeClosed;
  }, [pressed]);
  useEffect(() => {
    if (data) upgradeOpened();
  }, [data]);

  // The pop-up appears whole, once its figures are here (the dimmed page answers the press at once
  // and a small spinner shows only if that takes a while): never a window with a missing button. If
  // there are no figures (the permission closed, already subscribed, an error) the press goes where
  // it always went.
  const fallbackHref = request.fallbackHref;
  useEffect(() => {
    let active = true;
    const fallback = () => {
      if (!active) return;
      onClose();
      if (fallbackHref) router.push(fallbackHref);
    };
    dataPromise
      .then((result) => {
        if (!active) return;
        if (!result) fallback();
        else setData(result);
      })
      .catch(fallback);
    const timer = window.setTimeout(() => setSlow(true), 400);
    const dimTimer = window.setTimeout(() => setDimmed(true), 250);
    return () => {
      active = false;
      window.clearTimeout(timer);
      window.clearTimeout(dimTimer);
    };
  }, [dataPromise, fallbackHref, router, onClose]);

  // Focus moves into the pop-up as soon as it is drawn.
  useEffect(() => {
    if (data) panelRef.current?.focus();
  }, [data]);

  // Over a finish page (opened by itself, or by a press on its locked «Next»), Enter must not press that page's button
  // behind the pop-up: the page listens on the window, so the key stops here, after the pop-up's own button got it.
  const overPage = request.popup !== undefined || !request.variant;
  useEffect(() => {
    if (!overPage) return;
    const keepEnter = (event: KeyboardEvent) => {
      if (event.key === "Enter") event.stopPropagation();
    };
    document.addEventListener("keydown", keepEnter);
    return () => document.removeEventListener("keydown", keepEnter);
  }, [overPage]);

  // Escape closes, Tab stays inside, the page behind does not scroll, and focus goes back where it was.
  useEffect(() => {
    const before = document.activeElement as HTMLElement | null;
    const unlock = lockBodyScroll();
    const onKey = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        onClose();
        return;
      }
      if (event.key !== "Tab" || !panelRef.current) return;
      const items = Array.from(panelRef.current.querySelectorAll<HTMLElement>(FOCUSABLE)).filter(
        (item) => item.offsetParent !== null,
      );
      if (items.length === 0) return;
      const first = items[0]!;
      const last = items[items.length - 1]!;
      const current = document.activeElement;
      if (event.shiftKey && (current === first || current === panelRef.current)) {
        event.preventDefault();
        last.focus();
      } else if (!event.shiftKey && current === last) {
        event.preventDefault();
        first.focus();
      }
    };
    document.addEventListener("keydown", onKey);
    return () => {
      document.removeEventListener("keydown", onKey);
      unlock();
      if (before && document.contains(before)) before.focus();
    };
  }, [onClose]);

  return (
    <div
      className={cn(
        "fixed inset-0 z-[60] flex justify-center",
        page
          ? cn("items-center bg-[#f4f0e7] dark:bg-[#101217]", !pageOffer && "p-4")
          : framed
            ? "items-center bg-black/65 p-4 backdrop-blur-md"
            : "items-end bg-black/70 backdrop-blur-sm sm:items-center sm:p-4",
        // Above the finish page (GlowFinish, 90), under the ratings (100) and the day's flame (200).
        (request.popup || v2) && "z-[95]",
        !dimmed && !data && "opacity-0",
        fromSheet && (data ? "animate-in fade-in duration-200" : "pointer-events-none opacity-0"),
      )}
      onMouseDown={(event) => {
        if (event.target === event.currentTarget && !page) onClose();
      }}
    >
      {data ? (
        <div
          ref={panelRef}
          role="dialog"
          aria-modal="true"
          aria-labelledby={titleId}
          tabIndex={-1}
          className={
            pageOffer
              ? "size-full outline-none"
              : cn(
                  "animate-in fade-in slide-in-from-bottom-6 relative max-h-[94dvh] w-full overflow-y-auto rounded-t-[26px] border border-[#2a2c37] bg-[#16171d] px-5 pt-7 pb-[max(1.25rem,env(safe-area-inset-bottom))] text-white duration-200 outline-none sm:rounded-[26px] sm:px-[22px]",
                  framed
                    ? cn("zoom-in-95 slide-in-from-bottom-2", SUBSCRIBE_FRAME)
                    : "max-w-[470px]",
                  fromSheet && "upgrade-grow",
                )
          }
        >
          {!pageOffer && (
            <button
              type="button"
              onClick={onClose}
              aria-label={s.close}
              className="absolute top-4 right-4 z-10 grid size-9 place-items-center rounded-full border border-[#2f313d] bg-[#1b1c23] text-[#d6d7e0] transition-colors outline-none hover:bg-[#23252e] focus-visible:ring-2 focus-visible:ring-white"
            >
              <X className="size-[18px]" aria-hidden="true" />
            </button>
          )}
          <UpgradeContent
            key={request.search + request.next}
            data={data}
            request={request}
            s={s}
            titleId={titleId}
            rowDir={locale === "ar" ? "rtl" : "ltr"}
            onClose={onClose}
            onStep={setStep}
          />
        </div>
      ) : (
        slow && (
          <Loader2
            role="status"
            aria-label={s.loading}
            className="size-8 animate-spin text-white/70"
          />
        )
      )}
    </div>
  );
}

/** Step one: the words, the rating, the things the library gives, the price line and the one button. */
function OfferStep({
  s,
  titleId,
  data,
  request,
  progress,
  rowDir,
  cta,
}: {
  s: UpgradeModalStrings;
  titleId: string;
  data: UpgradeModalData;
  request: UpgradeModalRequest;
  progress: GateProgress | null;
  rowDir: "rtl" | "ltr";
  cta: ReactNode;
}) {
  const best = data.plans.find((plan) => plan.badge === "best-value") ?? data.plans.at(-1);
  const rows: { icon: ReactNode; title: string; text: string }[] = [
    {
      icon: <Library className="size-5" aria-hidden="true" />,
      title: s.rowStoriesTitle,
      text: s.rowStoriesText,
    },
    {
      icon: <ListOrdered className="size-5" aria-hidden="true" />,
      title: s.rowLessonsTitle,
      text: s.rowLessonsText,
    },
    {
      icon: <Languages className="size-5" aria-hidden="true" />,
      title: s.rowWordsTitle,
      text: s.rowWordsText,
    },
    ...(data.passagesOpen
      ? [
          {
            icon: <Headphones className="size-5" aria-hidden="true" />,
            title: s.rowPassagesTitle,
            text: s.rowPassagesText,
          },
        ]
      : []),
    {
      icon: <TrendingUp className="size-5" aria-hidden="true" />,
      title: s.rowGrowingTitle,
      text: s.rowGrowingText,
    },
  ];

  return (
    <>
      {request.title && (
        <div className="mr-11 mb-3 flex w-fit max-w-full items-center gap-2 rounded-[10px] border border-[#2a2c37] bg-[#1d1f29] px-2.5 py-1.5 text-xs text-[#a9acc0]">
          <Lock className="size-3.5 shrink-0" aria-hidden="true" />
          <span dir="auto" className="shrink-0">
            {s.contextLabel}
          </span>
          <bdi className="truncate font-medium text-white">{request.title}</bdi>
        </div>
      )}
      <h2
        id={titleId}
        dir="auto"
        className="mt-1 mb-1.5 text-center text-[26px] leading-[1.3] font-medium"
      >
        {s.heading}
      </h2>
      <p dir="auto" className="mb-2.5 text-center text-sm text-[#b9bccf]">
        {s.subheading}
      </p>
      {data.rating && (
        <div className="mb-3.5 flex items-center justify-center gap-2 text-[12.5px] text-[#a9acc0]">
          <span dir="auto">{s.ratingsLine.replace("{count}", data.rating.count)}</span>
          <span aria-hidden="true">·</span>
          <b dir="ltr" className="text-sm font-medium text-white">
            {data.rating.average}
          </b>
          <ShiningStars
            value={Number(data.rating.average)}
            label={s.ratingAria.replace("{rating}", data.rating.average)}
          />
        </div>
      )}

      {/* The learner's own progress, when the second read brings it: it slides open, nothing jumps. */}
      <div
        className={cn(
          "grid transition-[grid-template-rows] duration-300 ease-out",
          progress ? "grid-rows-[1fr]" : "grid-rows-[0fr]",
        )}
      >
        <div className="min-h-0 overflow-hidden">
          {progress && (
            <p
              dir="auto"
              className="mb-3.5 flex items-center gap-2.5 rounded-[14px] border border-[#2e3558] bg-[#1b1f33] px-3 py-2.5 text-[13.5px] leading-6"
            >
              <PencilLine className="size-5 shrink-0 text-[#9aa8ff]" aria-hidden="true" />
              <span>
                <Template
                  text={progress.days === null ? s.progressSentences : s.progressBoth}
                  values={{
                    sentences: <Amount strong>{progress.sentences}</Amount>,
                    days: <Amount strong>{progress.days ?? 0}</Amount>,
                  }}
                />
              </span>
            </p>
          )}
        </div>
      </div>

      <ul className="mb-3.5 overflow-hidden rounded-[18px] border border-[#2a2c37]">
        {rows.map((row) => (
          <li
            key={row.title}
            dir={rowDir}
            className="flex items-center gap-3 border-t border-[#2a2c37] px-3.5 py-3 first:border-t-0"
          >
            <span
              aria-hidden="true"
              className="grid size-10 shrink-0 place-items-center rounded-xl border border-[#30323f] bg-[#232530] text-[#e6e7ef]"
            >
              {row.icon}
            </span>
            <span className="min-w-0 flex-1 text-start">
              <span className="block text-[15px] leading-[1.45] font-medium">{row.title}</span>
              <span className="mt-px block text-[12.5px] leading-normal text-[#a9acc0]">
                {row.text}
              </span>
            </span>
          </li>
        ))}
      </ul>

      {best && (
        <p dir="auto" className="mb-3.5 text-center text-[13px] leading-7 text-[#a9acc0]">
          <Template
            text={s.compareLine}
            values={{ amount: <Amount strong>{best.perMonth}</Amount> }}
          />
        </p>
      )}

      {cta}
      <p dir="auto" className="mt-3.5 text-center text-[11.5px] text-[#8a8da1]">
        {s.trustLine}
      </p>
    </>
  );
}

/** Both steps, inside the pop-up's panel or on a lock page (LockedOffer). */
export function UpgradeContent({
  data,
  request,
  s,
  titleId,
  rowDir,
  onClose,
  onStep,
}: {
  data: UpgradeModalData;
  request: UpgradeModalRequest;
  s: UpgradeModalStrings;
  titleId: string;
  rowDir: "rtl" | "ltr";
  onClose: () => void;
  /** Told which step is drawn. */
  onStep?: (step: "offer" | "pay") => void;
}) {
  const { t, locale, displayLocale } = useLocale();
  const formId = useId();
  // The new look: opened by itself, by a press on something locked, or standing on a lock page.
  const popup = data.popupV2;
  // Straight to the plans only for a signed-in learner: a visitor's way on is the offer's sign-in link.
  // The new look has its plans on the first step already.
  const [step, setStep] = useState<"offer" | "pay">(
    request.startAt === "pay" && data.signedIn && !request.variant && !popup ? "pay" : "offer",
  );
  useLayoutEffect(() => onStep?.(step), [onStep, step]);
  const [progress, setProgress] = useState<GateProgress | null>(null);
  const [state, formAction, pending] = useActionState(startCheckout, initialState);
  useClarityPlans(pending, state.error);
  const best = data.plans.find((plan) => plan.badge === "best-value") ?? data.plans.at(-1)!;
  const startsWithEgypt = data.signedIn && data.egyptWalletOpen && data.preferEgyptWallet;
  const [selectedId, setSelectedId] = useState<PlanId>(best.id);
  const [method, setMethod] = useState<Method>(startsWithEgypt ? "egypt" : "card");
  const [pickedByCountry, setPickedByCountry] = useState(startsWithEgypt);
  const selected = data.plans.find((plan) => plan.id === selectedId) ?? best;

  // Back from the payment partner's page can restore this page frozen on "Redirecting…"; a fresh load is a working one.
  const pendingRef = useRef(false);
  useEffect(() => {
    pendingRef.current = pending;
  }, [pending]);
  useEffect(() => {
    const onPageShow = (event: PageTransitionEvent) => {
      if (event.persisted && pendingRef.current) window.location.reload();
    };
    window.addEventListener("pageshow", onPageShow);
    return () => window.removeEventListener("pageshow", onPageShow);
  }, []);

  // The learner's own figures are asked once the pop-up is open (never waited for), and only for a
  // signed-in learner; the redesigned subscribe pop-up already has them.
  const hasFigures = popup !== null;
  useEffect(() => {
    if (!data.signedIn || hasFigures) return;
    let active = true;
    loadUpgradeProgress()
      .then((result) => {
        if (active && result) setProgress(result);
      })
      .catch(() => undefined);
    return () => {
      active = false;
    };
  }, [data.signedIn, hasFigures]);

  const startAmount = startsWithEgypt ? `${egpPerMonth(best)} ${s.egpUnit}` : best.perMonth;

  if (step === "offer" && request.variant === "blackFriday" && data.sale) {
    const small = cn(BIG_BUTTON, "h-[56px] rounded-[16px] text-[17px] sm:text-[18px]");
    return (
      <BlackFridayOffer
        plans={data.plans}
        percent={data.sale.percent}
        endsAt={data.sale.endsAt}
        titleId={titleId}
        selectedId={selectedId}
        onSelect={setSelectedId}
        onLater={onClose}
        cta={(label) =>
          data.signedIn ? (
            <button
              type="button"
              autoFocus
              onClick={() => {
                void recordBlackFridayPress(selectedId).catch(() => undefined);
                setStep("pay");
              }}
              className={small}
            >
              <span dir="auto">{label.signedIn}</span>
            </button>
          ) : (
            <Link
              href={upgradeSignInHref(null)}
              onClick={() => void recordBlackFridayPress(selectedId).catch(() => undefined)}
              className={small}
            >
              <span dir="auto">{label.guest}</span>
            </Link>
          )
        }
      />
    );
  }

  if (step === "offer" && (popup || request.variant === "subscribeReminder")) {
    // The same language as the rest of this pop-up (its own words follow locale ?? displayLocale).
    const sr = subscribeReminderStrings(locale ?? displayLocale);
    const small = cn(BIG_BUTTON, "h-[56px] rounded-[16px] text-[17px] sm:text-[18px]");
    const reminder = request.variant === "subscribeReminder";
    const { lockPage } = request;
    const press = () => {
      if (reminder)
        void recordSubscribeReminderPress(selectedId, request.popup?.moment ?? null).catch(
          () => undefined,
        );
      else if (lockPage) void recordLockPagePress(lockPage.kind).catch(() => undefined);
    };
    const rating = data.rating && (
      <div
        className={cn(
          "flex items-center justify-center gap-2 text-[12.5px] text-[#a9acc0]",
          !popup && "mt-1.5",
        )}
      >
        <span dir="auto">{sr.ratingsLine.replace("{count}", data.rating.count)}</span>
        <span aria-hidden="true">·</span>
        <b dir="ltr" className="text-sm font-medium text-white">
          {data.rating.average}
        </b>
        <ShiningStars
          value={Number(data.rating.average)}
          label={sr.ratingAria.replace("{rating}", data.rating.average)}
        />
      </div>
    );
    const cta = (label: { signedIn: ReactNode; guest: string }, look = small) =>
      data.signedIn ? (
        <button
          type="button"
          // A page is read from its top; only a window takes the focus to its button.
          autoFocus={!lockPage && !request.page}
          onClick={() => {
            press();
            setStep("pay");
          }}
          className={look}
        >
          <span dir="auto">{label.signedIn}</span>
        </button>
      ) : (
        <Link
          href={upgradeSignInHref(reminder ? null : (request.next ?? data.next))}
          onClick={press}
          className={look}
        >
          <span dir="auto">{label.guest}</span>
        </Link>
      );
    if (popup && request.page)
      return (
        <StageSubscribe
          plans={data.plans}
          popup={popup}
          result={request.popup?.result ?? null}
          egpUnit={s.egpUnit}
          titleId={titleId}
          selectedId={selectedId}
          onSelect={setSelectedId}
          onLater={onClose}
          closeLabel={s.close}
          cta={cta}
        />
      );
    return popup ? (
      <SubscribePopupV2Offer
        plans={data.plans}
        popup={popup}
        result={request.popup?.result ?? null}
        locked={
          request.title ? { label: lockPage?.label ?? s.contextLabel, title: request.title } : null
        }
        heading={request.heading}
        egpUnit={s.egpUnit}
        titleId={titleId}
        selectedId={selectedId}
        onSelect={setSelectedId}
        later={lockPage?.back ?? onClose}
        rating={rating}
        cta={cta}
      />
    ) : (
      <SubscribeReminderOffer
        plans={data.plans}
        titleId={titleId}
        selectedId={selectedId}
        onSelect={setSelectedId}
        onLater={onClose}
        rating={rating}
        cta={cta}
      />
    );
  }

  if (step === "offer") {
    const button = data.signedIn ? (
      <button type="button" autoFocus onClick={() => setStep("pay")} className={BIG_BUTTON}>
        <span dir="auto">
          <Template text={s.startFrom} values={{ amount: <Amount>{startAmount}</Amount> }} />
        </span>
      </button>
    ) : (
      <Link href={upgradeSignInHref(request.next ?? data.next)} className={BIG_BUTTON}>
        <span dir="auto">
          <Template text={s.startFrom} values={{ amount: <Amount>{startAmount}</Amount> }} />
        </span>
      </Link>
    );
    // A visitor in Egypt (and an admin) sees the same window as everyone, in dollars, with a clear
    // Vodafone Cash box just above the button.
    const cta = data.egyptWalletNote ? (
      <>
        <div className="mb-3 flex items-center gap-3 rounded-[16px] border border-[#e60000]/45 bg-[#2a1214] px-3.5 py-3 text-start">
          <VodafoneTile className="size-10 shrink-0 overflow-hidden rounded-[11px]" />
          <div className="min-w-0">
            <p className="text-[15px] leading-snug font-bold text-white" dir="auto">
              {s.egyptNote}
            </p>
            <p className="mt-0.5 text-[13px] text-[#f3b4b4]" dir="auto">
              <Template
                text={s.egyptNoteFrom}
                values={{ amount: <Amount>{`${egpPerMonth(best)} ${s.egpUnit}`}</Amount> }}
              />
            </p>
          </div>
        </div>
        {button}
      </>
    ) : (
      button
    );
    return (
      <OfferStep
        s={s}
        titleId={titleId}
        data={data}
        request={request}
        progress={progress}
        rowDir={rowDir}
        cta={cta}
      />
    );
  }

  // The pop-up's own language, which the redesigned one always has (see upgradeModalStrings above).
  const popupLocale = popup ? (locale ?? displayLocale) : locale;
  // A buyer in Iraq reads the wallets too. Nass's page (permission nassCard) charges dinars, so "Pay in dollars" is not true there.
  const cardDescription = data.showIraqiWallets
    ? `Visa · Mastercard · ${IRAQI_WALLET_METHODS.join(" · ")}`
    : selected.dinars
      ? nassCardStrings(popupLocale).cardDesc
      : s.cardDesc;
  const methods: {
    id: Method;
    name: string;
    description: string;
    logo: ReactNode;
    extra?: ReactNode;
  }[] = [
    {
      id: "card",
      name: s.cardTitle,
      description: cardDescription,
      logo: (
        <span
          aria-hidden="true"
          className="grid size-10 shrink-0 place-items-center rounded-[11px] border border-[#30323f] bg-[#232530] text-[#e6e7ef]"
        >
          <CreditCard className="size-5" />
        </span>
      ),
      extra: (
        <span className="flex gap-1.5">
          <VisaPlate />
          <MastercardPlate />
        </span>
      ),
    },
    ...(data.binancePayOpen
      ? [
          {
            id: "binance" as const,
            name: BINANCE_PAY_METHOD,
            description: s.binanceDesc,
            logo: <BinanceTile className="size-10 shrink-0 rounded-[11px]" />,
          },
        ]
      : []),
    ...(data.egyptWalletOpen
      ? [
          {
            id: "egypt" as const,
            name: EGYPT_WALLET_METHOD,
            description: s.egyptDesc,
            logo: <VodafoneTile className="size-10 shrink-0 overflow-hidden rounded-[11px]" />,
          },
        ]
      : []),
  ];
  if (data.preferEgyptWallet)
    methods.sort((a, b) => Number(b.id === "egypt") - Number(a.id === "egypt"));

  const amount =
    method === "egypt"
      ? `${selected.egp} ${s.egpUnit}`
      : method === "binance"
        ? `${selected.usdt} USDT`
        : selected.price;
  const methodName = method === "egypt" ? EGYPT_WALLET_METHOD : BINANCE_PAY_METHOD;
  const paysByCard = method === "card";

  const methodRows = (
    <fieldset className="mb-[18px] overflow-hidden rounded-[18px] border border-[#2a2c37]">
      {methods.map((item) => {
        const checked = item.id === method;
        return (
          <label
            key={item.id}
            className={cn(
              "relative flex cursor-pointer items-center gap-3 border-t border-[#2a2c37] px-3.5 py-3 transition-colors first:border-t-0 has-[:focus-visible]:ring-2 has-[:focus-visible]:ring-white has-[:focus-visible]:ring-inset",
              checked && "bg-[#202129] shadow-[inset_0_0_0_1.5px_#fff]",
            )}
          >
            <input
              type="radio"
              name="method"
              value={item.id}
              checked={checked}
              onChange={() => {
                setMethod(item.id);
                setPickedByCountry(false);
              }}
              className="sr-only"
            />
            {item.logo}
            <span className="min-w-0 flex-1">
              <span dir="auto" className="block text-[15px] font-medium">
                {item.id === "card" ? item.name : <bdi dir="ltr">{item.name}</bdi>}
              </span>
              <span dir="auto" className="mt-0.5 flex items-center gap-1 text-xs text-[#a9acc0]">
                {item.id === "egypt" && checked && pickedByCountry ? (
                  <>
                    <MapPin className="size-3 shrink-0" aria-hidden="true" />
                    {s.autoPicked}
                  </>
                ) : (
                  item.description
                )}
              </span>
            </span>
            {item.id !== "card" && (data.walletGift?.[selected.id] ?? 0) > 0 && (
              <span
                dir="auto"
                className="shrink-0 rounded-full bg-emerald-500/15 px-2.5 py-0.5 text-xs font-bold text-emerald-400"
              >
                {giftChipText(
                  popup ? (locale ?? displayLocale) : locale,
                  data.walletGift?.[selected.id] ?? 0,
                )}
              </span>
            )}
            {item.extra}
            <Radio checked={checked} />
          </label>
        );
      })}
    </fieldset>
  );
  // Permission binanceClarity: what Binance Pay takes, said before the press and only while it is chosen.
  const needLine = data.binanceClarity && method === "binance" && (
    <p
      dir="auto"
      className="-mt-1 mb-4 flex items-start gap-2.5 px-1 text-[13.5px] leading-[1.65] text-[#d6d7e0]"
    >
      <Info className="mt-[3px] size-[17px] shrink-0 text-[#a9acc0]" aria-hidden="true" />
      <span>{binanceNeedText(popup ? (locale ?? displayLocale) : locale, selected.usdt)}</span>
    </p>
  );
  const nassNote = paysByCard && selected.dinars && (
    <NassCardNote
      locale={popupLocale}
      dinars={selected.dinars}
      price={selected.price}
      onDark
      className="mx-1 -mt-1 mb-3.5"
    />
  );
  const nextPath = request.next ?? data.next;
  const error = state?.error && (
    <p
      role="alert"
      dir="auto"
      className="mt-3 rounded-lg bg-red-500/15 px-3 py-2 text-center text-sm text-red-300"
    >
      {state.error}
    </p>
  );

  // Black Friday and the subscribe reminder, step two: only the way to pay (the plan was chosen on step one), without prices.
  if (request.variant || popup) {
    const bf =
      request.variant === "blackFriday"
        ? blackFridayStrings(locale)
        : subscribeReminderStrings(locale ?? displayLocale);
    // The redesigned subscribe pop-up keeps the plan and the amount in front of the learner up to the last press.
    const v2 = popup ? subscribePopupV2Strings(locale ?? displayLocale) : null;
    const planName = t.premium[PLAN_NAME_KEYS[selected.id]];
    return (
      <form id={formId} action={formAction} className="flex flex-col">
        <input type="hidden" name="plan" value={selected.id} />
        {request.variant && (
          <input
            type="hidden"
            name="src"
            value={
              request.variant === "blackFriday" ? BLACK_FRIDAY_SOURCE : SUBSCRIBE_REMINDER_SOURCE
            }
          />
        )}
        {nextPath && <input type="hidden" name="next" value={nextPath} />}
        <button
          type="button"
          onClick={() => setStep("offer")}
          aria-label={s.back}
          className="absolute top-4 left-4 z-10 grid size-9 place-items-center rounded-full text-[#d6d7e0] transition-colors outline-none hover:bg-white/10 focus-visible:ring-2 focus-visible:ring-white"
        >
          <ArrowLeft className="size-5" aria-hidden="true" />
        </button>
        <h2
          id={titleId}
          dir="auto"
          className="mt-1 mb-1 text-center text-[22px] leading-[1.3] font-bold"
        >
          {bf.methodTitle}
        </h2>
        {v2 ? (
          <div
            dir={(locale ?? displayLocale) === "ar" ? "rtl" : "ltr"}
            data-popup-part="summary"
            className="my-3.5 flex items-center gap-3 rounded-[14px] border border-[#2a2a36] bg-[#16161e] px-3.5 py-3"
          >
            <span className="min-w-0 flex-1 text-start">
              <b className="block text-[15px] leading-[1.45] font-semibold">
                <PopupText text={v2.summary} values={{ plan: planName }} />
              </b>
              <small className="block text-[12.5px] leading-normal text-[#a3a3b3]">
                {v2.summaryNote}
              </small>
            </span>
            <strong className="shrink-0 text-[26px] leading-none font-bold">
              <bdi>{amount}</bdi>
            </strong>
          </div>
        ) : (
          <p dir="auto" className="mb-4 text-center text-[13px] text-[#a3a3b3]">
            {bf.methodSub.replace("{plan}", planName)}
          </p>
        )}
        {methodRows}
        {needLine}
        {nassNote}
        {paysByCard && data.payStrip && (
          <div className="text-foreground mb-3">
            <PayStrip decision={data.payStrip} />
          </div>
        )}
        <button
          type="submit"
          disabled={pending}
          className={cn(BIG_BUTTON, "h-[56px] rounded-[16px] text-[17px] sm:text-[18px]")}
        >
          <span dir="auto">
            {pending ? (
              s.redirecting
            ) : v2 ? (
              <PopupText
                text={paysByCard ? v2.payByCard : v2.payVia}
                values={{ amount, method: methodName }}
              />
            ) : (
              bf.continueCta
            )}
          </span>
        </button>
        {error}
        <p dir="auto" className="mt-3 text-center text-[11px] text-[#8a8da1]">
          {/* The card opens the plan at once; a wallet's transfer is checked first. */}
          {v2 && paysByCard ? v2.footer : bf.footer}
        </p>
      </form>
    );
  }

  return (
    <form id={formId} action={formAction} className="flex flex-col">
      {(request.next ?? data.next) && (
        <input type="hidden" name="next" value={(request.next ?? data.next)!} />
      )}
      <button
        type="button"
        onClick={() => setStep("offer")}
        aria-label={s.back}
        className="absolute top-4 left-4 z-10 grid size-9 place-items-center rounded-full text-[#d6d7e0] transition-colors outline-none hover:bg-white/10 focus-visible:ring-2 focus-visible:ring-white"
      >
        <ArrowLeft className="size-5" aria-hidden="true" />
      </button>
      <h2
        id={titleId}
        dir="auto"
        className="mt-1 mb-1.5 text-center text-[26px] leading-[1.3] font-medium"
      >
        {request.heading ?? s.chooseHeading}
      </h2>
      <p dir="auto" className="mb-[18px] text-center text-sm text-[#a9acc0]">
        {s.chooseSub}
      </p>

      <fieldset className="mb-[18px] overflow-hidden rounded-[18px] border border-[#2a2c37]">
        {data.plans.map((plan) => {
          const checked = plan.id === selectedId;
          const perMonthBig = method === "egypt" ? String(egpPerMonth(plan)) : plan.perMonth;
          const perMonthUnit = method === "egypt" ? s.egpPerMonth : s.perMonth;
          const total =
            method === "egypt"
              ? `${plan.egp} ${s.egpUnit}`
              : method === "binance"
                ? `${plan.usdt} USDT`
                : plan.price;
          const tag =
            plan.badge === "recommended"
              ? { text: s.mostChosen, bg: "#6f7dff", color: "#ffffff" }
              : plan.badge === "best-value"
                ? { text: s.bestValue, bg: "#34c27a", color: "#06210f" }
                : null;
          return (
            <label
              key={plan.id}
              className={cn(
                "relative flex cursor-pointer items-center gap-3 border-t border-[#2a2c37] px-3.5 pt-[21px] pb-3.5 transition-colors first:border-t-0 has-[:focus-visible]:ring-2 has-[:focus-visible]:ring-white has-[:focus-visible]:ring-inset",
                checked && "bg-[#202129] shadow-[inset_0_0_0_1.5px_#fff]",
              )}
            >
              <input
                type="radio"
                name="plan"
                value={plan.id}
                checked={checked}
                onChange={() => setSelectedId(plan.id)}
                className="sr-only"
              />
              {tag && (
                <span
                  dir="auto"
                  className="absolute top-0 left-0 rounded-br-[10px] px-2.5 pt-0.5 pb-[3px] text-[11px] font-medium"
                  style={{ background: tag.bg, color: tag.color }}
                >
                  {tag.text}
                </span>
              )}
              <span className="min-w-0 flex-1">
                <span dir="auto" className="block text-[15px] font-medium">
                  {t.premium[PLAN_NAME_KEYS[plan.id]]}
                </span>
                <span dir="auto" className="mt-0.5 block text-xs text-[#a9acc0]">
                  <Template text={s.payOnce} values={{ amount: <Amount>{total}</Amount> }} />
                  {plan.was && (
                    <>
                      {" "}
                      <bdi className="line-through decoration-[#ff4d3d]">
                        {method === "egypt"
                          ? `${plan.was.egp} ${s.egpUnit}`
                          : method === "binance"
                            ? `${plan.was.usdt} USDT`
                            : plan.was.price}
                      </bdi>
                    </>
                  )}
                </span>
              </span>
              <span dir="ltr" className="flex shrink-0 items-baseline gap-1 text-xs text-[#a9acc0]">
                <span className="text-xl font-medium text-white tabular-nums">{perMonthBig}</span>
                <span dir="auto">{perMonthUnit}</span>
              </span>
              <Radio checked={checked} />
            </label>
          );
        })}
      </fieldset>

      <p dir="auto" className="mb-2 text-center text-[12.5px] text-[#a9acc0]">
        {s.methodHeading}
      </p>
      {methodRows}
      {needLine}
      {nassNote}

      {paysByCard && data.payStrip && (
        <div className="text-foreground mb-3">
          <PayStrip decision={data.payStrip} />
        </div>
      )}

      <button type="submit" disabled={pending} className={BIG_BUTTON}>
        {pending ? (
          <span dir="auto">{s.redirecting}</span>
        ) : (
          <span dir="auto">
            <Template
              text={paysByCard ? s.pay : s.payVia}
              values={{
                amount: <Amount>{amount}</Amount>,
                method: <Amount>{methodName}</Amount>,
              }}
            />
          </span>
        )}
      </button>
      {state?.error && (
        <p
          role="alert"
          dir="auto"
          className="mt-3 rounded-lg bg-red-500/15 px-3 py-2 text-center text-sm text-red-300"
        >
          {state.error}
        </p>
      )}
      <p dir="auto" className="mt-3.5 text-center text-[11.5px] text-[#8a8da1]">
        {s.trustLine}
      </p>
      <p dir="auto" className="mt-2 text-center text-[11px] leading-relaxed text-[#7d8093]">
        {t.premium.termsNoticePrefix}
        <Link
          href={locale && isSupportLocale(locale) ? `/${locale}/terms` : "/terms"}
          prefetch={false}
          className="underline underline-offset-2"
        >
          {t.premium.termsNoticeLink}
        </Link>
        {t.premium.termsNoticeSuffix}
      </p>
    </form>
  );
}

function Radio({ checked }: { checked: boolean }) {
  return (
    <span
      aria-hidden="true"
      className={cn(
        "grid size-[22px] shrink-0 place-items-center rounded-full border-2 transition-all duration-150",
        checked ? "border-white bg-white text-[#16171d]" : "border-[#5a5d70]",
      )}
    >
      <Check
        className={cn(
          "size-3.5 transition-all duration-150",
          checked ? "scale-100 opacity-100" : "scale-50 opacity-0",
        )}
        strokeWidth={3.5}
      />
    </span>
  );
}
