import { add, remove, toggle } from "../domain/groceries.mjs";
export function shopping(store) {
  let items = store.load();
  let saved = true;
  function apply(change) {
    items = change(items);
    saved = store.save(items) !== false;
  }
  return {
    get saved() {
      return saved;
    },
    get items() {
      return items;
    },
    add: (name) => apply((list) => add(list, name)),
    remove: (i) => apply((list) => remove(list, i)),
    toggle: (i) => apply((list) => toggle(list, i)),
  };
}
