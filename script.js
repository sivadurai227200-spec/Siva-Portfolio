const toggle = document.querySelector(".menu-toggle");
const nav = document.querySelector(".nav-links");
if (toggle && nav) {
  toggle.addEventListener("click", () => {
    const open = nav.classList.toggle("open");
    toggle.setAttribute("aria-expanded", String(open));
  });
  nav.querySelectorAll("a").forEach(link => link.addEventListener("click", () => {
    nav.classList.remove("open");
    toggle.setAttribute("aria-expanded", "false");
  }));
}


const marquee = document.querySelector(".identity-marquee");
const marqueeToggle = document.querySelector(".marquee-toggle");
if (marquee && marqueeToggle) {
  marqueeToggle.addEventListener("click", () => {
    const paused = marquee.classList.toggle("is-paused");
    marqueeToggle.setAttribute("aria-pressed", String(paused));
    marqueeToggle.setAttribute("aria-label", paused ? "Resume scrolling text" : "Pause scrolling text");
    marqueeToggle.textContent = paused ? "▶" : "Ⅱ";
  });
}
