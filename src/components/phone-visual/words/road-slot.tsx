"use client";

import dynamic from "next/dynamic";

import type { WordsDeskProps } from "@/components/core-1000/desk/desk-slot";
import { useWide } from "@/components/core-1000/use-words-home";

import { SectionTabs } from "../section-tabs";
import { loadPhoneRoad } from "./road-load";
import styles from "./road.module.css";

const RoadWait = () => (
  <div className={styles.page} aria-hidden="true">
    <div className={styles.where} />
    <div className={styles.world} />
  </div>
);
const Road = dynamic(() => loadPhoneRoad().then((module) => module.PhoneWordsRoad), {
  ssr: false,
  loading: RoadWait,
});

/** The phone's words page (permission phoneVisual). A laptop loads nothing of the road. */
export function PhoneRoadSlot(props: WordsDeskProps) {
  const wide = useWide();
  return (
    <div className="md:hidden">
      <SectionTabs active="road" />
      {wide ? <RoadWait /> : <Road {...props} />}
    </div>
  );
}
