# ELIKYA — Solutions numériques

> **Des outils numériques pratiques, des sites web professionnels et des solutions adaptées à vos ambitions.**

Ce dépôt contient le site vitrine ELIKYA et cinq outils web autonomes : **ELIKYA CALCUL**, **ELIKYA CARTE**, **ELIKYA CV**, **ELIKYA FACTURE** et **ELIKYA QR**. Le projet utilise HTML, CSS et JavaScript vanilla ; aucun gestionnaire de paquets ni étape de build n’est nécessaire pour consulter les pages.

## Sommaire

- [Structure du dépôt](#structure-du-dépôt)
- [Ouvrir et tester le site](#ouvrir-et-tester-le-site)
- [Publier gratuitement sur Cloudflare](#publier-gratuitement-sur-cloudflare-workers--static-assets)
- [Configuration](#configuration)
- [Services externes](#services-externes)
- [Données locales](#données-locales)
- [Contribuer](#contribuer)
- [État et recommandations](#état-et-recommandations)

## Structure du dépôt

| Chemin | Contenu |
| --- | --- |
| [PROJET ELIKYA/ELIKYA/](PROJET%20ELIKYA/ELIKYA/) | Racine du site statique à publier |
| [PROJET ELIKYA/ELIKYA/index.html](PROJET%20ELIKYA/ELIKYA/index.html) | Page d’accueil |
| [PROJET ELIKYA/ELIKYA/app.js](PROJET%20ELIKYA/ELIKYA/app.js) | Navigation, configuration, contact et traduction |
| [PROJET ELIKYA/ELIKYA/style.css](PROJET%20ELIKYA/ELIKYA/style.css) | Styles communs et mise en page responsive |
| [PROJET ELIKYA/ELIKYA/pages/](PROJET%20ELIKYA/ELIKYA/pages/) | Solutions, outils, réalisations, contact, à propos et informations légales |
| [PROJET ELIKYA/ELIKYA/assets/](PROJET%20ELIKYA/ELIKYA/assets/) | Logos, images et scripts partagés |
| [PROJET ELIKYA/ELIKYA/tools/](PROJET%20ELIKYA/ELIKYA/tools/) | Les cinq applications autonomes, prêtes à l’emploi |
| [PROJET ELIKYA/ELIKYA_TOOLS/](PROJET%20ELIKYA/ELIKYA_TOOLS/) | Guides et dossiers de distribution des outils |
| [wrangler.jsonc](wrangler.jsonc) | Configuration Cloudflare Workers Static Assets |

## Ouvrir et tester le site

1. Ouvrez le dossier du dépôt dans Visual Studio Code.
2. Pour un test local, ouvrez `PROJET ELIKYA/ELIKYA/index.html` dans un navigateur, ou servez le dossier `PROJET ELIKYA/ELIKYA/` avec l’extension Live Server.
3. Testez les pages de `PROJET ELIKYA/ELIKYA/pages/` et ouvrez chaque outil depuis la page **Nos outils**.
4. Pour prévisualiser le site tel qu’il sera servi par Cloudflare en local :

   ```powershell
   npx wrangler dev
   ```

   Puis ouvrez l’adresse affichée (par défaut `http://localhost:8787`).

Chaque outil possède ses propres fichiers `index.html`, `style.css` et `app.js`. Il peut être ouvert directement ou depuis la page **Nos outils**. Leur disponibilité a été vérifiée localement ; vérifiez aussi les destinations sur l’hébergement avant de communiquer des liens de production.

## Publier gratuitement sur Cloudflare (Workers + Static Assets)

Le dépôt est prêt pour **Cloudflare Workers avec Static Assets** : le plan gratuit sert les fichiers statiques sans limite de requêtes facturées. La configuration se trouve dans [wrangler.jsonc](wrangler.jsonc) :

- `name` : `elikya-vitrine` (donne l’adresse `https://elikya-vitrine.<votre-sous-domaine>.workers.dev`) ;
- `assets.directory` : `./PROJET ELIKYA/ELIKYA` — seul le contenu du site est publié, pas le README ni les fichiers de configuration ;
- `html_handling` : `auto-trailing-slash` pour répondre à `/pages/contact.html` comme à `/pages/contact` et `/tools/qr/`.

Le fichier `.assetsignore` placé dans `PROJET ELIKYA/ELIKYA/` évite de publier des fichiers non utiles.

### Première publication depuis le tableau de bord

1. Connectez-vous sur [dash.cloudflare.com](https://dash.cloudflare.com) puis ouvrez **Workers & Pages**.
2. Cliquez sur **Create application** → **Import a repository**.
3. Autorisez Cloudflare à accéder au compte GitHub `elikyatech-DevTeam` et sélectionnez le dépôt **elikya-vitrine**.
4. Laissez la **commande de build vide** (site HTML/CSS/JS sans étape de build) et gardez la commande de déploiement `npx wrangler deploy`.
5. Cliquez sur **Save and Deploy**.

Le site sera accessible à l’adresse `https://elikya-vitrine.<votre-sous-domaine>.workers.dev`.

### Mises à jour automatiques

Une fois le dépôt connecté, chaque `git push` sur la branche configurée (par défaut `main`) relance un build et met le site à jour automatiquement. Un nom de domaine personnel peut être ajouté ensuite dans les réglages du Worker.

## Configuration

Les coordonnées, liens sociaux et destinations des outils sont centralisés dans l’objet `ELIKYA_CONFIG` au début de [app.js](PROJET%20ELIKYA/ELIKYA/app.js). Vérifiez les coordonnées avant publication et ne renseignez que des URL officielles.

## Services externes

Le formulaire de contact prépare un message pour WhatsApp ou l’application courriel ; la personne confirme elle-même l’envoi. Le formulaire d’avis des outils fonctionne de la même façon : la note et les détails sont préparés pour WhatsApp ou l’adresse e-mail configurée, sans stockage ni publication automatique.

La traduction est chargée à la demande depuis Google Translate. Le sélecteur téléphonique de Contact utilise intl-tel-input depuis jsDelivr. Ces fonctions nécessitent un accès réseau et dépendent de services tiers ; la navigation de base et les outils locaux ne nécessitent pas de backend.

## Données locales

Certains outils conservent leurs données dans le stockage local du navigateur. Ces données ne sont pas une sauvegarde chiffrée et peuvent disparaître si les données du site sont effacées ou si l’on change de profil ou de navigateur. Exportez les fichiers importants et évitez les appareils partagés pour les données sensibles. Consultez les guides propres à chaque outil avant utilisation.

## Contribuer

- Partez de `main` à jour et créez une branche dédiée à votre tâche.
- Faites des changements ciblés et vérifiez `git status` avant de préparer un commit.
- Testez les pages concernées dans un navigateur et exécutez `node --check` sur les fichiers JavaScript modifiés.
- Ouvrez une Pull Request vers `main` et demandez une relecture.
- Ne commitez ni secrets, ni données d’utilisateurs, ni fichier `RECOMMANDATIONS_ELIKYA.md` ; ce dernier est un document local ignoré par Git.

## État et recommandations

Le suivi détaillé des recommandations et constats de revue est conservé dans le fichier local `RECOMMANDATIONS_ELIKYA.md`, ignoré par Git. Pour l’état versionné du projet, consultez l’historique Git et les Pull Requests.
