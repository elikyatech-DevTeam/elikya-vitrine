ELIKYA QR — Générateur de QR codes
La technologie au service de vos ambitions.
=====================================================

PRÉSENTATION
Application web 100 % locale (HTML5, CSS3, JavaScript vanilla).
Aucun serveur, aucune base de données, aucun compte : ce que vous saisissez
ne quitte jamais votre navigateur.

DÉPENDANCE À INTERNET
Aucune. L'encodeur QR (norme ISO 18004) est intégré dans app.js, et la police
est celle de votre système. L'application fonctionne hors ligne.

STRUCTURE
ELIKYA_QR/
  index.html      Page principale
  style.css       Charte ELIKYA (thème sombre violet), responsive, impression
  app.js          Encodeur QR + interface + historique
  README.txt      Ce fichier
  assets/logo.svg Logo

LANCER AVEC VS CODE + LIVE SERVER
1. Installez Visual Studio Code : https://code.visualstudio.com
2. Dans VS Code, ouvrez l'extension « Extensions » (Ctrl+Maj+X), cherchez
   « Live Server » (Ritwick Dey) et cliquez sur Installer.
3. Menu Fichier > Ouvrir le dossier… et choisissez le dossier ELIKYA_QR.
4. Faites un clic droit sur index.html > « Open with Live Server »
   (ou cliquez sur « Go Live » en bas à droite).
5. Le navigateur s'ouvre sur http://127.0.0.1:5500 .
Vous pouvez aussi double-cliquer sur index.html : cela fonctionne sans serveur.

UTILISATION
1. Choisissez le type : URL, Texte, Téléphone, E-mail, Wi-Fi, Contact, WhatsApp.
2. Remplissez les champs : l'aperçu se met à jour en direct.
3. Personnalisez : taille, marge, correction d'erreur (L/M/Q/H), couleurs.
   Un contraste inférieur à 3:1 est refusé (QR code illisible). « Rétablir les
   paramètres » remet les valeurs par défaut.
4. Cliquez sur « Générer le QR code » pour l'enregistrer dans l'historique.
5. Téléchargez en PNG (min. 1024 px) ou SVG (vectoriel), partagez ou imprimez.
   Fichiers : elikya-qr.png et elikya-qr.svg.

HISTORIQUE
- Enregistré dans le localStorage du navigateur, 20 éléments maximum.
- Contient : type, description, date, paramètres de personnalisation.
- Le mot de passe Wi-Fi n'est jamais enregistré (à ressaisir pour régénérer).
- « Retrouver » remplit le formulaire ; « Régénérer » remplit puis affiche le
  QR code ; « Supprimer » retire un élément ; « Tout effacer » demande confirmation.

PARTAGE
Utilise la Web Share API si le navigateur la prend en charge (surtout mobile).
Sinon, le PNG est téléchargé à la place et un message l'indique.

LIEN « TOUS LES OUTILS ELIKYA »
Il reste masqué tant qu'aucune adresse n'est définie (pas de lien cassé).
Ouvrez app.js et renseignez la constante ELIKYA_TOOLS_URL en haut du fichier,
par exemple : const ELIKYA_TOOLS_URL = 'https://votre-site.com/outils';

LIMITES
- Capacité maximale d'un QR code : environ 2 900 caractères (niveau L).
- Un thème clair n'est pas implémenté : il n'y a donc pas de bouton de thème.
- Un QR code aux modules plus clairs que le fond (inversé) peut ne pas être lu
  par certains lecteurs : un avertissement s'affiche.

© ELIKYA — La technologie au service de vos ambitions.
