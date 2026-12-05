import { add, remove, toggle } from "../domain/groceries.mjs";
export function shopping(store) {
  let items = store.load();
  function apply(change) {
    items = change(items);
    store.save(items);
  }
  return {
    get items() {
      return items;
    },
    add: (name) => apply((list) => add(list, name)),
    remove: (i) => apply((list) => remove(list, i)),
    toggle: (i) => apply((list) => toggle(list, i)),
  };
}
