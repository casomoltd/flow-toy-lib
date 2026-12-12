import assert from "node:assert/strict";
import { test } from "node:test";

import { greeting } from "../dist/index.js";

test("greets by name", () => {
  assert.equal(greeting("app"), "Hello, app, from the toy library.");
});
