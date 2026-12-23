import { isNow, itemsOf, stateOf, type DeskItem } from "@/components/core-1000/desk/desk-road";
import type { PartStop } from "@/components/core-1000/road-part";
import type { RoadPartPlan, RoadStagePlan } from "@/components/core-1000/use-road";
import type { CoreSet } from "@/lib/core-1000/model";

/** Heights of the approved mock-up (reports/site-visual-mobile-v2-2026-12-23.html). */
export const HEAD_HEIGHT = 118;
export const FOLD_HEIGHT = 88;
const PITCH = 88;
/** The spine beside the folded stages and the stage heads: its middle. */
const SPINE = 38;

export type RoadLit = "done" | "skip" | null;
export type NodeState = "done" | "skip" | "now" | "lock" | "off";

export interface PhoneNode {
  /** "stage-part-index", as on the laptop's road. */
  key: string;
  item: DeskItem;
  state: NodeState;
  part: RoadPartPlan;
  x: number;
  y: number;
}

export interface PhonePart {
  plan: RoadPartPlan;
  /** The side its drawing stands on: 1 is the right. */
  side: 1 | -1;
  x: number;
  y: number;
}

export interface PhoneStage {
  parts: PhonePart[];
  nodes: PhoneNode[];
  roads: { key: string; d: string; lit: RoadLit }[];
  height: number;
}

interface Point {
  x: number;
  y: number;
}
const curve = (a: Point, b: Point) => {
  const h = (b.y - a.y) * 0.52;
  return `M${a.x} ${a.y}C${a.x} ${a.y + h} ${b.x} ${b.y - h} ${b.x} ${b.y}`;
};
const litOf = (state: string): RoadLit => (state === "done" || state === "skip" ? state : null);

/** The places of one stage, by key, with the learner at `at`. */
export function stageNodes(
  plan: RoadStagePlan,
  at: { set: CoreSet | null; stop: PartStop | null },
): Omit<PhoneNode, "x" | "y">[] {
  return plan.parts.flatMap((part) =>
    itemsOf(part).map((item, index) => ({
      key: `${plan.stage.n}-${part.part.n}-${index}`,
      item,
      state: isNow(item, at) ? "now" : stateOf(item),
      part,
    })),
  );
}

/**
 * One open stage as the phone draws it: its head, then four parts, each starting at its own drawing, first
 * on one side and then on the other, with one road through everything.
 */
export function layoutPhoneStage(
  plan: RoadStagePlan,
  at: { set: CoreSet | null; stop: PartStop | null },
  width: number,
  last: boolean,
): PhoneStage {
  const middle = width / 2;
  const swing = width * 0.215;
  const all = stageNodes(plan, at);
  const parts: PhonePart[] = [];
  const nodes: PhoneNode[] = [];
  let y = HEAD_HEIGHT + 10;
  plan.parts.forEach((one, index) => {
    const side = ((plan.stage.n - 1) * 4 + index + 1) % 2 ? 1 : -1;
    const top = y + 70;
    parts.push({ plan: one, side, x: middle + side * (middle - 86), y: top });
    y = top + 130;
    all
      .filter((node) => node.part === one)
      .forEach((node, i) => {
        const now = node.state === "now";
        if (now) y += 24;
        nodes.push({
          ...node,
          x: Math.round((middle + side * swing * Math.cos((Math.PI * (i + 0.55)) / 3.1)) * 10) / 10,
          y,
        });
        y += PITCH + (now ? 26 : 0);
      });
    y += 2;
  });
  const height = y + 26;

  // The road: in from the spine, through every drawing and place, and back to the spine.
  const start = { x: SPINE, y: HEAD_HEIGHT - 32 };
  const stops: (Point & { node?: PhoneNode })[] = [start];
  for (const part of parts) {
    stops.push(part);
    for (const node of nodes)
      if (node.part === part.plan) stops.push({ x: node.x, y: node.y, node });
  }
  if (!last) stops.push({ x: SPINE, y: height });
  const roads = stops.slice(0, -1).map((from, i) => {
    const to = stops[i + 1]!;
    // The piece after a place takes that place's colour; the pieces around a drawing, the next place's.
    const next = to.node ?? stops[i + 2]?.node;
    return {
      key: from.node?.key ?? `in-${i}`,
      d: curve(from, to),
      lit: from.node ? litOf(from.node.state) : next ? litOf(next.state) : null,
    };
  });
  return { parts, nodes, roads, height };
}
