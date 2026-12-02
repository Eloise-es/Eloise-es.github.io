// Art page.
// 1. Filter: the buttons above the grid show only pieces with that tag (data-tags on each <li>).
// 2. Full-screen view: click a piece to open it. Arrow keys or the ← → buttons move between
//    the pieces currently shown; Esc or "Close" closes it.

const pieces = Array.from(document.querySelectorAll(".art-grid > li"));
const filter = document.querySelector(".filter");
const qty = document.querySelector(".qty");

function showCount() {
  const shown = pieces.filter((li) => !li.hidden).length;
  qty.textContent = `Qty: ${shown} ${shown === 1 ? "piece" : "pieces"}`;
}

if (filter && pieces.length) {
  filter.hidden = false;
  qty.hidden = false;
  showCount();

  filter.addEventListener("click", (event) => {
    const button = event.target.closest("[data-filter]");
    if (!button) return;
    const tag = button.dataset.filter;
    filter.querySelectorAll("[data-filter]").forEach((b) => {
      b.setAttribute("aria-pressed", String(b === button));
    });
    pieces.forEach((li) => {
      const tags = (li.dataset.tags || "").split(/\s+/);
      li.hidden = tag !== "all" && !tags.includes(tag);
    });
    showCount();
  });
}

const box = document.querySelector(".lightbox");

if (box && pieces.length) {
  const boxImg = box.querySelector(".lightbox-stage img");
  const boxTitle = box.querySelector(".lightbox-caption .piece-title");
  const boxMeta = box.querySelector(".lightbox-caption .piece-meta");
  let visible = [];
  let current = 0;
  let opener = null;

  function show(index) {
    current = (index + visible.length) % visible.length;
    const li = visible[current];
    const frame = li.querySelector(".piece-frame");
    boxImg.src = frame.dataset.full;
    boxImg.alt = frame.querySelector(".crop").alt;
    boxTitle.textContent = li.querySelector(".piece-title").textContent;
    boxMeta.textContent = li.querySelector(".piece-meta").textContent;
  }

  pieces.forEach((li) => {
    const frame = li.querySelector(".piece-frame");
    frame.addEventListener("click", () => {
      visible = pieces.filter((p) => !p.hidden);
      opener = frame;
      show(visible.indexOf(li));
      box.showModal();
    });
  });

  box.addEventListener("click", (event) => {
    const action = event.target.closest("[data-lb]")?.dataset.lb;
    if (action === "close") box.close();
    if (action === "prev") show(current - 1);
    if (action === "next") show(current + 1);
    // Clicking the empty space around the picture also closes it
    if (event.target.classList.contains("lightbox-stage")) box.close();
  });

  box.addEventListener("keydown", (event) => {
    if (event.key === "ArrowLeft") show(current - 1);
    if (event.key === "ArrowRight") show(current + 1);
  });

  // Simple swipe on phones
  let touchX = null;
  box.addEventListener("touchstart", (e) => { touchX = e.touches[0].clientX; }, { passive: true });
  box.addEventListener("touchend", (e) => {
    if (touchX === null) return;
    const dx = e.changedTouches[0].clientX - touchX;
    if (Math.abs(dx) > 50) show(current + (dx < 0 ? 1 : -1));
    touchX = null;
  });

  box.addEventListener("close", () => opener?.focus());
}
