// Art page: opens a piece full-screen when you click it.
// Arrow keys or the ← → buttons move between pieces; Esc or "Close" closes it.

const frames = Array.from(document.querySelectorAll(".piece-frame"));
const box = document.querySelector(".lightbox");

if (box && frames.length) {
  const boxImg = box.querySelector(".lightbox-stage img");
  const boxTitle = box.querySelector(".lightbox-caption .piece-title");
  const boxMeta = box.querySelector(".lightbox-caption .piece-meta");
  let current = 0;
  let opener = null;

  function show(index) {
    current = (index + frames.length) % frames.length;
    const frame = frames[current];
    const figure = frame.closest(".piece");
    boxImg.src = frame.dataset.full;
    boxImg.alt = frame.querySelector(".crop").alt;
    boxTitle.textContent = figure.querySelector(".piece-title").textContent;
    boxMeta.textContent = figure.querySelector(".piece-meta").textContent;
  }

  frames.forEach((frame, i) => {
    frame.addEventListener("click", () => {
      opener = frame;
      show(i);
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
