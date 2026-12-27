"use client";

import styles from "./home.module.css";
import wideStyles from "./home-wide.module.css";
import { PhoneWordsBox } from "./words-box";

const NO_TOPICS: never[] = [];
const nothing = () => {};

/** The words box at the top of the German Home (permission germanSame). It stands inside GermanRoad. */
export function GermanWordsBox({
  isPremiumUser,
  wide = false,
}: {
  isPremiumUser: boolean;
  wide?: boolean;
}) {
  return (
    <div className={wide ? wideStyles.home : styles.home}>
      <PhoneWordsBox
        groups={NO_TOPICS}
        isPremiumUser={isPremiumUser}
        lead
        wide={wide}
        onReady={nothing}
      />
    </div>
  );
}
