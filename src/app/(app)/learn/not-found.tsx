import Link from "next/link";
import { Compass } from "lucide-react";

import { Spark } from "@/components/spark/spark";
import { SparkSwap } from "@/components/spark/spark-swap";
import { Button } from "@/components/ui/button";
import { getDictionary, fallbackDictionary } from "@/lib/i18n/dictionary";
import { getLocale } from "@/lib/i18n/get-locale";

export default async function LearnNotFound() {
  const locale = await getLocale();
  const t = locale ? getDictionary(locale) : fallbackDictionary;

  return (
    <div className="mx-auto flex max-w-3xl flex-col items-center gap-4 px-6 py-24 text-center sm:py-32">
      {/* With the spark identity: «شرارة»'s «أوبس» instead of the compass. */}
      <SparkSwap
        off={
          <div className="bg-brand-muted text-primary flex size-14 items-center justify-center rounded-full">
            <Compass className="size-7" aria-hidden="true" />
          </div>
        }
        on={<Spark size={84} face="oops" motion="shake" still />}
      />
      <h1 className="text-2xl font-semibold tracking-tight">{t.errors.lessonNotFoundHeading}</h1>
      <p className="text-muted-foreground max-w-sm">{t.errors.lessonNotFoundBody}</p>
      <Button asChild className="mt-2">
        <Link href="/learn">{t.errors.backToDashboard}</Link>
      </Button>
    </div>
  );
}
