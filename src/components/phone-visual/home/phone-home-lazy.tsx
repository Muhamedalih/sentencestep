"use client";

import dynamic from "next/dynamic";
import type { ComponentProps } from "react";

import wideStyles from "./home-wide.module.css";
import styles from "./home.module.css";

const load = () => import("./phone-home").then((module) => module.PhoneHome);

const OnPhone = dynamic(load, {
  loading: () => (
    <div aria-hidden="true">
      <div className={`${styles.today} ${styles.waiting}`} />
      <div className={styles.box} />
    </div>
  ),
});
const OnLaptop = dynamic(load, {
  loading: () => (
    <div className={wideStyles.home} aria-hidden="true">
      <div className={`${wideStyles.today} ${wideStyles.waiting}`} />
      <div className={wideStyles.box} />
    </div>
  ),
});

/** The new look's Home as its own file: fetched only by whoever the look is open to (permissions phoneVisual and laptopVisual). */
export function PhoneHomeLazy(props: ComponentProps<typeof OnPhone>) {
  return props.wide ? <OnLaptop {...props} /> : <OnPhone {...props} />;
}
