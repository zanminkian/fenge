// @ts-check
import assert from "node:assert/strict";
import { createRequire } from "node:module";
import { test } from "node:test";

const require = createRequire(import.meta.url);

test("node-and-web enables both ambient type packages", () => {
  const preset = require("fenge/tsconfig/node-and-web");
  assert.deepEqual(require(preset.extends).compilerOptions.types, [
    "node",
    "web",
  ]);
});
