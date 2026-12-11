# Portfolio — SAÉ 105 « Produire un site web »

Emmanuel MWANDA BINDA, BUT MMI, groupe A2. Compétence « Développer », niveau 1.

## Apprentissages critiques

| AC | Intitulé | Niveau | Preuve |
|---|---|---|---|
| AC14.01 | Exploiter de manière autonome un environnement de développement efficace et productif | fait seul | Dépôt Git avec commits réguliers, dont `d3da845` « Demande client : nouveaux horaires et bandeau dimanche (closes #2) » et `5c91d3e` « Ajoute la visionneuse photo sur les fiches Lanterne et Archipel ». Test en serveur local et validation W3C notés dans `NOTES.md` (sections « mercredi matin » et « Jeudi matin »). |
| AC14.02 | Produire des pages Web statiques et fluides utilisant un balisage sémantique efficace | je sais l’expliquer | `index.html` l. 30-108 : `main`, `section` reliées à leur titre par `aria-labelledby`, `article` pour les cartes, `figure` pour la citation. `css/styles.css` l. 755 : grille fluide `repeat(auto-fill, minmax(min(100%, 18rem), 1fr))`, sans media query. 8 pages validées au W3C. |
| AC14.03 | Générer des pages Web ou vues à partir de données structurées incluant des interactions simples | fait avec aide | `jeux.html` l. 67 et suivantes : chaque carte porte ses données (`data-type`, `data-joueurs`) ; `js/recherche.js` l. 33-41 les lit pour filtrer la liste selon la recherche de la page 404 ou les filtres. `js/visionneuse.js` l. 7 et 47-58 : la visionneuse est créée en JS à partir des photos de la page. Limite : les pages ne sont pas générées depuis un fichier de données (JSON). |
| AC14.04 | Mettre en ligne une application Web en utilisant une solution d’hébergement standard | à compléter après la mise en ligne | À compléter : URL Netlify (aussi dans `README.md`), hébergeur déclaré dans `mentions-legales.html` l. 46, formulaire de contact prêt pour Netlify (`contact.html` l. 43, `data-netlify="true"`), commit ou tag de rendu. |

## Trace

**Situer le moment**
Mercredi 9 décembre après-midi, j’ai ajouté une media query pour le menu de l’en-tête (présent sur les 8 pages). Jeudi 10 décembre matin, je l’ai retirée et j’ai mis en page l’accueil, la page Les jeux et les fiches Lanterne et Archipel avec des grilles fluides, à partir de la version mobile de la maquette Figma.

**Argumentation**
Mercredi, j’avais mis une media query pour afficher le menu en ligne sur grand écran, ce que la consigne interdisait. Jeudi, je l’ai retirée et j’ai remplacé les colonnes fixes par des grilles `repeat(auto-fill, minmax())` (`css/styles.css` l. 755) : le nombre de cartes par ligne s’adapte seul à la largeur. J’ai gardé un HTML sémantique (`section`, `article`, `nav` avec `aria-label`) et vérifié chaque page au validateur du W3C avant de commiter. J’ai écrit le code avec l’aide d’une IA, mais j’ai repéré moi-même ses erreurs (commentaires non voulus, écarts avec la maquette, propriété CSS refusée par le W3C) et je les ai fait corriger.

**Ce que je ferais autrement**
Je ferai plus attention à mon utilisation de l’IA dès le début, pour ne pas reproduire l’erreur de la media query que j’ai faite mercredi.

**Composante essentielle illustrée**
« En se conformant aux standards du Web et aux normes d’accessibilité. »

