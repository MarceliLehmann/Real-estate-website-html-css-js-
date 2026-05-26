const toggle = document.querySelector('.nav-toggle');
const nav = document.querySelector('.site-nav');

if (toggle && nav) {
  toggle.addEventListener('click', () => {
    nav.classList.toggle('open');
  });
}

const techToggle = document.querySelector(".tech-toggle");
const techSpecs = document.querySelector("#tech-specs");

if (techToggle && techSpecs) {
  techToggle.addEventListener("click", () => {
    const isHidden = techSpecs.hasAttribute("hidden");

    if (isHidden) {
      techSpecs.removeAttribute("hidden");
      techToggle.setAttribute("aria-expanded", "true");
      techToggle.textContent = "Ukryj szczegóły techniczne";
    } else {
      techSpecs.setAttribute("hidden", "");
      techToggle.setAttribute("aria-expanded", "false");
      techToggle.textContent = "Pokaż szczegóły techniczne";
    }
  });
}

document.addEventListener("DOMContentLoaded", () => {
  const galleries = document.querySelectorAll(".parter-gallery");

  galleries.forEach((gallery) => {
    const images = gallery.querySelectorAll("img");
    if (!images.length) return;

    const isDesktop = () => window.innerWidth > 768;

    const wrapper = gallery.parentElement;

    let controls = wrapper.querySelector(".slider-controls");
    if (!controls) {
      controls = document.createElement("div");
      controls.className = "slider-controls desktop-only";

      const prevBtn = document.createElement("button");
      prevBtn.className = "slider-btn prev";
      prevBtn.setAttribute("type", "button");
      prevBtn.setAttribute("aria-label", "Poprzednie zdjęcie");
      prevBtn.innerHTML = "‹";

      const nextBtn = document.createElement("button");
      nextBtn.className = "slider-btn next";
      nextBtn.setAttribute("type", "button");
      nextBtn.setAttribute("aria-label", "Następne zdjęcie");
      nextBtn.innerHTML = "›";

      controls.appendChild(prevBtn);
      controls.appendChild(nextBtn);
      wrapper.appendChild(controls);

      prevBtn.addEventListener("click", () => {
        if (!isDesktop()) return;
        const slideWidth = gallery.clientWidth;
        gallery.scrollBy({
          left: -slideWidth,
          behavior: "smooth"
        });
      });

      nextBtn.addEventListener("click", () => {
        if (!isDesktop()) return;
        const slideWidth = gallery.clientWidth;
        gallery.scrollBy({
          left: slideWidth,
          behavior: "smooth"
        });
      });
    }

    const updateButtons = () => {
      if (!isDesktop()) return;

      const prevBtn = controls.querySelector(".prev");
      const nextBtn = controls.querySelector(".next");

      const maxScrollLeft = gallery.scrollWidth - gallery.clientWidth;

      if (gallery.scrollLeft <= 5) {
        prevBtn.classList.add("is-disabled");
      } else {
        prevBtn.classList.remove("is-disabled");
      }

      if (gallery.scrollLeft >= maxScrollLeft - 5) {
        nextBtn.classList.add("is-disabled");
      } else {
        nextBtn.classList.remove("is-disabled");
      }
    };

    gallery.addEventListener("scroll", updateButtons);
    window.addEventListener("resize", updateButtons);

    updateButtons();
  });
});