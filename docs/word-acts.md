# Words that act (permissions `wordActs` and `sceneActs`)

The quiet stage («مسرح هادئ»): the word rises once from one thin line, in one piece, and never moves again; in
the words round a drawn picture of it builds itself beside it. Night colours in dark mode, the same arrangement
in cream in light mode. Used by the words round (`LadderRound`, permission `wordActs`, needs `wordLadder`) and by the series' «ختام
المشهد» (`SceneWordsCalm`, permission `sceneActs`, needs `sceneWordsCalm`; the words only, in the reading font).

- **Writing** (`stage-spelling.tsx`): the written word never leaves the screen. The slips are marked, stay long
  enough to be read, then the right letters take their place, and a line says what was wrong (`spelling.ts`).
- **The matching** (`stage-match.tsx`): every word stands on a line that is cut in its middle, the mixed meanings
  on the other halves. The right meaning crosses over, the line closes and the picture builds itself in the cut (a
  tick where the words have no pictures). The rules are `useMatchBoard`'s, the same as the ordinary matching.
- **Written once while it is shown** (`words-final/typed-copy.tsx`, permission `wordsTypedFirst`): in the final
  lesson (`wordsFinal`), after the matching, all the new words are typed over as in a story, one after the other.
  Then they disappear together (`WordsGo`) and the exam asks for them from memory. Nothing of it is recorded; the
  order is the one they were met in, so in a lesson of five at least two others are written between a word and its
  exam. «Repeat the exam» leaves it out.
- **The sentence** (`Sentence` in `stage.tsx`, permission `wordSentences`): said once by itself after the word
  where the word is met, and by a tap wherever it is shown whole; never before an answer. Its meaning in the
  learner's language stands under it. Recordings and meanings are filed by the sentence itself
  (`src/lib/word-sentences/model.ts`, `src/data/word-sentences`; upload: `scripts/insert-word-sentences.ts`), so a
  reworded sentence loses both until it is recorded again.
- **The page after a round** (`stage-finish.tsx`): the words on the staircase, the days in a row in the corner,
  and always a way on (`setAfter` in `src/lib/core-1000/next-set.ts`). No flame page and no pop-up over it.
- **The page after the free first station** (`src/components/core-1000/free-end.tsx`, permission `wordsFreeStart`):
  the station's words on a small staircase, then the next words of the stage act in turn with their meaning and only
  the first letter. It draws the whole screen itself, so the lesson hands over to it instead of framing it. Its one
  button opens the subscribe window; no pop-up opens over it by itself.
- **The subscribe page** (`stage-subscribe.tsx`): only after «أكمل», on the day's first round and when a topic was
  just finished (`wordsPageMayShow`); the figures and the way to pay are those of the subscribe pop-up.

A picture that stands still is set to the **end** of its movement (`Picture` in `stage.tsx`), because some are
drawn as the movement begins.

| What                                   | Where                                                     |
| -------------------------------------- | --------------------------------------------------------- |
| Screens and css                        | `src/components/word-acts/`                               |
| The word's entrance, texts, loading    | `src/lib/word-acts/`                                      |
| Drawing kit, things, one file per part | `src/data/word-acts/kit.ts`, `props.ts`, `parts/sSSpP.ts` |

What is asked, what comes back and what is recorded is unchanged: the stage only draws it. Every second
question of meaning asks with pictures instead, when four of the round's words have one. Each picture stands over
its meaning in the learner's language, because a still picture alone says only the simplest words («regard» needs
its whole scene); the English word is never written there.
A word that stands written in its own picture (a «stop» sign) is asked by its meaning alone.

## Two halves, two sessions

| Half  | Stages   | Its own files                                                     |
| ----- | -------- | ----------------------------------------------------------------- |
| First | 1 to 17  | `parts/s01..s17`, `index.ts`, `props.ts`, `kit.ts`, this document |
| Late  | 18 to 30 | `parts/s18..s30`, `index-late.ts`, `props-late.ts`                |

Each half writes only its own files, so the two never meet in a conflict. The late half may use everything in
`kit.ts` and `props.ts` but does not change them: a thing it is missing goes to `props-late.ts`.

## What a picture must be

1. It shows the word's **Arabic meaning** in the sense of its **sentence** on the road (`words.ts` prints
   both). A learner who sees only the picture should guess the word.
2. A thing: the thing. A verb: it happens (before, then after). A quality: two things compared, or cause and
   result. An idea or a link word: a known situation that behaves like it, near its sentence. Two everyday
   meanings: a picture that is true for both, or one each.
3. Every word its own picture. The four words offered together come from the same set of five, so within a set
   no two pictures may look alike.
4. A 400 x 400 box, standing on y = 372, about 30 to 370 wide. It fills the box well and nothing important is
   cut or covered. Words inside a picture are few, short, large and right; never the answer written out.
5. A cut-out of the thing only: no ground line, no circle, ellipse or dots behind or under it, no frame.
6. Semi-flat: one base colour and one darker side for the shade. Real proportions. People from `man`, heads
   from `face` or `bust`; no cartoon faces, nothing childish, no clip-art.
7. Colours from the kit only (`R B G W C M P S K TN SKIN HAIR`); no yellow or amber. Creams come from `C` and
   the accent is `TN`, because both change with the stage: check dark **and** light.
8. `play` moves it for about 2 seconds, tells the meaning (not decoration), starts within a tenth of a second
   and always ends on the finished drawing. It returns its length in ms.

## Drawing a stage

```
node node_modules/tsx/dist/cli.mjs scripts/word-acts/words.ts 18      the 100 words, sentences and meanings
node scripts/word-acts/things.mjs things [house,car]                  what props.ts and props-late.ts hold
node scripts/word-acts/tidy.mjs s18p1 s18p2                           writes the import lines
node scripts/word-acts/sheet.mjs a s18p1 dark                         the finished drawings
node scripts/word-acts/sheet.mjs b s18p1 light
node scripts/word-acts/sheet.mjs c s18p1 dark f merger,supplier       eight moments of each movement
node scripts/word-acts/add.mjs 18                                     puts the stage on the list
node node_modules/tsx/dist/cli.mjs --test src/data/word-acts/word-acts.test.ts
```

The pictures are saved outside the repository; each tool prints where. Open them and look at **every** drawing,
in dark and in light, and at the moments of every movement that is not a plain "comes in". Fix and look again.
A file starts with any `import { A } from "../kit";` line (`tidy` writes the real ones) and exports `PICS`,
its keys being the words exactly as the road writes them. Good examples: `s03p1.ts` to `s03p4.ts`.

## Traps

- `play` moves elements by class, and only a `g("cls", ...)` group. Never animate a group made by `at(...)`: its
  place is in its `transform`, which the movement replaces. Put it inside a `g`: `g("cr", at(200, 300, car()))`.
- What belongs to a thing (its text, its lines) goes inside that thing's group, or it stays behind when the
  thing moves or shows before it.
- `g(cls, html, [x, y])` sets the point it turns or grows from; without it that is the middle of its foot.
- Inside a mirrored `at` (negative width) left and right are swapped for movements as well.
- `at(x, y, html, s, sx)`: `s` is the height scale and `sx` the width scale.
- A front-facing `man`: negative arm angles open outwards. A side-facing one looks right, angles go forward.
- `phone()`, `clock()`, `face()`, `plate()`, `watch()` are drawn around their middle, most things on their foot:
  look at the sheet of `things.mjs`, where the line is y = 0.
- A second movement of the same part begins where the first one ended; give it a later delay.
- Capital text of size 50 is about 34 wide a letter: measure before it leaves its paper.
- `parts`, `props.ts` and `kit.ts` are not run through prettier.

A word with no picture yet is shown without one, so a stage can go live part by part.
