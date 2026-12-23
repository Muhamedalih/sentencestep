import { Children, isValidElement, useId, type ReactNode } from "react";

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
  const scene = stagePartScene(stage, part);
  const shapes = isValidElement<{ children?: ReactNode }>(scene)
    ? Children.toArray(scene.props.children)
    : [scene];
  return (
    <g style={stagePartVars(stage, part)} transform={transform}>
      <clipPath id={id}>
        <circle cx="200" cy="158" r="168" />
      </clipPath>
      <circle cx="200" cy="158" r="168" fill={stagePartTones(stage, part).bg} />
      {shapes.map((shape, index) =>
        isGround(shape) ? (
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
