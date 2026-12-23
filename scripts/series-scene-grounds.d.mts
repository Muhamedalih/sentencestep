export type SceneGround = readonly [background: string, line: number | null, ground: string | null];
export function groundOf(svg: string): SceneGround;
export function readGrounds(folder?: string): Record<string, SceneGround>;
