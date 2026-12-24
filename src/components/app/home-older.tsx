"use client";

import dynamic from "next/dynamic";
import type { ComponentProps } from "react";

/**
 * The large parts of the Homes that came before the Home cards (permission homeCards), each its own file:
 * the page can still draw them, but a learner on the cards no longer downloads them.
 */
const Wait = () => (
  <div className="bg-muted/60 min-h-[19.75rem] animate-pulse rounded-2xl" aria-hidden="true" />
);
const Hero = dynamic(() => import("./home-hero").then((module) => module.HomeHero), {
  loading: Wait,
});
const Plan = dynamic(() => import("./home-plan").then((module) => module.HomePlan), {
  loading: Wait,
});
const Today = dynamic(
  () => import("@/components/home-today/today-box").then((module) => module.TodayBox),
  { loading: Wait },
);

export const HomeHero = (props: ComponentProps<typeof Hero>) => <Hero {...props} />;
export const HomePlan = (props: ComponentProps<typeof Plan>) => <Plan {...props} />;
export const TodayBox = (props: ComponentProps<typeof Today>) => <Today {...props} />;
