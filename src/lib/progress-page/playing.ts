/**
 * Whether a listening text or a video plays right now, for the study clock (see StudyTimer). The players say
 * so here; nobody listens unless permission progressPage is open to the learner.
 */
type Player = "passage" | "video";

const playing = new Set<Player>();
const watchers = new Set<(on: boolean) => void>();

export function notePlaying(player: Player, on: boolean): void {
  if (on === playing.has(player)) return;
  if (on) playing.add(player);
  else playing.delete(player);
  for (const watch of watchers) watch(playing.size > 0);
}

export const isPlaying = (): boolean => playing.size > 0;

export function watchPlaying(watch: (on: boolean) => void): () => void {
  watchers.add(watch);
  return () => {
    watchers.delete(watch);
  };
}
