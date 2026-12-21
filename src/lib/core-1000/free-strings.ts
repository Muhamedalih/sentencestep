import type { SupportLocale } from "@/lib/i18n/locales";

/** The free first station (permission wordsFreeStart), as in reports/words-free-start-mockup-2026-12-21. */

const arWords = (n: number) =>
  n === 1 ? "كلمة واحدة" : n === 2 ? "كلمتين" : n <= 10 ? `${n} كلمات` : `${n} كلمة`;

const AR = {
  boxTitle: "أول محطة من مرحلتك مجانية",
  boxNote: "5 كلمات بمستواك. بقية المرحلة للمشتركين.",
  start: "ابدأ المحطة المجانية",
  signIn: "سجّل الدخول لتبدأ المحطة المجانية",
  used: (stage: number, free: number) =>
    stage === free
      ? "أتممت محطتك المجانية في هذه المرحلة. بقيتها للمشتركين."
      : `المرحلة ${stage} للمشتركين. محطتك المجانية في المرحلة ${free}.`,
  banner: "أول 5 كلمات مجانية · الباقي للمشتركين",
  bubble: "ابدأ مجانًا",
  learned: (n: number) => `تعلّمت ${arWords(n)} من مستواك`,
  left: (n: number, stage: number) => `بقيت ${n} كلمة في المرحلة ${stage}. المحطة التالية:`,
  unlock: "افتح جميع دروس البريميوم",
  road: "العودة إلى الطريق",
  whyDone: "أتممت محطتك المجانية. بقية المرحلة وكل المراحل بعدها مفتوحة في البريميوم.",
  whyOpen: (stage: number) =>
    `محطتك المجانية هي الأولى في المرحلة ${stage}. بقية المراحل مفتوحة في البريميوم.`,
  viewOn: "تعاين الآن كشخص غير مشترك",
  viewEnd: "إنهاء المعاينة",
  viewStart: "للأدمن: شاهد الطريق كشخص غير مشترك",
};

export type FreeStrings = typeof AR;

const EN: FreeStrings = {
  boxTitle: "The first station of your stage is free",
  boxNote: "5 words at your level. The rest of the stage is for subscribers.",
  start: "Start the free station",
  signIn: "Sign in to start the free station",
  used: (stage, free) =>
    stage === free
      ? "You finished your free station in this stage. The rest is for subscribers."
      : `Stage ${stage} is for subscribers. Your free station is in stage ${free}.`,
  banner: "First 5 words free · the rest is Premium",
  bubble: "Start free",
  learned: (n) => `You learned ${n} word${n === 1 ? "" : "s"} at your level`,
  left: (n, stage) => `${n} words left in stage ${stage}. The next station:`,
  unlock: "Unlock every Premium lesson",
  road: "Back to the road",
  whyDone:
    "You finished your free station. The rest of the stage and every stage after it are open in Premium.",
  whyOpen: (stage) =>
    `Your free station is the first of stage ${stage}. The other stages are open in Premium.`,
  viewOn: "You see this as someone without a subscription",
  viewEnd: "Stop",
  viewStart: "Admin: see the road without a subscription",
};

export function freeStrings(locale: SupportLocale | null | undefined): FreeStrings {
  return locale === "ar" ? AR : EN;
}
