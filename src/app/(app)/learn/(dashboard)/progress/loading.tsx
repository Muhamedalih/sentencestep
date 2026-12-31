import { Skeleton } from "@/components/ui/skeleton";

/** The page's own cards, empty: the week, the totals and the achievements, where they will stand. */
export default function Loading() {
  return (
    <div
      className="mx-auto w-full max-w-[1400px] px-3.5 pt-[58px] pb-6 md:pt-4 md:pr-9 md:pb-10 md:pl-7"
      aria-hidden="true"
    >
      <div className="grid gap-3 md:gap-4 lg:grid-cols-[1.32fr_1fr]">
        <Skeleton className="h-[330px] rounded-3xl md:h-[420px]" />
        <div className="grid content-start gap-3 md:gap-4">
          <Skeleton className="h-[230px] rounded-3xl" />
          <Skeleton className="h-[260px] rounded-3xl" />
        </div>
      </div>
    </div>
  );
}
