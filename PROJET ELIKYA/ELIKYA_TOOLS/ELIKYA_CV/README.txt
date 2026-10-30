ELIKYA CV — Créateur de CV professionnel
ELIKYA — Solutions numériques. « La technologie au service de vos ambitions. »

CONTENU
  index.html   structure de l'application
  style.css    interface sombre ELIKYA + styles des 12 modèles de CV (fond blanc)
  app.js       toute la logique (formulaire, aperçu, sauvegarde, PDF, impression)
  assets/      logo.svg, icons/, templates/

LANCER AVEC VISUAL STUDIO CODE (Live Server)
  1. Ouvrez le dossier ELIKYA_CV dans VS Code (Fichier > Ouvrir un dossier).
  2. Installez l'extension « Live Server » (Ritwick Dey).
  3. Clic droit sur index.html > « Open with Live Server ».
  4. Le navigateur s'ouvre sur http://127.0.0.1:5500.
  (Double-cliquer sur index.html fonctionne aussi.)

UTILISATION
  - Créer un CV : remplissez les sections A à G ; l'aperçu A4 se met à jour en direct.
  - « Modèle et personnalisation » : modèle, couleur, police, taille, titres, disposition, photo, espacements, marges.
  - Aperçu : zoom +/−, Ajuster, navigation entre pages, « Aperçu seul » (sans outils, Échap pour quitter).
  - Télécharger PDF : fichier CV_Prenom_Nom.pdf. Imprimer : impression A4 directe.
  - Mes CV : ouvrir, renommer, dupliquer, supprimer. Sauvegarde automatique (localStorage).
  - Les champs vides n'apparaissent pas dans le CV. Rien n'est inventé par l'application.

EXPORT PDF
  La bibliothèque html2pdf.js (v0.10.1) est chargée à la demande depuis cdnjs, uniquement la bibliothèque :
  aucune donnée personnelle n'est envoyée. Pour un usage 100 % hors-ligne, téléchargez html2pdf.bundle.min.js
  et placez-le dans assets/ (il sera utilisé en priorité). Sans bibliothèque, un message clair s'affiche
  et vous pouvez utiliser « Imprimer » > « Enregistrer au format PDF ».

CONFIDENTIALITÉ
  Tout reste dans votre navigateur. Videz les données du navigateur seulement après avoir exporté vos CV.

TESTS À EFFECTUER (liste de contrôle)
  Saisie des infos, ajout/suppression d'expériences, formations, compétences, langues, changement de modèle,
  couleurs, import de photo (JPG/PNG/WebP, 3 Mo max), aperçu direct, sauvegarde et récupération après
  fermeture, PDF, impression, essai sur Android (Chrome) et PC.
