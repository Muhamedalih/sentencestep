/**
 * A finished sentence goes to its place in the list at the left (permission lessonLook, a laptop). Each word flies
 * on its own from where it stood to where the list wrote it, so the two may break their lines differently.
 */

interface Word {
  text: string;
  left: number;
  top: number;
  height: number;
}

export interface TakenSentence {
  words: Word[];
  font: { family: string; size: number; weight: string; color: string };
}

const FLIGHT_MS = 460;
const LANDING_MS = 160;

let landed: (() => void) | null = null;

/** Where the sentence's words stand now. Read before the next one takes their place. */
export function takeSentence(column: HTMLElement | null, text: string): TakenSentence | null {
  const words = [
    ...(column?.querySelectorAll<HTMLElement>("[data-word],[data-dictation-word]") ?? []),
  ];
  const texts = text.trim().split(/\s+/);
  if (words.length === 0 || words.length !== texts.length) return null;
  const style = getComputedStyle(words[0]!);
  return {
    words: words.map((word, index) => {
      const box = word.getBoundingClientRect();
      return { text: texts[index]!, left: box.left, top: box.top, height: box.height };
    }),
    font: {
      family: style.fontFamily,
      size: parseFloat(style.fontSize),
      weight: style.fontWeight,
      color: getComputedStyle(column!).color,
    },
  };
}

/** Each word's place in the list's own line of text. */
function placesIn(node: Text, count: number): DOMRect[] | null {
  const places: DOMRect[] = [];
  const range = document.createRange();
  for (const match of node.data.matchAll(/\S+/g)) {
    range.setStart(node, match.index);
    range.setEnd(node, match.index + match[0].length);
    places.push(range.getBoundingClientRect());
  }
  return places.length === count ? places : null;
}

export function flySentence(taken: TakenSentence, item: HTMLElement | null) {
  landed?.();
  const line = item?.querySelector("button > span");
  const node = line?.firstChild;
  if (!item || !line || !(node instanceof Text) || typeof item.animate !== "function") return;
  const places = placesIn(node, taken.words.length);
  if (!places) return;
  const list = item.parentElement;
  // The list scrolls down to its newest line meanwhile.
  const scroll = list ? list.scrollHeight - list.clientHeight - list.scrollTop : 0;
  const scale = parseFloat(getComputedStyle(line).fontSize) / taken.font.size;
  const layer = document.createElement("div");
  layer.setAttribute("aria-hidden", "true");
  layer.dir = "ltr";
  layer.style.cssText = "position:fixed;inset:0;z-index:20;pointer-events:none;overflow:hidden";
  const flights = taken.words.map((word, index) => {
    const place = places[index]!;
    const copy = document.createElement("span");
    copy.textContent = word.text;
    Object.assign(copy.style, {
      position: "absolute",
      left: `${word.left}px`,
      top: `${word.top}px`,
      color: taken.font.color,
      fontFamily: taken.font.family,
      fontSize: `${taken.font.size}px`,
      fontWeight: taken.font.weight,
      lineHeight: `${word.height}px`,
      transformOrigin: "0 50%",
      whiteSpace: "nowrap",
    });
    layer.append(copy);
    const x = place.left - word.left;
    const y = place.top - scroll + place.height / 2 - (word.top + word.height / 2);
    return copy.animate(
      [
        { transform: "none", opacity: 1 },
        { transform: `translate(${x}px, ${y}px) scale(${scale})`, opacity: 0.85 },
      ],
      { duration: FLIGHT_MS, easing: "cubic-bezier(.22,1,.36,1)", fill: "forwards" },
    );
  });
  document.body.append(layer);
  item.style.opacity = "0";
  let over = false;
  function land() {
    if (over) return;
    over = true;
    landed = null;
    layer.remove();
    item!.style.opacity = "";
    item!.animate([{ opacity: 0.4 }, { opacity: 1 }], LANDING_MS);
  }
  landed = land;
  flights.at(-1)?.finished.then(land, land);
}
