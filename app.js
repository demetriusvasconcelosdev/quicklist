const form = document.querySelector("form"),
  list = document.querySelector("section");
const items = JSON.parse(localStorage.quicklist || "[]");
function draw() {
  localStorage.quicklist = JSON.stringify(items);
  document.querySelector("output").textContent =
    items.filter((i) => i.done).length + " de " + items.length + " comprados";
  list.replaceChildren(
    ...items.map((item, i) => {
      const row = document.createElement("article");
      row.className = "row";
      row.innerHTML =
        '<label><input type="checkbox"></label><button>Remover</button>';
      const check = row.querySelector("input");
      check.checked = item.done;
      check.onchange = () => {
        item.done = check.checked;
        draw();
      };
      row.querySelector("label").append(item.name);
      row.querySelector("button").onclick = () => {
        items.splice(i, 1);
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
    items.push({ name, done: false });
    form.reset();
    draw();
  }
};
draw();
