import { shopping } from "../src/application/shopping.mjs";
import assert from "node:assert/strict";
import test from "node:test";
test("persist item state without a browser", () => {
  let rows = [];
  const store = { load: () => rows, save: (value) => (rows = value) };
  const cart = shopping(store);
  cart.add("  ");
  cart.add(" Tea ");
  cart.toggle(0);
  assert.deepEqual(shopping(store).items, [{ name: "Tea", done: true }]);
  cart.remove(0);
  assert.equal(rows.length, 0);
});
