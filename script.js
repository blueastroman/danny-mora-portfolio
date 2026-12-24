const siteHeader = document.querySelector(".site-header");

const updateNavState = () => {
  siteHeader?.classList.toggle("solid", window.scrollY > 40);
};

updateNavState();
window.addEventListener("scroll", updateNavState, { passive: true });

if (document.querySelector("[data-cms]")) {
  fetch("content/homepage.json", { cache: "no-store" })
    .then((response) => {
      if (!response.ok) throw new Error("Homepage copy could not be loaded.");
      return response.json();
    })
    .then((copy) => {
      document.querySelectorAll("[data-cms]").forEach((element) => {
        const key = element.dataset.cms;
        if (typeof copy[key] === "string") element.textContent = copy[key];
      });
    })
    .catch((error) => console.warn(error.message));
}

const featured = document.querySelector("[data-feature-carousel]");
if (featured) {
  const track = featured.querySelector(".feature-slides");
  const slides = [...featured.querySelectorAll("[data-feature-slide]")];
  const controls = featured.querySelector(".feature-controls");
  const counter = featured.querySelector(".feature-counter");
  const announcement = featured.querySelector(".feature-announcement");
  let active = 0;
  let lastChange = -Infinity;

  const show = (index, direction = 1, announce = true) => {
    const now = performance.now();
    if (announce && now - lastChange < 220) return;
    if (announce) lastChange = now;
    active = (index + slides.length) % slides.length;
    track.style.setProperty("--feature-enter", direction < 0 ? "-10px" : "10px");
    slides.forEach((slide, i) => {
      const selected = i === active;
      slide.classList.toggle("is-active", selected);
      slide.inert = !selected;
      if (selected) slide.removeAttribute("aria-hidden");
      else slide.setAttribute("aria-hidden", "true");
    });
    counter.textContent = `${active + 1} / ${slides.length}`;
    if (announce) announcement.textContent = `${slides[active].getAttribute("aria-label")}, ${active + 1} of ${slides.length}`;
  };

  show(0, 1, false);
  track.classList.add("is-carousel");
  controls.hidden = false;
  featured.querySelector("[data-feature-prev]").addEventListener("click", () => show(active - 1, -1));
  featured.querySelector("[data-feature-next]").addEventListener("click", () => show(active + 1));
  controls.addEventListener("keydown", event => {
    if (event.key !== "ArrowLeft" && event.key !== "ArrowRight") return;
    if (event.repeat) return;
    event.preventDefault();
    const direction = event.key === "ArrowLeft" ? -1 : 1;
    show(active + direction, direction);
  });

  let start = null;
  track.addEventListener("touchstart", event => {
    start = event.touches.length === 1 ? { x: event.touches[0].clientX, y: event.touches[0].clientY } : null;
  }, { passive: true });
  track.addEventListener("touchcancel", () => { start = null; }, { passive: true });
  track.addEventListener("touchend", event => {
    if (!start) return;
    const touch = event.changedTouches[0];
    const dx = touch.clientX - start.x;
    const dy = touch.clientY - start.y;
    start = null;
    if (Math.abs(dx) < 50 || Math.abs(dx) < Math.abs(dy) * 1.5) return;
    const direction = dx < 0 ? 1 : -1;
    show(active + direction, direction);
  }, { passive: true });
}
