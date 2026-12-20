import assert from "node:assert/strict";
import { test } from "node:test";

import { decideWelcomeLook, welcomeLookFromSearch, welcomeShareFromConfig } from "./look";

test("welcomeLookFromSearch: only v2 and old count", () => {
  assert.equal(welcomeLookFromSearch("?welcome=v2"), "v2");
  assert.equal(welcomeLookFromSearch("?a=1&welcome=old"), "old");
  assert.equal(welcomeLookFromSearch("?welcome=yes"), null);
  assert.equal(welcomeLookFromSearch(""), null);
});

test("welcomeShareFromConfig: clamps and defaults to 0", () => {
  assert.equal(welcomeShareFromConfig({ welcomeV2: { share: 30 } }), 30);
  assert.equal(welcomeShareFromConfig({ welcomeV2: { share: 300 } }), 100);
  assert.equal(welcomeShareFromConfig({ shortFirstRun: { share: 50 } }), 0);
  assert.equal(welcomeShareFromConfig(null), 0);
});

test("decideWelcomeLook: address, then stored, then share", () => {
  assert.deepEqual(
    decideWelcomeLook({ forced: "v2", stored: "old", sharePercent: 0, random: 0.9 }),
    { look: "v2", remember: true },
  );
  assert.deepEqual(
    decideWelcomeLook({ forced: null, stored: "v2", sharePercent: 0, random: 0.9 }),
    { look: "v2", remember: true },
  );
  assert.deepEqual(decideWelcomeLook({ forced: null, stored: null, sharePercent: 0, random: 0 }), {
    look: "old",
    remember: false,
  });
  assert.deepEqual(
    decideWelcomeLook({ forced: null, stored: null, sharePercent: 40, random: 0.39 }),
    { look: "v2", remember: true },
  );
  assert.deepEqual(
    decideWelcomeLook({ forced: null, stored: null, sharePercent: 40, random: 0.4 }),
    { look: "old", remember: true },
  );
});
