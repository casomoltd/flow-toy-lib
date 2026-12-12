import assert from "node:assert/strict";
import { test } from "node:test";

import { farewell, greeting } from "../dist/index.js";

test("greets by name", () => {
  assert.equal(greeting("app"), "Hello, app, from the toy library.");
});

test("says goodbye by name", () => {
  assert.equal(farewell("app"), "Goodbye, app, from the toy library.");
});
