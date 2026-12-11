# Notes de projet

Pour chaque section, note au fil de la semaine tes choix et tes difficultés : ce que tu as essayé, ce qui n’a pas marché, ce que tu as retenu. Quelques lignes suffisent, mais aucune section ne reste vide.

## La maquette
- Jeudi : demande du client (ticket #2) reportée dans la maquette avant le site : horaires modifiés dans le composant Pied de page (donc sur les 8 pages) et sur Contact, soirée « 19 h à 23 h », bandeau « Nouveau » ajouté en haut de l'accueil. La maquette reste à jour jusqu'au rendu.
- Difficulté : le plus long a été de créer toutes les variables et d'adapter la charte sur la première page. Ensuite, c'était plus facile. Une fois que j'avais bien avancé et compris la méthode, j'ai demandé à l'IA de finir les autres pages.
- Retour sur la maquette : photos manquantes placées, séparateur ondulé passé en composant (12 instances), style de texte appliqué au bandeau.
## mercredi matin 
- Écart avec CONTENU.md : la légende indiquait « 1 min 20 », le clip dure 13 s. J'ai mis « 13 s » pour rester exact.
- Mentions légales : hébergeur Netlify mis à jour (101 2nd Street, San Francisco, CA 94105), crédit vidéo, « Google Fonts », ligne « Site réalisé par » avec le groupe A2. -> prposé par l'ia, validé par moi.
- Commentaire auteur ajouté en tête des 8 pages.
- Validation W3C : 8 pages sans erreur ni avertissement. Test en serveur local OK (liens, images, vidéo, sous-titres).
- Outils : travail fait avec l'aide d'une IA, relu et validé par moi.
## Le CSS
## Mercredi après-midi
- Écarts : étiquettes « Courriel / Téléphone » gardées (HTML inchangé), pas de lien Accueil dans le menu, séparateur ondulé prévu avec le défi.
- Test en serveur local OK (360 et 1280 px). Fait avec l'aide d'une IA, relu, validé et corrigé  par moi
- Bloc visionneuse__… ajouté à la fin de styles.css, sans media query. Aucune classe existante modifiée. Contour de focus en arche comme les photos.
- Maquette : composant « État — visionneuse ouverte » dans Figma (page Composants + instance sur la page Maquette).
- Validation W3C : HTML sans erreur, CSS valide. Fait avec l'aide d'une IA, relu et validé par moi.
## Jeudi matin
- Contact : plan d'accès exporté depuis OpenStreetMap (640 × 360, WebP) avec le crédit « © les contributeurs d'OpenStreetMap », repris aussi dans les mentions légales. L'adresse est fictive : le plan est centré sur le centre d'Audincourt.
- Erreur de ma part : mercredi, j'avais mis une media query pour afficher le menu en ligne sur grand écran, alors que la consigne n'en voulait pas. Corrigé jeudi : plus aucune media query, le site suit la version mobile de Figma en restant fluide (grilles en repeat(auto-fill, minmax()), menu en hamburger à toutes les largeurs).
- Demande client (ticket #2) : horaires mis à jour partout, soirée jusqu'à 23 h, bandeau « Nouveau » en haut de l'accueil. À retirer début mars.
- Écarts : CONTENU.md garde les anciens horaires (fichier du kit) ; le bloc vidéo n'a pas l'habillage du Figma (lecteur natif gardé).
- Validation W3C : 8 pages sans erreur ni avertissement, CSS valide (j'ai aussi corrigé un raccourci mask du pied de page refusé par le validateur). Fait avec l'aide d'une IA, relu et validé par moi.
## Le défi de ma charte
- Images en arche : border-radius elliptique (50 % / 75 % avec aspect-ratio 3/2) pour l'accroche et la photo des fiches, arches carrées pour la galerie.
- Coins asymétriques : variables --rayon-carte (32/4/32/4) et --rayon-encart (4/4/32/4) pour les cartes, encarts, citation, vidéo, plan et partenaires.
- Séparateurs ondulés : un SVG en ligne dans une variable --vague, appliqué en mask sur un ::before posé au-dessus de chaque section de couleur et du pied de page (couleur héritée de la section, aucun élément HTML ajouté).
## L’accessibilité
- Toutes les photos ont un alt qui les décrit. Le logo a un alt vide, car le nom est écrit à côté.
- Un seul h1 par page, des sections avec leur titre, aria-current sur la page en cours.
- Contrastes vérifiés : tous au-dessus de 4,5:1 (13,2:1 pour le texte principal).
- Focus bien visible au clavier, boutons de 48 px minimum pour le tactile.
- Formulaire : un label par champ. Vidéo : sous-titres en français.
- Le carrousel ne s’anime pas si l’utilisateur a réduit les animations, et la visionneuse se ferme avec Échap.
- Ce qui manque : un lien « Aller au contenu ».

## Le poids des pages
- Mesuré dans Chrome, cache désactivé : entre 111 ko (404) et 327 ko (Lanterne) par page, polices comprises.
- Ce qui pèse le plus, ce sont les photos, alors je les ai passées en WebP : 12 à 65 ko au lieu de 160 à 580 ko en JPEG.
- La vidéo fait 3,8 Mo, mais elle ne se charge que si on clique sur lecture (preload="metadata").
- Les icônes sont en SVG dans le CSS, donc aucune requête en plus.

## Le JavaScript
- Carrousel « Les coups de cœur » : défilement horizontal avec scroll-snap en CSS (marche au doigt sans JS) ; js/carrousel.js fait défiler d'une carte avec les boutons ‹ ›, sans animation si prefers-reduced-motion.
- Vendredi : carrousel corrigé. Depuis le retrait des media queries, les flèches restaient affichées sur grand écran sans rien faire défiler. Elles restent visibles, comme dans la maquette, mais sont grisées quand il n'y a rien à faire défiler, ainsi qu'au début et à la fin de la liste.
- Visionneuse photo (ticket #3) sur /lanterne.html et /archipel.html : js/visionneuse.js. Toucher la grande photo ou une photo de la galerie l'ouvre en grand par-dessus la page, sans recadrage. Boutons Précédente / Suivante (en boucle), Fermer, compteur « Photo 1 sur 3 », légende sous la photo quand elle en a une.
- Écart : le ticket demandait src/js/, mais le dépôt n'a pas de dossier src. Le script est dans js/ à côté de carrousel.js.

## L’IA

- Outil : Claude, avec accès à mon dossier et à Figma. Je donnais les consignes, l'IA modifiait, je relisais, testais et faisais les commits.
- Maquette : j'ai créé les variables et adapté la charte sur la première page, puis l'IA a fini les autres pages.
- HTML : les pages partagent la même structure de base (head, en-tête, menu, pied de page), seul le contenu change. J'ai commencé à la main pour prendre en main le projet et bien comprendre la structure, puis j'ai fait faire la suite par l'IA, ce qui était répétitif.
- CSS et JS : écrits par l'IA d'après mes consignes et la maquette.
- Ticket #2 : j'ai décidé de reporter la demande du client dans la maquette Figma, comme le demande la consigne, et j'ai fait faire la modification par l'IA.
- Erreurs commises par l'IA, que j'ai repérées et fait corriger : des commentaires dans le CSS alors que je n'en voulais pas, des écarts avec la maquette alors qu'elle disait que tout correspondait, une propriété CSS invalide détectée au W3C.
- Ce que j'en retiens : l'IA va vite mais peut se tromper avec assurance. Je vérifie tout dans le navigateur et au W3C avant chaque commit.