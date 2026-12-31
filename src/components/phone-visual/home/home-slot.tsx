import { Suspense, type ReactNode } from "react";

import { TasksBox } from "@/components/home-cards/tasks-box";
import type { HomeEngagementStream } from "@/lib/features/home-engagement";
import type { SeriesMapData } from "@/lib/home-maps/load";
import type { WeekGoal } from "@/lib/progress-page/week";
import type { WordGroupSummary } from "@/types/word-lists";

import wideStyles from "./home-wide.module.css";
import styles from "./home.module.css";
import { PhoneHomeLazy } from "./phone-home-lazy";

async function Loaded({
  stream,
  map,
  groups,
  isPremiumUser,
  story,
  week = null,
  toWords,
  wide = false,
}: {
  stream: HomeEngagementStream;
  map: Promise<SeriesMapData>;
  groups: WordGroupSummary[];
  isPremiumUser: boolean;
  story: { id: string; title: string } | null;
  week?: Promise<WeekGoal | null> | null;
  toWords: boolean;
  wide?: boolean;
}) {
  const [quests, streak, data, weekGoal] = await Promise.all([
    stream.quests,
    stream.streak,
    map,
    week,
  ]);
  const hasDay = Boolean(quests?.quests.some((quest) => quest.today));
  return (
    <>
      {/* A day without Today's tasks keeps the usual tasks box, so the day is never missing. */}
      {!hasDay && (
        <div className={wide ? undefined : "px-3.5"}>
          <TasksBox today={stream.todayISO} quests={quests} streak={streak} />
        </div>
      )}
      <PhoneHomeLazy
        quests={hasDay ? quests : null}
        data={data}
        groups={groups}
        isPremiumUser={isPremiumUser}
        story={story}
        dayKey={stream.todayISO}
        activeDays={(streak?.days ?? [])
          .filter((one) => one.kind === "active")
          .map((one) => one.day)}
        week={weekGoal}
        toWords={toWords}
        wide={wide}
      />
    </>
  );
}

/** The server half of the phone's Home (permission phoneVisual); below 768px only. */
export function PhoneHomeSlot({
  banners,
  footer,
  ...rest
}: {
  stream: HomeEngagementStream;
  map: Promise<SeriesMapData>;
  groups: WordGroupSummary[];
  isPremiumUser: boolean;
  story: { id: string; title: string } | null;
  /** The week and its goal, for the strip that opens «تقدّمي» (permission progressPage). */
  week?: Promise<WeekGoal | null> | null;
  /** The address asked for the words map (?map=words), which has its own tab now. */
  toWords: boolean;
  banners?: ReactNode;
  footer?: ReactNode;
}) {
  return (
    <>
      <div className="px-3.5">{banners}</div>
      <Suspense
        fallback={
          <div aria-hidden="true">
            <div className={`${styles.today} ${styles.waiting}`} />
            <div className={styles.box} />
          </div>
        }
      >
        <Loaded {...rest} />
      </Suspense>
      <div className="px-3.5 pb-6">{footer}</div>
    </>
  );
}

/** The top of the laptop's Home (permission laptopVisual): today's series, then the words, each across the page. */
export function LaptopHomeSlot(
  props: Omit<Parameters<typeof PhoneHomeSlot>[0], "banners" | "footer" | "toWords">,
) {
  return (
    <Suspense
      fallback={
        <div className={wideStyles.home} aria-hidden="true">
          <div className={`${wideStyles.today} ${wideStyles.waiting}`} />
          <div className={wideStyles.box} />
        </div>
      }
    >
      <Loaded {...props} toWords={false} wide />
    </Suspense>
  );
}
