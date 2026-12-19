import { shopping } from "./src/application/shopping.mjs";
import { browserStore } from "./src/infrastructure/storage.mjs";
import { purchased } from "./src/domain/groceries.mjs";
const form = document.querySelector("form"),
  list = document.querySelector("section");
const cart = shopping(
  browserStore({
    getItem: (key) => window.localStorage.getItem(key),
    setItem: (key, value) => window.localStorage.setItem(key, value),
  }),
);
function draw() {
  const items = cart.items;
  document.querySelector("output").textContent =
    purchased(items) +
    " de " +
    items.length +
    " comprados" +
    (cart.saved ? "" : " • Alterações salvas apenas nesta aba");
  list.replaceChildren(
    ...items.map((item, i) => {
      const row = document.createElement("article");
      row.className = "row";
      row.innerHTML =
        '<label><input type="checkbox"></label><button>Remover</button>';
      const check = row.querySelector("input");
      check.checked = item.done;
      check.onchange = () => {
        cart.toggle(i);
        draw();
      };
      row.querySelector("label").append(item.name);
      row.querySelector("button").onclick = () => {
        cart.remove(i);
        draw();
      };
      return row;
    }),
  );
}
form.onsubmit = (e) => {
  e.preventDefault();
  const name = form.elements.namedItem("item").value.trim();
  if (name) {
    cart.add(name);
    form.reset();
    draw();
  }
};
draw();
