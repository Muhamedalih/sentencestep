# Words that act (permission `wordActs`)

The quiet stage («مسرح هادئ»): the word is the picture. It stands big on one thin line, its letters move the
way its meaning does, and in the words round a drawn picture of it stands beside it. Night colours in dark
mode, the same arrangement in cream in light mode. Used by the words round (`LadderRound`, needs `wordLadder`)
and by the series' «ختام المشهد» (`SceneWordsCalm`, needs `sceneWordsCalm`; letters only, in the reading font).

| What                                   | Where                                                     |
| -------------------------------------- | --------------------------------------------------------- |
| Screens and css                        | `src/components/word-acts/`                               |
| Letter moves, texts, loading           | `src/lib/word-acts/`                                      |
| Which word makes which move            | `src/data/word-acts/word-moves.ts`                        |
| Drawing kit, things, one file per part | `src/data/word-acts/kit.ts`, `props.ts`, `parts/sSSpP.ts` |

What is asked, what comes back and what is recorded is unchanged: the stage only draws it. Every second
question of meaning asks with pictures instead, when four of the round's words have one.

## Two halves, two sessions

| Half  | Stages   | Its own files                                                                      |
| ----- | -------- | ---------------------------------------------------------------------------------- |
| First | 1 to 17  | `parts/s01..s17`, `index.ts`, `word-moves.ts`, `props.ts`, `kit.ts`, this document |
| Late  | 18 to 30 | `parts/s18..s30`, `index-late.ts`, `moves-late.ts`, `props-late.ts`                |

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
node scripts/word-acts/add.mjs 18 "rise: climb grow" "drop: fall"     puts the stage on the list, letters' moves
node node_modules/tsx/dist/cli.mjs --test src/data/word-acts/word-acts.test.ts
```

The pictures are saved outside the repository; each tool prints where. Open them and look at **every** drawing,
in dark and in light, and at the moments of every movement that is not a plain "comes in". Fix and look again.
A file starts with any `import { A } from "../kit";` line (`tidy` writes the real ones) and exports `PICS`,
its keys being the words exactly as the road writes them. Good examples: `s03p1.ts` to `s03p4.ts`.

`add.mjs` knows the movements in `src/lib/word-acts/moves.ts` and no others. The movement is chosen by meaning
too, and a set of five should not all move the same way.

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

A word with no picture yet is shown by its letters alone, so a stage can go live part by part.
