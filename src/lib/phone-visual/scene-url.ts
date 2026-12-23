/** The drawn scene of an episode, one small file each, so the page's own code does not carry them. */
export const sceneUrl = (seriesId: string, number: number) =>
  `/series-scenes/${seriesId}-${number}.svg`;
