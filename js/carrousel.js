const carrousel = document.querySelector(".carrousel");
const boutons = document.querySelectorAll(".carrousel__bouton");

if (carrousel && boutons.length === 2) {
  const reduireMouvement = window.matchMedia("(prefers-reduced-motion: reduce)");

  const defiler = (sens) => {
    const carte = carrousel.querySelector(".cartes__item");
    const ecart = parseFloat(getComputedStyle(carrousel).columnGap) || 0;
    const pas = carte.getBoundingClientRect().width + ecart;
    carrousel.scrollBy({
      left: sens * pas,
      behavior: reduireMouvement.matches ? "auto" : "smooth",
    });
  };

  const mettreAJour = () => {
    const maximum = carrousel.scrollWidth - carrousel.clientWidth;
    boutons[0].disabled = carrousel.scrollLeft <= 1;
    boutons[1].disabled = carrousel.scrollLeft >= maximum - 1;
  };

  boutons[0].addEventListener("click", () => defiler(-1));
  boutons[1].addEventListener("click", () => defiler(1));
  carrousel.addEventListener("scroll", mettreAJour, { passive: true });
  new ResizeObserver(mettreAJour).observe(carrousel);
  mettreAJour();
}
