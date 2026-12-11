// Recherche et filtres des jeux : lit ?q=, ?type= et ?joueurs= dans l'adresse (formulaire de la page 404 et filtres de /jeux.html).
// Page : /jeux.html

const cartes = document.querySelectorAll(".cartes__item");
const compteur = document.querySelector(".catalogue__compteur");

if (cartes.length > 0 && compteur) {
  const parametres = new URLSearchParams(window.location.search);
  const simplifier = (texte) => texte.normalize("NFD").replace(/[\u0300-\u036f]/g, "").toLowerCase().trim();

  const recherche = simplifier(parametres.get("q") || "");
  const type = parametres.get("type") || "tous";
  const joueurs = parametres.get("joueurs") || "tous";

  const listeType = document.querySelector("#type");
  const listeJoueurs = document.querySelector("#joueurs");
  if (listeType && listeType.querySelector(`option[value="${CSS.escape(type)}"]`)) {
    listeType.value = type;
  }
  if (listeJoueurs && listeJoueurs.querySelector(`option[value="${CSS.escape(joueurs)}"]`)) {
    listeJoueurs.value = joueurs;
  }

  const convientAuxJoueurs = (plage) => {
    const [min, max = min] = plage.split("-").map(Number);
    if (joueurs === "2") return min <= 2 && max >= 2;
    if (joueurs === "3-5") return min <= 5 && max >= 3;
    if (joueurs === "6-plus") return max >= 6;
    return true;
  };

  let visibles = 0;
  cartes.forEach((carte) => {
    const texte = simplifier(carte.textContent);
    const ok =
      (recherche === "" || texte.includes(recherche)) &&
      (type === "tous" || carte.dataset.type === type) &&
      convientAuxJoueurs(carte.dataset.joueurs || "");
    carte.hidden = !ok;
    if (ok) visibles += 1;
  });

  const nombre = visibles === 0 ? "Aucun jeu ne correspond" : visibles === 1 ? "1 jeu sélectionné" : `${visibles} jeux sélectionnés`;
  const pourRecherche = recherche === "" ? "" : ` pour « ${parametres.get("q").trim()} »`;
  compteur.textContent = nombre + pourRecherche + (visibles === 0 ? ". Le catalogue complet se consulte sur place." : "");
}
