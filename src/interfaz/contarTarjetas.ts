import type { Column } from "../dominio/tipos";

const columns = document.querySelectorAll("section");

for (const column of columns) {
  const title = column.querySelector("h2");
  if (title !== null) {
    const cards = column.querySelectorAll("li");
    const summary: Column = { name: title.textContent, cards: [] };

    console.log(summary.name);
    console.log(cards.length);
  }
}

console.log(columns.length);
