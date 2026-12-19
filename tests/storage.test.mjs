import test from "node:test";
import assert from "node:assert/strict";
import { browserStore } from "../src/infrastructure/storage.mjs";
import { shopping } from "../src/application/shopping.mjs";
test("discard malformed items and retain valid groceries", () => {
  const item = { name: "Rice", done: false };
  const store = browserStore({
    getItem: () => JSON.stringify([null, item, {}]),
  });
  assert.deepEqual(store.load(), [item]);
});
test("editing stays available when persistence is disabled", () => {
  const fail = () => {
    throw new Error("disabled");
  };
  const cart = shopping(browserStore({ getItem: fail, setItem: fail }));
  cart.add("Rice");
  assert.equal(cart.saved, false);
  assert.equal(cart.items.length, 1);
});
