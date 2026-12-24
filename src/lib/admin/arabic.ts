/** Arabic wording for the admin console: counted words, "how long ago", dates, and what the server actions answer. */

type Forms = { one: string; two: string; few: string; many: string; other: string };

const RULES = new Intl.PluralRules("ar");

function counted(n: number, forms: Forms): string {
  const kind = RULES.select(n);
  if (kind === "one") return forms.one;
  if (kind === "two") return forms.two;
  const number = n.toLocaleString("en-US");
  if (kind === "few") return `${number} ${forms.few}`;
  if (kind === "many") return `${number} ${forms.many}`;
  return `${number} ${forms.other}`;
}

const DAYS: Forms = { one: "يوم واحد", two: "يومان", few: "أيام", many: "يومًا", other: "يوم" };
const HOURS: Forms = { one: "ساعة", two: "ساعتين", few: "ساعات", many: "ساعة", other: "ساعة" };
const MINUTES: Forms = {
  one: "دقيقة",
  two: "دقيقتين",
  few: "دقائق",
  many: "دقيقة",
  other: "دقيقة",
};
const AGO_DAYS: Forms = { one: "يوم", two: "يومين", few: "أيام", many: "يومًا", other: "يوم" };

/** "30 يومًا", "3 أيام", "يومان". */
export function daysAr(n: number): string {
  return counted(n, DAYS);
}

/** "قبل 14 دقيقة"; anything older than a month is a date. */
export function agoAr(iso: string, now: number): string {
  const minutes = Math.max(0, Math.round((now - Date.parse(iso)) / 60_000));
  if (minutes < 1) return "الآن";
  if (minutes < 60) return `قبل ${counted(minutes, MINUTES)}`;
  const hours = Math.round(minutes / 60);
  if (hours < 24) return `قبل ${counted(hours, HOURS)}`;
  const days = Math.round(hours / 24);
  if (days <= 30) return `قبل ${counted(days, AGO_DAYS)}`;
  return dateAr(iso);
}

/** "45 ثانية", "3 دقائق", "1:05 ساعة". */
export function durationAr(totalSeconds: number): string {
  const seconds = Math.max(0, Math.round(totalSeconds));
  if (seconds < 60) return `${seconds} ثانية`;
  const minutes = Math.round(seconds / 60);
  if (minutes < 60) return counted(minutes, MINUTES);
  return `${Math.floor(minutes / 60)}:${String(minutes % 60).padStart(2, "0")} ساعة`;
}

/** "24 كانون الأول 2026", as the day is in Baghdad. */
export function dateAr(iso: string): string {
  return new Date(iso).toLocaleDateString("ar-IQ-u-nu-latn", {
    day: "numeric",
    month: "long",
    year: "numeric",
    timeZone: "Asia/Baghdad",
  });
}

/** "24 كانون الأول، 11:56 ص" on a Baghdad clock. */
export function dateTimeAr(iso: string): string {
  return new Date(iso).toLocaleString("ar-IQ-u-nu-latn", {
    day: "numeric",
    month: "long",
    hour: "numeric",
    minute: "2-digit",
    timeZone: "Asia/Baghdad",
  });
}

const EXACT: Record<string, string> = {
  "You don't have permission to do that.": "لا تملك صلاحية لهذا.",
  "Couldn't do that. Please try again.": "تعذّر ذلك. حاول مرة أخرى.",
  "Couldn't change the rate. Please try again.": "تعذّر تغيير السعر. حاول مرة أخرى.",
  "Linked, and Premium is active.": "تم الربط، والبريميوم فعّال.",
  "Linked. Premium will be active within a few minutes.": "تم الربط. يتفعل البريميوم خلال دقائق.",
  "Automatic again, and updated just now.": "رجع السعر تلقائيًا، وتحدّث الآن.",
  "Automatic again. The next daily reading will update it.":
    "رجع السعر تلقائيًا. يتحدّث مع قراءة الغد.",
  "The service's number was refused (out of range or too far from the current rate). Set it by hand if the market really moved.":
    "رقم الخدمة مرفوض لأنه بعيد جدًا عن السعر الحالي. اكتبه بيدك إن تغيّر السوق فعلًا.",
  "Enter a subject.": "اكتب عنوان الرسالة.",
  "Write a message.": "اكتب الرد أولًا.",
  "Service role key isn't configured for this environment.":
    "مفتاح الخدمة غير مضبوط على هذا الخادم.",
  "Enter an email address.": "اكتب الإيميل.",
  "Couldn't search for that user. Please try again.": "تعذّر البحث عن الحساب. حاول مرة أخرى.",
  "No account found with that email. They need to sign up first.":
    "لا يوجد حساب بهذا الإيميل. يجب أن يسجّل أولًا.",
  "No account found with that email.": "لا يوجد حساب بهذا الإيميل.",
  "Couldn't read that account's subscription. Please try again.":
    "تعذّرت قراءة اشتراك هذا الحساب. حاول مرة أخرى.",
  "Couldn't save that. Please try again.": "تعذّر الحفظ. حاول مرة أخرى.",
  "Ignored.": "تم التجاهل.",
  "Closed.": "أُغلق الطلب.",
  "Saved.": "تم الحفظ.",
  "Deleted.": "تم الحذف.",
  "Invalid status.": "حالة غير صحيحة.",
  "Failed to update this report. Please try again.": "تعذّر تحديث التبليغ. حاول مرة أخرى.",
  "Failed to update this message. Please try again.": "تعذّر تحديث الرسالة. حاول مرة أخرى.",
  "Failed to update this rating. Please try again.": "تعذّر تحديث التقييم. حاول مرة أخرى.",
  "Couldn't load this report. Please try again.": "تعذّر فتح التبليغ. حاول مرة أخرى.",
  "Couldn't load this message. Please try again.": "تعذّر فتح الرسالة. حاول مرة أخرى.",
  "Couldn't load this rating. Please try again.": "تعذّر فتح التقييم. حاول مرة أخرى.",
  "Nothing was sent — no email provider is configured. Set EMAIL_PROVIDER_API_KEY and EMAIL_FROM_ADDRESS.":
    "لم يُرسل شيء: خدمة الإيميل غير مضبوطة على هذا الخادم.",
  "Binance Pay isn't configured on this server.": "باينانس غير مضبوط على هذا الخادم.",
  "Vodafone Cash isn't configured on this server.": "فودافون كاش غير مضبوط على هذا الخادم.",
  "This transfer is already used or ignored.": "هذا التحويل مستعمل أو متجاهَل من قبل.",
  "That order is closed or already paid.": "هذا الطلب مغلق أو مدفوع من قبل.",
  "The transfer is less than the order's price.": "التحويل أقل من سعر الطلب.",
  "Your own rate is in use. Switch back to the automatic rate first.":
    "السعر الذي كتبته أنت هو المستعمل. ارجع إلى التلقائي أولًا.",
  "Updated from the rate service.": "تم تحديث السعر.",
  "Couldn't reach the rate service. The current rate is kept.":
    "تعذّر الوصول إلى خدمة السعر. بقي السعر الحالي.",
  "That is not a YouTube link, a level or a time range the factory can use.":
    "هذا ليس رابط يوتيوب صحيحًا، أو المستوى أو الوقت غير صحيح.",
  "This video is already in the queue.": "هذا الفيديو موجود في الطابور.",
  "Could not add the video to the queue.": "تعذّرت إضافة الفيديو.",
  "Added to the queue. Your PC will start on it within half a minute.":
    "أُضيف إلى الطابور. يبدأ حاسوبك به خلال نصف دقيقة.",
  // Why a Binance transfer waits
  "Not a payment to the shop (wrong type or coin).": "ليس دفعًا للموقع (النوع أو العملة مختلفة).",
  "No order code in the note.": "لا يوجد رمز طلب في الملاحظة.",
  "The note has a code that no order uses.": "الرمز المكتوب لا يخص أي طلب.",
  "The note names more than one order.": "في الملاحظة أكثر من رمز طلب.",
  "The order it names was closed.": "الطلب المذكور مغلق.",
  "The order it names is already paid.": "الطلب المذكور مدفوع من قبل.",
  "The transfer is older than the order it names.": "التحويل أقدم من الطلب.",
  "The transfer came after the order's allowed time.": "وصل التحويل بعد الوقت المسموح للطلب.",
  "The amount is lower than the order's price.": "المبلغ أقل من سعر الطلب.",
  "Ready: it is linked on the relay's next visit.": "جاهز: يُربط وحده بعد قليل.",
  "Automatic activation is off: link it by hand.": "التفعيل التلقائي مطفأ: اربطه بيدك.",
  // Why a Vodafone transfer waits
  "The message does not show the sender's number.": "الرسالة لا تُظهر رقم المرسل.",
  "The message is about a different wallet than the shop's.": "الرسالة عن محفظة أخرى.",
  "No order is waiting for a transfer from this number.": "لا يوجد طلب ينتظر تحويلًا من هذا الرقم.",
  "The order for this number was closed.": "طلب هذا الرقم مغلق.",
  "The order for this number is already paid.": "طلب هذا الرقم مدفوع من قبل.",
  "The transfer is older than the order for this number.": "التحويل أقدم من طلب هذا الرقم.",
  "This number has an order, but for a different amount.": "لهذا الرقم طلب، لكن بمبلغ مختلف.",
  "More than one learner's order fits this number and amount.":
    "أكثر من طلب يناسب هذا الرقم والمبلغ.",
  "Ready: it is linked on the next message or the next check.": "جاهز: يُربط وحده بعد قليل.",
};

/**
 * What a server action or a payment rule answered, in Arabic. The actions keep their English sentences
 * (the e-mails, the logs and the other admin pages use them), so the console translates at the edge; a
 * sentence it does not know is shown as it is rather than hidden.
 */
export function answerAr(message: string): string {
  const exact = EXACT[message];
  if (exact) return exact;

  const days = /^Enter a whole number of days between (\d+) and (\d+)\.$/.exec(message);
  if (days) return `اكتب عدد أيام بين ${days[1]} و${days[2]}.`;
  const given = /^(\S+) has Premium until (.+?) \(\+(\d+) days/.exec(message);
  if (given) {
    const until = dateAr(new Date(`${given[2]} 12:00 UTC`).toISOString());
    return `أُعطي ${given[1]} بريميوم حتى ${until} (+${daysAr(Number(given[3]))}).`;
  }
  const unlimited = /^(\S+) already has Premium with no end date/.exec(message);
  if (unlimited) return `${unlimited[1]} لديه بريميوم بلا نهاية، فلا شيء يُضاف.`;
  const free = /^(\S+) is back on the free plan\.$/.exec(message);
  if (free) return `${free[1]} رجع إلى المجاني.`;
  const none = /^(\S+) has no subscription to cancel\.$/.exec(message);
  if (none) return `${none[1]} ليس لديه اشتراك لإلغائه.`;
  const sent = /^(?:Reply|Email) sent to (\S+)\.$/.exec(message);
  if (sent) return `أُرسل الرد إلى ${sent[1]}.`;
  const rate = /^Enter a rate between (\S+) and (\S+)\.$/.exec(message);
  if (rate) return `اكتب سعرًا بين ${rate[1]} و${rate[2]}.`;
  const byHand = /^Saved\. Prices use (\S+) until you switch back to automatic\.$/.exec(message);
  if (byHand) return `تم الحفظ. الأسعار على ${byHand[1]} إلى أن ترجع إلى التلقائي.`;
  return message;
}
