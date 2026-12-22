/**
 * Where everything stands on the laptop's words road (permission wordsDesk), in the 820 px wide drawing of
 * reports/site-visual-v4-2026-12-23.html: each part of a stage has its sign and its emblem on one side and
 * its places on the other, three in a row, and the next part is the mirror image. Pure and client-safe.
 */

export const DESK_WIDTH = 820;
/** The bar with the stage's name at the top of each stage. */
export const DESK_BAR = 58;
/** The learner's own place, and the others. */
export const NOW_SIZE = 92;

const COLUMNS = [404, 250, 96] as const;
const LIFT = [0, -12, 6] as const;
const PITCH = 132;
const FIRST = 98;
/** Room over a row for the bubble of the learner's place. */
const NOW_ROOM = 52;
const NOW_ROOM_FIRST = 58;
/** A part is never shorter than its emblem. */
const PART_MIN = 416;

export interface DeskPartShape {
  /** Places, grammar stops and topics standing on the part. */
  items: number;
  /** The place the learner is at, when it is one of them. */
  now: number | null;
  /** The last one is a topic: its name goes beside it, since the road leaves under it. */
  topicLast: boolean;
}

export interface DeskSpot {
  x: number;
  y: number;
  /** 0 to 2, from the part's sign outwards. */
  column: number;
  row: number;
  part: number;
  flip: boolean;
  /** Where its name stands when it cannot stand under it. */
  side: "left" | "right" | null;
}

export interface DeskPartBox {
  y: number;
  height: number;
  /** The mirror image: sign on the left, places on the right. */
  flip: boolean;
  spots: DeskSpot[];
}

export interface DeskStageBox {
  height: number;
  parts: DeskPartBox[];
}

/** The places of one stage. `stage` is 1 to 10; its four parts take turns with the ones before it. */
export function layoutDeskStage(stage: number, shapes: readonly DeskPartShape[]): DeskStageBox {
  let y = DESK_BAR;
  const parts = shapes.map((shape, index) => {
    const flip = ((stage - 1) * shapes.length + index) % 2 === 1;
    const spots: DeskSpot[] = [];
    let rowY = y + FIRST;
    for (let i = 0; i < shape.items; i += 1) {
      const row = Math.floor(i / 3);
      if (i % 3 === 0) {
        if (row > 0) rowY += PITCH;
        if (shape.now !== null && Math.floor(shape.now / 3) === row)
          rowY += row > 0 ? NOW_ROOM : NOW_ROOM_FIRST;
      }
      const column = row % 2 ? 2 - (i % 3) : i % 3;
      const x = COLUMNS[column]!;
      const last = shape.topicLast && i === shape.items - 1 && row > 0 && column < 2;
      spots.push({
        x: flip ? DESK_WIDTH - x : x,
        y: rowY + LIFT[column]!,
        column,
        row,
        part: index + 1,
        flip,
        // The free side: the road comes from the sign's side on a row that runs outwards, and from the
        // other side on a row that runs back.
        side: last ? (flip === (row % 2 === 0) ? "right" : "left") : null,
      });
    }
    const height = Math.max(rowY + 84 - y, PART_MIN);
    const box: DeskPartBox = { y, height, flip, spots };
    y += height;
    return box;
  });
  return { height: y, parts };
}

/** Which way the road bends after a place that ends its row: -1 left, 1 right, 0 when it does not. */
export function deskBend({ row, column, flip }: DeskSpot): -1 | 0 | 1 {
  if (column !== (row % 2 ? 0 : 2)) return 0;
  return (column === 2) !== flip ? -1 : 1;
}

/** The stretch of road between two places; null is the stage before or after. */
export function deskRoad(a: DeskSpot | null, b: DeskSpot | null): string {
  if (!a && !b) return "";
  if (!a) return `M410 0C410 60 ${b!.x} ${b!.y - 90} ${b!.x} ${b!.y}`;
  if (!b) return `M${a.x} ${a.y}C${a.x} ${a.y + 70} 410 ${a.y + 40} 410 ${a.y + 140}`;
  if (a.part === b.part) {
    if (a.row === b.row) {
      const half = (b.x - a.x) / 2;
      return `M${a.x} ${a.y}C${a.x + half} ${a.y + 10} ${b.x - half} ${b.y - 10} ${b.x} ${b.y}`;
    }
    // A turn at the end of a row bends out to the side it is on.
    const out = deskBend(a) * 96;
    return `M${a.x} ${a.y}C${a.x + out} ${a.y + 8} ${b.x + out} ${b.y - 8} ${b.x} ${b.y}`;
  }
  const down = b.y - a.y;
  return `M${a.x} ${a.y}C${a.x} ${a.y + down * 0.55} ${b.x} ${b.y - down * 0.6} ${b.x} ${b.y}`;
}

/** Where the road's window opens so the learner's place is seen with its part's sign when both fit. */
export function deskLanding(placeY: number, partY: number, firstPart: boolean): number {
  return Math.max(
    0,
    Math.min(placeY - 210, Math.max(partY - (firstPart ? DESK_BAR : -4), placeY - 380)),
  );
}
