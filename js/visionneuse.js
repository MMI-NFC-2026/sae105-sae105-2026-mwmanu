// Visionneuse des photos (ticket #3) : la grande photo et la galerie s'ouvrent en grand.
// Pages : /lanterne.html et /archipel.html

const photos = document.querySelectorAll(".fiche__photo img, .galerie__image");

if (photos.length > 0) {
  const visionneuse = document.createElement("dialog");
  visionneuse.className = "visionneuse";
  visionneuse.setAttribute("aria-label", "Photos en grand");
  visionneuse.innerHTML = `
    <div class="visionneuse__barre">
      <p class="visionneuse__compteur" aria-live="polite"></p>
      <button class="visionneuse__bouton visionneuse__bouton--fermer" type="button">Fermer</button>
    </div>
    <figure class="visionneuse__figure">
      <img class="visionneuse__image" src="${photos[0].src}" alt="">
      <figcaption class="visionneuse__legende"></figcaption>
    </figure>
    <div class="visionneuse__controles">
      <button class="visionneuse__bouton visionneuse__bouton--precedent" type="button">Précédente</button>
      <button class="visionneuse__bouton visionneuse__bouton--suivant" type="button">Suivante</button>
    </div>`;
  document.body.append(visionneuse);

  const compteur = visionneuse.querySelector(".visionneuse__compteur");
  const image = visionneuse.querySelector(".visionneuse__image");
  const legende = visionneuse.querySelector(".visionneuse__legende");
  const boutonFermer = visionneuse.querySelector(".visionneuse__bouton--fermer");
  const declencheurs = [];
  let actuelle = 0;
  let ouverture = 0;

  const afficher = (numero) => {
    actuelle = (numero + photos.length) % photos.length;
    const photo = photos[actuelle];
    const figcaption = photo.closest("figure")?.querySelector("figcaption");
    image.src = photo.currentSrc || photo.src;
    image.alt = photo.alt;
    image.width = photo.width;
    image.height = photo.height;
    legende.textContent = figcaption ? figcaption.textContent : "";
    legende.hidden = !figcaption;
    compteur.textContent = `Photo ${actuelle + 1} sur ${photos.length}`;
  };

  photos.forEach((photo, numero) => {
    const declencheur = document.createElement("button");
    declencheur.className = "visionneuse__declencheur";
    declencheur.type = "button";
    declencheur.setAttribute("aria-label", `Agrandir la photo : ${photo.alt}`);
    photo.before(declencheur);
    declencheur.append(photo);
    declencheurs.push(declencheur);

    declencheur.addEventListener("click", () => {
      ouverture = numero;
      afficher(numero);
      visionneuse.showModal();
      boutonFermer.focus();
    });
  });

  visionneuse.querySelector(".visionneuse__bouton--precedent").addEventListener("click", () => afficher(actuelle - 1));
  visionneuse.querySelector(".visionneuse__bouton--suivant").addEventListener("click", () => afficher(actuelle + 1));
  boutonFermer.addEventListener("click", () => visionneuse.close());

  visionneuse.addEventListener("click", (evenement) => {
    if (evenement.target === visionneuse) {
      visionneuse.close();
    }
  });

  visionneuse.addEventListener("keydown", (evenement) => {
    if (evenement.key === "ArrowLeft") {
      afficher(actuelle - 1);
    } else if (evenement.key === "ArrowRight") {
      afficher(actuelle + 1);
    }
  });

  visionneuse.addEventListener("close", () => {
    declencheurs[ouverture].focus({ preventScroll: true });
  });
}
