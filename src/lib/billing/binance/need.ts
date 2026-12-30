import type { SupportLocale } from "@/lib/i18n/locales";

/**
 * What paying with Binance Pay takes, said before the press (permission binanceClarity): one line above
 * the pay button, only while Binance Pay is the chosen way. Kept apart from clarity-strings.ts so the
 * checkout loads this line alone. In Arabic "7 USDT" is isolated left-to-right (LRI … PDI).
 */
export function binanceNeedText(locale: SupportLocale | null | undefined, usdt: string): string {
  switch (locale) {
    case "ar":
      return `تحتاج حساب باينانس فيه \u2066${usdt} USDT\u2069، وتحوّل بنفسك من تطبيقه.`;
    case "es":
      return `Necesitas una cuenta de Binance con ${usdt} USDT, y envías el pago desde su aplicación.`;
    case "tr":
      return `İçinde ${usdt} USDT olan bir Binance hesabı gerekir; transferi Binance uygulamasından kendin yaparsın.`;
    default:
      return `You need a Binance account with ${usdt} USDT in it, and you send it yourself from the Binance app.`;
  }
}
