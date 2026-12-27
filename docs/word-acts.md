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

## Drawing a word

1. Look at the word's Arabic meaning and its sentence on the road; the picture shows **that** meaning.
2. A thing: the thing. A verb: it happens (before, then after). A quality: two things compared. An idea or a
   link word: a known situation that behaves like it, near its sentence. Two everyday meanings: a picture that
   is true for both, or one each.
3. SVG in a 400 x 400 box, standing on y = 372. Only the thing: no ground line, no circle or dots behind.
   Real proportions, no drawn faces, colours from the kit only (no yellow). Creams come from `C`, so they
   darken on the cream stage.
4. `play` moves it for about 2 seconds and always ends on the finished drawing.
5. Add the file to `index.ts` and its words to `word-moves.ts`. `npm run test:word-lists` checks both.

A word with no picture yet is shown by its letters alone, so a stage can be drawn part by part.
