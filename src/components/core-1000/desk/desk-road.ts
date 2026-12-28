import type { PartStop, PartTopic } from "@/components/core-1000/road-part";
import type { RoadPartPlan, RoadStagePlan } from "@/components/core-1000/use-road";
import {
  deskRoad,
  layoutDeskStage,
  type DeskSpot,
  type DeskStageBox,
} from "@/lib/core-1000/desk-layout";
import type { CoreSet } from "@/lib/core-1000/model";
import type { RoadPlace } from "@/lib/core-1000/one-road";
import type { PartCheck } from "@/lib/words-final/road";

/** What stands on the laptop's road (permission wordsDesk), and how each thing looks. */
export type DeskItem =
  | { kind: "set"; place: RoadPlace }
  | { kind: "stop"; stop: PartStop; before: RoadPlace }
  | { kind: "topic"; topic: PartTopic; before: RoadPlace }
  | { kind: "check"; check: PartCheck; before: RoadPlace };

/** Where the learner stands: a set, unless a grammar stop, a review stop or an exam comes before it. */
export interface RoadAt {
  set: CoreSet | null;
  stop: PartStop | null;
  /** The key of a review stop or an exam (permission wordsFinal). */
  check?: string | null;
}

export type DeskState = "done" | "skip" | "now" | "lock" | "off";

export interface DeskNode {
  /** "stage-part-index". */
  key: string;
  item: DeskItem;
  state: DeskState;
  part: RoadPartPlan;
  /** Its place in its stage's drawing, and from the top of the whole road. */
  spot: DeskSpot;
  y: number;
}

export interface DeskStage {
  plan: RoadStagePlan;
  box: DeskStageBox;
  top: number;
  nodes: DeskNode[];
  roads: { key: string; d: string; lit: "done" | "skip" | null }[];
}

export interface DeskRoad {
  stages: DeskStage[];
  height: number;
  /** Where the learner stands. Null once the road is done. */
  now: DeskNode | null;
}

/**
 * The places of a part in road order: five sets, its grammar stops between them, its review stop, its
 * topics, and at the end of a stage its exam.
 */
export function itemsOf({ places, stops, topics, check }: RoadPartPlan): DeskItem[] {
  const items: DeskItem[] = [];
  for (const place of places) {
    items.push({ kind: "set", place });
    for (const stop of stops)
      if (stop.after === place.set.n) items.push({ kind: "stop", stop, before: place });
  }
  const before = places.at(-1)!;
  if (check?.check.kind === "stop") items.push({ kind: "check", check, before });
  for (const topic of topics) items.push({ kind: "topic", topic, before });
  if (check?.check.kind === "exam") items.push({ kind: "check", check, before });
  return items;
}

export const isNow = (item: DeskItem, at: RoadAt) =>
  at.check
    ? item.kind === "check" && item.check.key === at.check
    : at.stop
      ? item.kind === "stop" && item.stop.topicId === at.stop.topicId && item.stop.n === at.stop.n
      : item.kind === "set" && item.place.set === at.set;

export function stateOf(item: DeskItem): DeskState {
  if (item.kind === "set") {
    const { state, locked } = item.place;
    return state === "done" || state === "skip" ? state : locked ? "lock" : "off";
  }
  if (item.kind === "stop") {
    if (item.stop.state === "done") return "done";
    if (item.before.state === "skip") return "skip";
    return item.before.locked ? "lock" : "off";
  }
  if (item.kind === "check") return item.check.state === "ready" ? "off" : item.check.state;
  return item.topic.state === "done" ? "done" : item.topic.state === "skipped" ? "skip" : "off";
}

/** The road after a place takes the colour of the set it leaves; past the learner it is not lit. */
function litAfter(node: DeskNode): "done" | "skip" | null {
  if (node.state === "now") return null;
  const { state } = node.item.kind === "set" ? node.item.place : node.item.before;
  return state === "done" || state === "skip" ? state : null;
}

/** The whole road as it is drawn, with the learner at `at`. */
export function buildDeskRoad(plan: readonly RoadStagePlan[], at: RoadAt): DeskRoad {
  let top = 0;
  let now: DeskNode | null = null;
  let before: DeskNode | null = null;
  const stages = plan.map((stage): DeskStage => {
    const lists = stage.parts.map(itemsOf);
    const box = layoutDeskStage(
      stage.stage.n,
      lists.map((items) => {
        const at_ = items.findIndex((item) => isNow(item, at));
        return {
          items: items.length,
          now: at_ < 0 ? null : at_,
          topicLast: items.at(-1)?.kind === "topic" || items.at(-1)?.kind === "check",
        };
      }),
    );
    const nodes = lists.flatMap((items, p) =>
      items.map((item, i): DeskNode => {
        const spot = box.parts[p]!.spots[i]!;
        const here = isNow(item, at);
        const node: DeskNode = {
          key: `${stage.stage.n}-${p + 1}-${i}`,
          item,
          state: here ? "now" : stateOf(item),
          part: stage.parts[p]!,
          spot,
          y: top + spot.y,
        };
        if (here) now = node;
        return node;
      }),
    );
    const roads: DeskStage["roads"] = [];
    const first = nodes[0]!;
    if (before)
      roads.push({
        key: `in-${stage.stage.n}`,
        d: deskRoad(null, first.spot),
        lit: litAfter(before),
      });
    nodes.forEach((node, i) => {
      const next = nodes[i + 1] ?? null;
      if (!next && stage === plan.at(-1)) return;
      roads.push({
        key: node.key,
        d: deskRoad(node.spot, next?.spot ?? null),
        lit: litAfter(node),
      });
    });
    before = nodes.at(-1)!;
    const view: DeskStage = { plan: stage, box, top, nodes, roads };
    top += box.height;
    return view;
  });
  return { stages, height: top, now };
}

/** A place by its key. */
export function deskNode(road: DeskRoad, key: string | null): DeskNode | null {
  if (!key) return null;
  const n = Number(key.split("-")[0]);
  const stage = road.stages.find((one) => one.plan.stage.n === n);
  return stage?.nodes.find((node) => node.key === key) ?? null;
}
