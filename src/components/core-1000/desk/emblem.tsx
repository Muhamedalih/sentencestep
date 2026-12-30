import { Children, isValidElement, useId, type CSSProperties, type ReactNode } from "react";

import { useGermanRoad } from "@/components/core-1000/german-road-context";
import { useWordsRoad } from "@/components/core-1000/use-words-road";
import {
  stagePartScene,
  stagePartTones,
  stagePartVars,
} from "@/components/words/word-cover-scenes-stages";

/** A strip of ground as wide as the drawing (three of the first forty have one, none of the later ones): it ends where the badge ends. */
const isGround = (node: ReactNode) =>
  isValidElement<{ x?: string; children?: ReactNode }>(node) &&
  node.type === "rect" &&
  node.props.x === "0";

/**
 * A part's drawing on its own round badge, inside an <svg>: it keeps its colours, so the ground behind it can
 * be one colour (permission wordsDesk). Drawn in the 400 x 300 box of the drawings.
 */
export function Emblem({
  stage,
  part,
  transform,
}: {
  stage: number;
  part: number;
  transform: string;
}) {
  const id = `badge${useId().replace(/[^a-zA-Z0-9]/g, "")}`;
  // On the German road a part is a topic: its own cover's drawing, which was made for a square and ends with the badge.
  const german = useGermanRoad();
  const { order } = useWordsRoad();
  const cover = german?.road.stages[stage - 1]?.parts[part - 1]?.cover;
  const drawing = german && cover ? german.draw(cover.title, cover.level) : null;
  const scene = drawing ? drawing.scene : stagePartScene(stage, part, order);
  const tones = drawing ? drawing.tones : stagePartTones(stage, part, order);
  const vars = drawing
    ? (Object.fromEntries(
        Object.entries(drawing.tones).map(([tone, colour]) => [`--wc-${tone}`, colour]),
      ) as CSSProperties)
    : stagePartVars(stage, part, order);
  const shapes = isValidElement<{ children?: ReactNode }>(scene)
    ? Children.toArray(scene.props.children)
    : [scene];
  return (
    <g style={vars} transform={transform}>
      <clipPath id={id}>
        <circle cx="200" cy="158" r="168" />
      </clipPath>
      <circle cx="200" cy="158" r="168" fill={tones.bg} />
      {shapes.map((shape, index) =>
        drawing || isGround(shape) ? (
          <g key={index} clipPath={`url(#${id})`}>
            {shape}
          </g>
        ) : (
          shape
        ),
      )}
    </g>
  );
}
