import Link from "next/link";

import { SaveStopAnswer } from "@/components/billing/save-stop-answer";
import { Logo } from "@/components/layout/logo";
import { Button } from "@/components/ui/button";
import { binanceClarityStrings } from "@/lib/billing/binance/clarity-strings";
import { verifyStopToken } from "@/lib/billing/binance/stop-reason-link";
import { isStopReason } from "@/lib/billing/binance/stop-reasons";
import { nudgeLanguage } from "@/lib/email/nudges/copy";
import { pageMetadata } from "@/lib/i18n/page-metadata";

export const generateMetadata = () =>
  pageMetadata("Your answer", { robots: { index: false, follow: false } });

type Param = string | string[] | undefined;

/**
 * Where an answer in the "one step left" email lands (permission binanceClarity). The link is signed for
 * its order (see stop-reason-link.ts), so it works signed out. Opening the page writes nothing by itself:
 * the browser sends the answer once the page is drawn, so a mail filter that only fetches the links of an
 * email does not answer for the learner. The page can change nothing about the order.
 */
export default async function PaymentQuestionPage({
  searchParams,
}: {
  searchParams: Promise<{ o?: Param; r?: Param; l?: Param; t?: Param }>;
}) {
  const { o, r, l, t } = await searchParams;
  const language = nudgeLanguage(typeof l === "string" ? l : null);
  const s = binanceClarityStrings(language);
  const valid = verifyStopToken(o, t, process.env.SUPABASE_SERVICE_ROLE_KEY) && isStopReason(r);

  return (
    <div
      dir={language === "ar" ? "rtl" : "ltr"}
      className="mx-auto flex min-h-svh max-w-md flex-col justify-center px-6 py-16"
    >
      <Link
        href="/"
        className="mb-8 inline-flex min-h-11 items-center self-start"
        aria-label="SentenceStep"
      >
        <Logo />
      </Link>
      {valid && typeof o === "string" && typeof t === "string" ? (
        <>
          <SaveStopAnswer reference={o} reason={r} token={t} />
          <h1 className="text-xl font-semibold">{s.thanksTitle}</h1>
          <p className="text-muted-foreground mt-3 text-sm">{s.thanksBody}</p>
        </>
      ) : (
        <p className="text-muted-foreground text-sm">{s.badLink}</p>
      )}
      <Button asChild className="mt-6 self-start">
        <Link href="/upgrade">{s.thanksLink}</Link>
      </Button>
    </div>
  );
}
