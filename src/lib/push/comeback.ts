/**
 * The notification to a learner who has been away (src/app/api/cron/inactive-learners-push): light,
 * a little teasing, a different line each time they have been gone longer, and never a threat or
 * blame. The last one says the reminders stop, and they do. Arabic is فصحى. Pure.
 */

import type { NudgeLanguage } from "@/lib/email/nudges/copy";

export type ComebackStage = "days3" | "week1" | "week2" | "week3" | "last";

/**
 * When each message may go, in whole days since the learner last studied. The gaps are on purpose:
 * whoever is met late in one stage still has three quiet days or more before the next message.
 */
const STAGES: { stage: ComebackStage; from: number; to: number }[] = [
  { stage: "days3", from: 3, to: 4 },
  { stage: "week1", from: 7, to: 10 },
  { stage: "week2", from: 14, to: 17 },
  { stage: "week3", from: 21, to: 24 },
  { stage: "last", from: 30, to: Infinity },
];

export function comebackStage(daysInactive: number): ComebackStage | null {
  return STAGES.find((s) => daysInactive >= s.from && daysInactive <= s.to)?.stage ?? null;
}

/** Nothing before 9 in the morning or from 10 at night, on the learner's own clock. */
export function isComebackHour(localHour: number): boolean {
  return localHour >= 9 && localHour < 22;
}

export interface ComebackText {
  title: string;
  body: string;
}

const TEXTS: Record<NudgeLanguage, Record<ComebackStage, ComebackText>> = {
  ar: {
    days3: {
      title: "درسك يحتاج دقائق قليلة",
      body: "وقد مضت خمس ثوانٍ منها في قراءة هذا الإشعار.",
    },
    week1: {
      title: "جملتك التالية تسأل عنك",
      body: "أخبرناها أنك ستعود اليوم. لا تُحرجنا أمامها.",
    },
    week2: {
      title: "لوحة المفاتيح اشتاقت إليك",
      body: "كتبتَ بها كل شيء هذه الأيام، إلا درسك.",
    },
    week3: {
      title: "لسنا غاضبين",
      body: "نحن فقط ننظر إلى درسك المفتوح منذ ثلاثة أسابيع، بهدوء شديد.",
    },
    last: {
      title: "يبدو أن تذكيراتنا لا تنفع",
      body: "سنتوقف عن إرسالها. تقدّمك محفوظ، ومكانك كما تركته.",
    },
  },
  en: {
    days3: {
      title: "Your lesson takes a few minutes",
      body: "You just spent five seconds of them reading this.",
    },
    week1: {
      title: "Your next sentence is asking about you",
      body: "We told it you'd be back today. Don't make us look bad.",
    },
    week2: {
      title: "Your keyboard misses you",
      body: "You've typed everything lately, except your lesson.",
    },
    week3: {
      title: "We're not upset",
      body: "We're just looking at your open lesson. Three weeks now. Very calmly.",
    },
    last: {
      title: "Our reminders don't seem to help",
      body: "So we'll stop sending them. Your progress is saved, right where you left it.",
    },
  },
  es: {
    days3: {
      title: "Tu lección dura unos minutos",
      body: "Ya has gastado cinco segundos leyendo esto.",
    },
    week1: {
      title: "Tu próxima frase pregunta por ti",
      body: "Le dijimos que volverías hoy. No nos dejes mal.",
    },
    week2: {
      title: "Tu teclado te echa de menos",
      body: "Últimamente has escrito de todo, menos tu lección.",
    },
    week3: {
      title: "No estamos enfadados",
      body: "Solo miramos tu lección abierta desde hace tres semanas. Con mucha calma.",
    },
    last: {
      title: "Parece que nuestros avisos no ayudan",
      body: "Dejaremos de enviarlos. Tu progreso está guardado, justo donde lo dejaste.",
    },
  },
  tr: {
    days3: {
      title: "Dersin birkaç dakika sürer",
      body: "Beş saniyesi bu bildirimi okurken geçti bile.",
    },
    week1: {
      title: "Sıradaki cümlen seni soruyor",
      body: "Bugün döneceğini söyledik. Bizi mahcup etme.",
    },
    week2: {
      title: "Klavyen seni özledi",
      body: "Bu aralar her şeyi yazdın, dersin hariç.",
    },
    week3: {
      title: "Kızgın değiliz",
      body: "Sadece üç haftadır açık duran dersine bakıyoruz. Çok sakince.",
    },
    last: {
      title: "Hatırlatmalarımız işe yaramıyor gibi",
      body: "Artık göndermeyeceğiz. İlerlemen kayıtlı, bıraktığın yerde duruyor.",
    },
  },
};

export function comebackText(stage: ComebackStage, language: NudgeLanguage): ComebackText {
  return TEXTS[language][stage];
}
