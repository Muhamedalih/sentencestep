/**
 * Text and button colours that stay readable on a drawing's own background (the mock-up's rule): on a
 * light one the text is the same hue, very dark, and the button takes the text's colour; on a dark one the
 * text is near white and the button cream.
 */
export interface Tone {
  background: string;
  ink: string;
  button: string;
  buttonInk: string;
}

function hsl(hex: string): [number, number, number] {
  const [r, g, b] = [1, 3, 5].map((at) => parseInt(hex.slice(at, at + 2), 16) / 255) as [
    number,
    number,
    number,
  ];
  const max = Math.max(r, g, b);
  const min = Math.min(r, g, b);
  const light = (max + min) / 2;
  const range = max - min;
  let hue = 0;
  if (range > 0) {
    if (max === r) hue = ((g - b) / range) % 6;
    else if (max === g) hue = (b - r) / range + 2;
    else hue = (r - g) / range + 4;
  }
  return [(hue * 60 + 360) % 360, range > 0 ? range / (1 - Math.abs(2 * light - 1)) : 0, light];
}

export function toneOf(background: string): Tone {
  const [hue, saturation, light] = hsl(background);
  if (light > 0.5) {
    const ink = `hsl(${Math.round(hue)} ${Math.round(Math.min(48, saturation * 70 + 12))}% 17%)`;
    return { background, ink, button: ink, buttonInk: "#ffffff" };
  }
  return { background, ink: "#eef0fa", button: "#f3efe4", buttonInk: "#1b1a16" };
}
