"use strict";
document.documentElement.classList.add("js");

const search = document.querySelector("#search");
if (search) {
  const cards = [...document.querySelectorAll(".card")];
  const filters = [...document.querySelectorAll("[data-filter]")];
  let category = "all";
  const update = () => {
    const words = search.value.trim().toLowerCase().split(/\s+/).filter(Boolean);
    let count = 0;
    for (const card of cards) {
      const matches = (category === "all" || card.dataset.category === category) &&
        words.every(word => card.dataset.search.toLowerCase().includes(word));
      card.hidden = !matches;
      if (matches) count++;
    }
    document.querySelector("#result-count").textContent = `${count} of ${cards.length} reactions`;
    document.querySelector("#no-results").hidden = count !== 0;
  };
  search.addEventListener("input", update);
  for (const button of filters) {
    button.addEventListener("click", () => {
      category = button.dataset.filter;
      filters.forEach(item => item.setAttribute("aria-pressed", String(item === button)));
      update();
    });
  }
  document.querySelector("#discovery").hidden = false;
  update();
}

const escapeHTML = value => value.replace(/[&<>"']/g, c => ({
  "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;"
})[c]);
const escapeMarkdown = value => value.replace(/[\\`*_[\]<>]/g, "\\$&");
let statusTimer;
document.addEventListener("click", async event => {
  const button = event.target.closest("[data-copy]");
  if (!button) return;
  const { image, page, title } = button.closest("[data-image]").dataset;
  let text = button.dataset.copy === "page" ? page : image;
  if (button.dataset.copy === "markdown") text = `![${escapeMarkdown(title)}](${image})`;
  if (button.dataset.copy === "html") text = `<img src="${escapeHTML(image)}" alt="${escapeHTML(title)}">`;
  try {
    if (!navigator.clipboard?.writeText) throw new Error("Clipboard unavailable");
    await navigator.clipboard.writeText(text);
    const status = document.querySelector("#copy-status");
    status.textContent = "Copied to clipboard";
    clearTimeout(statusTimer);
    statusTimer = setTimeout(() => { status.textContent = ""; }, 2600);
  } catch {
    const dialog = document.querySelector("#copy-fallback");
    const field = document.querySelector("#copy-text");
    field.value = text;
    dialog.showModal();
    field.focus();
    field.select();
  }
});
