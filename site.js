const menu = document.querySelector(".menu");
const navigation = document.querySelector("#nav");
function showMenu(open) {
  navigation.classList.toggle("open", open);
  menu.setAttribute("aria-expanded", String(open));
}
menu.addEventListener("click", () => showMenu(!navigation.classList.contains("open")));
document.addEventListener("click", (event) => {
  if (!menu.contains(event.target)) showMenu(false);
});
document.addEventListener("keydown", (event) => {
  if (event.key === "Escape" && navigation.classList.contains("open")) {
    showMenu(false);
    menu.focus();
  }
});

const filters = document.querySelector(".filters");
if (filters) {
  filters.hidden = false;
  filters.addEventListener("click", (event) => {
    const selected = event.target.closest("[data-filter]");
    if (!selected) return;
    const topic = selected.dataset.filter;
    for (const button of filters.querySelectorAll("button")) {
      button.setAttribute("aria-pressed", String(button === selected));
    }
    for (const paper of document.querySelectorAll("[data-topic]")) {
      paper.hidden = topic !== "0" && paper.dataset.topic !== topic;
    }
  });
}
function syncLanguageLink() {
  document.querySelector(".lang").hash = location.hash;
}
syncLanguageLink();
window.addEventListener("hashchange", syncLanguageLink);

// With JavaScript disabled the thumbnail links directly to the full image.
const preview = document.querySelector(".paper-dialog");
if (preview?.showModal) {
  for (const thumb of document.querySelectorAll(".preview")) {
    thumb.setAttribute("aria-haspopup", "dialog");
    thumb.addEventListener("click", (event) => {
      if (event.ctrlKey || event.metaKey || event.shiftKey || event.altKey) return;
      event.preventDefault();
      const paper = thumb.closest("article").querySelector(".paper");
      const image = preview.querySelector("img");
      image.alt = paper.querySelector("h3").textContent.trim();
      image.src = thumb.href;
      preview.querySelector("a").href = paper.href;
      preview.showModal();
    });
  }
  preview.addEventListener("click", (event) => {
    if (event.target === preview) preview.close();
  });
}
