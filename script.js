const header = document.querySelector(".site-header");
const cursorLight = document.querySelector(".cursor-light");
const revealItems = document.querySelectorAll("[data-reveal], .reveal-line");
const parallaxItems = document.querySelectorAll("[data-parallax]");
const magneticItems = document.querySelectorAll(".magnetic");
const canHover = window.matchMedia("(hover: hover) and (pointer: fine)").matches;

document.body.classList.add("is-loading");

const hideLoader = () => {
  document.body.classList.remove("is-loading");
  document.body.classList.add("is-loaded");
};

window.addEventListener("load", () => {
  window.setTimeout(hideLoader, 450);
});

window.setTimeout(hideLoader, 2600);

const revealObserver = new IntersectionObserver(
  (entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        entry.target.classList.add("is-visible");
        revealObserver.unobserve(entry.target);
      }
    });
  },
  { threshold: 0.18, rootMargin: "0px 0px -8% 0px" }
);

revealItems.forEach((item, index) => {
  item.style.transitionDelay = `${Math.min(index * 45, 360)}ms`;
  revealObserver.observe(item);
});

const updateHeader = () => {
  header.classList.toggle("scrolled", window.scrollY > 30);
};

const updateParallax = () => {
  if (window.innerWidth < 700) {
    parallaxItems.forEach((item) => item.style.setProperty("--parallax-y", "0px"));
    return;
  }

  const viewport = window.innerHeight;

  parallaxItems.forEach((item) => {
    const speed = Number(item.dataset.parallax || 0);
    const rect = item.getBoundingClientRect();
    const progress = (rect.top + rect.height / 2 - viewport / 2) / viewport;
    item.style.setProperty("--parallax-y", `${progress * speed * -120}px`);
  });
};

let ticking = false;

const onScroll = () => {
  if (ticking) return;
  window.requestAnimationFrame(() => {
    updateHeader();
    updateParallax();
    ticking = false;
  });
  ticking = true;
};

window.addEventListener("scroll", onScroll, { passive: true });
window.addEventListener("resize", updateParallax);
updateHeader();
updateParallax();

if (canHover) {
  window.addEventListener("pointermove", (event) => {
    cursorLight.style.setProperty("--x", `${event.clientX}px`);
    cursorLight.style.setProperty("--y", `${event.clientY}px`);
  });
}

if (canHover) {
  magneticItems.forEach((item) => {
    item.addEventListener("pointermove", (event) => {
      const rect = item.getBoundingClientRect();
      const x = event.clientX - rect.left - rect.width / 2;
      const y = event.clientY - rect.top - rect.height / 2;
      item.style.transform = `translate3d(${x * 0.08}px, ${y * 0.16}px, 0)`;
    });

    item.addEventListener("pointerleave", () => {
      item.style.transform = "translate3d(0, 0, 0)";
    });
  });
}
