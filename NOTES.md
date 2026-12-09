# Notes de projet

Pour chaque section, note au fil de la semaine tes choix et tes difficultés : ce que tu as essayé, ce qui n’a pas marché, ce que tu as retenu. Quelques lignes suffisent, mais aucune section ne reste vide.

## La maquette

## Le HTML
## mercredi matin 
- Images : les 13 WebP étaient déjà exportés. J'ai corrigé les attributs height de 12 images pour qu'ils correspondent aux vraies dimensions (ex. fiche-1-galerie-2 en 640 × 960, mots-en-fuite en 640 × 640).
- Logo : medias/logo.svg activé dans l'en-tête des 8 pages (alt vide car le nom du site est dans le même lien).
- Vidéo : ajout de medias/soiree-jeux.mp4 (« Friends Playing Board Game », Pavel Danilyuk, Pexels, 1280 × 720) et de sous-titres français soiree-jeux.vtt.
- Écart avec CONTENU.md : la légende indiquait « 1 min 20 », le clip dure 13 s. J'ai mis « 13 s » pour rester exact.
- Mentions légales : hébergeur Netlify mis à jour (101 2nd Street, San Francisco, CA 94105), crédit vidéo, « Google Fonts », ligne « Site réalisé par » avec le groupe A2.
- Commentaire auteur ajouté en tête des 8 pages.
- Typographie : espaces fines insécables gardées avant « : ».
- Validation W3C : 8 pages sans erreur ni avertissement. Test en serveur local OK (liens, images, vidéo, sous-titres).
- Reste : pas de favicon (non demandé). CSS prévu l'après-midi.
- Outils : travail fait avec l'aide d'une IA, relu et validé par moi.
## Le CSS
## Mercredi après-midi
- Système : variables reprises de la collection Figma (couleurs par rôle, 6 tailles en rem, 7 espacements, rayons), polices Nunito / Nunito Sans via @import Google Fonts.
- En-tête : logo 24 px, bouton Menu remplacé par l'icône Lucide en mask CSS (le mot reste lu par les lecteurs d'écran).
- Menu : popover en panneau sombre sur mobile, croix et en-tête sombre via :has(:popover-open), sans JS ; page courante soulignée (pas seulement colorée). Menu en ligne dès 768 px.
- Pied de page : fond sombre, icônes courriel/téléphone en ::before, cibles ≥ 44 px.
- Écarts : étiquettes « Courriel / Téléphone » gardées (HTML inchangé), pas de lien Accueil dans le menu, séparateur ondulé prévu avec le défi.
- Test en serveur local OK (360 et 1280 px). Fait avec l'aide d'une IA, relu, validé et corrigé  par moi,
## Le défi de ma charte

## L’accessibilité

## Le poids des pages

## Le JavaScript

## L’IA
