export function add(items, value) {
  const name = value.trim();
  return name ? [...items, { name, done: false }] : items;
}
export const toggle = (items, index) =>
  items.map((item, i) => (i === index ? { ...item, done: !item.done } : item));
export const remove = (items, index) => items.filter((_, i) => index !== i);
export const purchased = (items) => items.filter((item) => item.done).length;
