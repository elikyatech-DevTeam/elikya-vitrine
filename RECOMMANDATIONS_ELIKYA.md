# Audit et recommandations — site vitrine ELIKYA

## État final du lot — 13 novembre 2026

Revue finale effectuée sur `feature/Ben_contributions`, comparée à `main` (`6b47872`). Le lot comprend les sept commits actuellement sur la branche et les derniers changements de travail décrits ci-dessous. Aucun changement de travail non commité n’a été inclus dans un commit ou poussé lors de cette revue.

### Résumé des contributions — une ligne par contribution

- `feat(contact): fiabiliser le formulaire et les coordonnées` — liens WhatsApp/e-mail/téléphone, sélecteur téléphonique recherchable, validation du numéro, sujet prérempli, message de contact et honeypot avec délai minimal.
- `feat(i18n): ajouter Google Translate et les sélecteurs de langue` — choix personnalisé avec drapeaux SVG, ordre des langues, mémorisation, restauration, retour au français et test de l’anglais sur les huit pages de la vitrine.
- `docs(privacy): documenter les flux externes` — précisions sur WhatsApp/e-mail, le sélecteur téléphonique tiers, Google Translate et le stockage local des outils.
- `fix(responsive): adapter formulaires, images, équipe et navigation` — champs Contact, images et cartes d’équipe adaptatifs, débordements contenus et menu hamburger aux largeurs intermédiaires.
- `feat(content): préciser l’offre et le parcours de devis` — proposition de valeur, publics, zones d’intervention, six étapes projet, informations à préparer et délai de réponse confirmé de 1 à 2 jours ouvrables.
- `feat(portfolio): publier la page Nos réalisations` — capture réelle du site vitrine, contexte, rôle, résultats vérifiables, compteurs descriptifs et commentaire expliquant comment ajouter une réalisation.
- `feat(tools): présenter les cinq outils prêts à l’emploi` — statuts et boutons cohérents, destinations locales, retours explicites vers le site ELIKYA et le catalogue.
- `feat(feedback): envoyer les avis par WhatsApp ou e-mail` — formulaire commun avec étoiles, détail obligatoire, contact facultatif et honeypot ; aucune base locale ou publication automatique.
- `fix(about): corriger biographies et présentation de l’équipe` — corrections de langue, noms Obed LUHEMBWE et Vianney FAZILA, biographies à valider et liens portfolio restylés.
- `docs(audit): maintenir les recommandations et les limites` — fautes initiales, tests effectués, risques restants et validations de production consignés dans ce fichier.

### Vérifications finales exécutées

- Comparaison Git : 7 commits au-dessus de `main`, branche à jour avec son upstream au début de la revue ; changements de travail non commités présents séparément.
- `node --check` sur les 8 scripts JavaScript du site et des outils ; `git diff --check` sur les changements finaux.
- Navigation locale dans le navigateur vers les cinq applications et vérification de leurs liens de retour.
- Traduction Google vers l’anglais vérifiée sur l’accueil et les sept pages de la vitrine ; retour au français et persistance vérifiés. Les outils autonomes ne chargent pas le sélecteur commun.
- Formulaire d’avis vérifié : ouverture, cinq étoiles, étiquettes 1/5, champs obligatoires/facultatifs, honeypot, génération du lien WhatsApp et absence d’écriture dans `localStorage`.
- Aucune demande WhatsApp/e-mail réelle n’a été envoyée ; aucun test navigateur n’a sollicité de destinataire.

### Synthèse finale des points encore à valider

- Vérifier sur l’hébergement réel que les cinq destinations d’outils et les liens de retour fonctionnent ; les tests réalisés ici sont locaux.
- Faire confirmer les noms, rôles et biographies par les personnes concernées, notamment Obed et Vianney ; compléter également les mentions légales et informations d’hébergement.
- Vérifier les conditions et l’éligibilité de Google Website Translator avant de s’appuyer sur lui en production ; il s’agit d’un service externe et asynchrone.
- Décider si les cinq applications autonomes doivent recevoir leur propre système de traduction.
- Garder à l’esprit que les avis ne sont pas envoyés tant que le visiteur ne valide pas dans WhatsApp ou son application e-mail ; le honeypot seul n’est pas un anti-spam serveur.
- Terminer les recommandations existantes de validation d’import JSON FACTURE, documentation détaillée du stockage local et audit d’accessibilité.

### Mise à jour — contenus, outils et réalisations

- **Proposition de valeur :** l’accueil indique maintenant les services (concevoir, déployer et maintenir), les publics (particuliers et organisations) et les zones validées par l’équipe (présentiel à Kinshasa et Goma, ainsi qu’à distance).
- **Parcours projet et devis :** six étapes sont présentées ; la page Contact précise les éléments à préparer, propose un champ de budget facultatif et annonce un délai de réponse de 1 à 2 jours ouvrables, confirmé par l’équipe.
- **Nos réalisations :** nouvelle page avec une capture réelle du site vitrine ELIKYA, affichée sans zoom/cadrage agressif, ainsi que son contexte, le rôle et des résultats vérifiables. Les repères sont 1 réalisation documentée, 5 domaines présentés et 5 outils prêts à l’emploi dans le dépôt ; ils ne représentent pas des contrats ou des déploiements clients.
- **Outils :** les cinq fiches affichent « Prêt à l’emploi » et « Utiliser l’outil ». Chaque application propose un lien explicite « Retour au site ELIKYA » et un accès au catalogue.
- **Avis :** le formulaire commun s’ouvre depuis l’invitation au démarrage des outils ou le bouton « Envoyer mon avis ». Il requiert une note et les détails, accepte un contact facultatif, inclut un honeypot, et prépare un message pour WhatsApp ou e-mail. Aucun avis n’est stocké ou publié sans envoi ; il n’y a donc pas de base de données ni de liste locale d’avis.
- **Traduction :** j’ai testé le changement vers l’anglais sur les huit pages de la vitrine (accueil et sept pages) ; le texte et l’attribut `lang` ont été traduits/synchronisés sur chacune dans le navigateur. Les cinq outils autonomes ne chargent pas le sélecteur commun de traduction. Google Translate reste un service externe et peut prendre quelques secondes.
- **Révision éditoriale :** proposition de valeur et CTA principal harmonisés ; ponctuation, accents et casse corrigés pour les formulations relevées. La graphie des noms de l’équipe reste conforme aux graphies choisies par le propriétaire ; la bio de Vianney demeure explicitement en attente de validation.
- **Navigation responsive :** à la suite de l’ajout de « Nos réalisations », l’en-tête bascule vers le menu hamburger aux largeurs intermédiaires afin d’éviter la coupure des libellés.

#### Exemples de fautes ou formulations génériques relevées et traitement

| Texte initial | Correction ou traitement |
| --- | --- |
| « Paasionné par l'informatique et les numeriques, je me specialise… » | « Je suis passionné par l’informatique et le numérique. Je me spécialise… » |
| « A travers ELIKYA… solutions numeriques… » | Reformulé avec accents et une phrase complète décrivant l’objectif de proposer des solutions utiles et accessibles. |
| « Obed-LUHEMBWE, parcours, expérience, compétences et vision personnelle. » | Placeholder remplacé par une biographie rédigée à partir des informations déjà présentes. |
| « [Petite présentation à compléter] » | Remplacé par « Biographie à ajouter après validation par la personne concernée », sans inventer d’informations sur Vianney. |
| « Développeur logiciel & Entrepreneur numérique » | « Développeur logiciel et entrepreneur numérique. » |
| « Chargé du Marketing & visibilité » | « Chargé du marketing et de la visibilité ». |
| « Application en préparation » / « Intégration à venir » (sur des liens déjà configurés) | Remplacé par « Prêt à l’emploi » et « Utiliser l’outil ». |
| « Démarrer une discussion » / « Nous contacter » pour l’action principale | Harmonisé vers « Demander un devis » ; les libellés spécifiques restent secondaires. |

### Déjà corrigé et vérifié

- **Contact :** coordonnées WhatsApp normalisées, liens `tel:`/`mailto:`, sélecteur pays recherchable, message prérempli dans le chat ELIKYA et solution de secours si la fenêtre est bloquée.
- **Anti-spam de base :** honeypot invisible et délai minimal ; protection uniquement côté navigateur, donc insuffisante seule contre des bots déterminés.
- **Traduction :** widget Google chargé à la demande, langues synchronisées et mémorisées, retour au français, barre et avis Google masqués ; anglais, swahili et lingala testés localement. L’éligibilité du site commercial au widget gratuit reste à confirmer auprès de Google.
- **Responsive :** champs téléphone/objet alignés sur bureau/tablette et empilés sur petit écran, orbites du hero contenues, images et cartes d’équipe adaptatives ; contrôle antérieur des 12 pages à 84 combinaisons de viewport, puis contrôle visuel de la nouvelle page et du menu intermédiaire.
- **Vérifications de cette mise à jour :** 13 pages HTML dans le site/outils ; huit scripts JavaScript passés à `node --check` ; les cinq liens d’outils et leurs retours au catalogue ont été ouverts dans le navigateur local.
- **Outils testés :** calculatrice `1 + 3 = 4` et génération d’un QR code texte ; données de test retirées de l’historique.
- **Page À propos :** historique réécrit selon la formulation approuvée, avec une mention de la RDC et du continent africain ; biographie de Ben adaptée au ton d’une jeune startup.
- **Sélecteur de langue :** drapeaux ajoutés dans les dix options, et drapeau + code ISO dans la langue active ; tooltip vide du footer masqué.

### Recommandations toujours ouvertes

- **P0 — Confiance/publication :** faire valider les biographies et rôles (notamment celle de Vianney) ; compléter et faire vérifier les mentions légales et les informations éditeur/hébergeur.
- **P0 — Outils :** les cinq applications sont indiquées comme prêtes et les destinations locales testées ; confirmer que les mêmes chemins fonctionnent sur l’hébergement réel.
- **P1 — Traduction des outils :** décider si les interfaces autonomes doivent elles aussi proposer un sélecteur multilingue ; aujourd’hui le sélecteur Google ne concerne que les pages de la vitrine.
- **P1 — Réalisations :** la vitrine ELIKYA est la première réalisation documentée ; ajouter d’autres projets uniquement avec contexte, rôle et résultats vérifiables, sans transformer le compteur de domaines en nombre de clients.
- **P1 — Avis :** le formulaire ouvre le canal choisi par la personne ; si l’équipe souhaite une publication partagée, ajouter ultérieurement un stockage, une politique de confidentialité et une modération.
- **P1 — Confidentialité/sécurité :** décrire le stockage, l’export et la suppression outil par outil ; renforcer la validation des imports JSON d’ELIKYA FACTURE.
- **P2 — Accessibilité :** lien « Aller au contenu », `aria-current`, relations ARIA du menu, focus clavier cohérent et tests lecteur d’écran/clavier.
- **P2 — Finitions :** les favicons et le logo de la section À propos de CALCUL ont été harmonisés et vérifiés ; les tests navigateur automatisés restent à ajouter. L’année du pied de page est générée automatiquement.

### Recommandations ajoutées

- Ajouter une limitation de fréquence côté serveur/service si le honeypot ne suffit pas ; ne pas présenter le honeypot seul comme protection anti-spam forte.
- Revalider après toute mise à jour Google que ses cadres de traduction restent masqués ; le DOM Google n’est pas une API stable et son widget gratuit peut être soumis à des critères d’éligibilité.

**Mise à jour :** 13 novembre 2026
**Version examinée pour l’audit :** `main` (`6b47872`)  
**Branche de travail actuelle :** `feature/Ben_contributions` (`68044be`)
**Dépôt GitHub :** `origin/elikya-vitrine`  
**Dernier `main` récupéré :** `6b47872`

## Périmètre et état Git

L’audit initial a été réalisé sur `main` (`6b47872`). La branche de travail porte le nom exact `feature/Ben_contributions` et contient depuis le commit `68044be` les mises à jour locales de l’interface et du contact. Aucune des modifications décrites ci-dessous n’est poussée par cette session. Les vérifications ne valent pas validation de la mise en production ni avis juridique.

Revue des pages, scripts et styles du site vitrine et des cinq outils, contrôle navigateur des 12 pages à sept largeurs (320 à 1024 px), vérification des liens/ancres/fichiers locaux et tests fonctionnels simples des outils. Les constats distinguent ce qui a été corrigé de ce qui reste à faire. Les informations de contact, les biographies et les obligations légales doivent être confirmées par le propriétaire.

## Priorités — du plus urgent au moins urgent

### P0 — À corriger avant de promouvoir le site

#### 1. Fiabiliser le contact : c’est le principal risque pour les demandes entrantes

**Constats initiaux — corrigés :** le numéro WhatsApp est normalisé avant usage, le courriel et le téléphone sont cliquables, les réseaux sans URL restent signalés comme indisponibles, et le formulaire ouvre le chat ELIKYA avec un brouillon à vérifier/envoyer. Le honeypot filtre les soumissions qui le remplissent, mais ne bloque pas à lui seul les robots ciblés. Voir [configuration des liens](PROJET%20ELIKYA/ELIKYA/app.js#L1-L24), [formulaire](PROJET%20ELIKYA/ELIKYA/app.js#L165-L245) et [page Contact](PROJET%20ELIKYA/ELIKYA/pages/contact.html#L10-L24).

**À faire :**
- Faire confirmer par l’équipe le numéro et les profils officiels ; remplacer les URL sociales vides lorsqu’elles seront validées.
- Tester sur de vrais appareils l’ouverture et l’envoi final WhatsApp, y compris le cas où les fenêtres surgissantes sont bloquées.
- Faire confirmer l’éligibilité du site commercial au widget gratuit Google Website Translator avant publication.

#### 2. Retirer les textes provisoires et finaliser les informations de confiance

**Constats :** la page À propos contient encore des formulations provisoires et une biographie de Vianney indiquée « à compléter » ; les textes du fondateur comportent également des fautes et restent génériques. La biographie de Ben a été adaptée, mais les biographies restantes, les rôles et les données de l’équipe doivent être confirmés par les responsables. Les mentions légales indiquent notamment une adresse générique (« DRC »), un contact générique et un hébergeur à compléter. Voir [À propos](PROJET%20ELIKYA/ELIKYA/pages/apropos.html#L8-L20), [mentions légales](PROJET%20ELIKYA/ELIKYA/pages/mentions-legales.html#L1) et [confidentialité](PROJET%20ELIKYA/ELIKYA/pages/confidentialite.html#L1).

**À faire :**
- Remplacer les textes provisoires par une présentation courte, relue et factuelle ; n’afficher que des personnes et rôles confirmés.
- Compléter les informations réelles de l’éditeur, du responsable, de contact et d’hébergement, puis faire vérifier les exigences applicables avant publication.
- Uniformiser l’orthographe, les noms et la casse de la marque sur tout le site.
- Ajouter un texte alternatif descriptif aux portraits informatifs ; corriger les attributs de dimensions HTML qui utilisent `px` au lieu de valeurs numériques.

#### 3. Afficher l’état réel des outils et éviter toute promesse contradictoire

**Constats initiaux — corrigés localement :** les cartes sont maintenant marquées « Prêt à l’emploi », leurs liens portent « Utiliser l’outil » et chaque application affiche un retour explicite au site ELIKYA. Voir [page Outils](PROJET%20ELIKYA/ELIKYA/pages/outils.html) et les en-têtes des cinq outils.

**À faire :** tester les cinq liens depuis le site hébergé, pas uniquement en local, et confirmer que les destinations restent valides en production. Maintenir les avertissements de conservation locale pour les outils qui traitent des informations personnelles ou financières.

#### 4. Corriger le débordement horizontal sur les largeurs intermédiaires et mobiles

**Constat initial — corrigé et retesté :** les orbites décoratives du hero, les portraits et la grille de l’équipe provoquaient du débordement ; les éléments décoratifs sont contenus et les images/cartes sont maintenant adaptatives. Les 12 pages ont été retestées à 320, 360, 390, 768, 785, 980 et 1024 px sans débordement horizontal. Voir [styles responsive](PROJET%20ELIKYA/ELIKYA/style.css#L82-L86).

**À faire :**
- Compléter le contrôle responsive avec zoom à 200 %, clavier et appareils réels, pour confirmer qu’aucun contenu utile n’est rogné.

### P1 — Fort impact sur la compréhension, la conversion et la confiance

#### 5. Rendre la proposition de valeur concrète dès le premier écran

**Constat :** l’accueil a une identité forte et deux appels à l’action visibles, mais le titre et les textes restent généraux. Un nouveau visiteur ne sait pas immédiatement quelles prestations sont disponibles, pour qui, comment démarre un projet ni à quoi s’attendre après une demande de devis. Voir [page d’accueil](PROJET%20ELIKYA/ELIKYA/index.html#L12-L29) et [présentation des solutions](PROJET%20ELIKYA/ELIKYA/pages/solutions.html#L5-L10).

**À faire :**
- Dire en une phrase simple ce qu’ELIKYA réalise, pour quels publics et dans quelle zone d’intervention.
- Montrer des réalisations réelles, avec contexte, rôle d’ELIKYA et résultat vérifiable ; ne pas inventer de témoignages, de chiffres ou de clients.
- Expliquer le parcours en quelques étapes : premier échange, cadrage, devis, réalisation, livraison et accompagnement.
- Préciser comment obtenir un devis, quelles informations préparer et quel délai de réponse l’équipe peut réellement tenir.
- Conserver un appel à l’action principal cohérent sur les pages, avec un libellé qui décrit clairement l’action.

#### 6. Réduire les frictions de la page Contact

**Constats initiaux — en grande partie corrigés :** téléphone, e-mail et WhatsApp sont des liens actionnables ; le sélecteur pays/indicatif dispose d’une recherche ; l’Objet et le téléphone partagent une rangée et leurs champs sont alignés sur bureau/tablette (empilés en mobile). Le formulaire prépare un message, mais son envoi reste confirmé par l’utilisateur dans WhatsApp ou son application e-mail. Voir [page Contact](PROJET%20ELIKYA/ELIKYA/pages/contact.html#L10-L24) et [traitement du formulaire](PROJET%20ELIKYA/ELIKYA/app.js#L165-L245).

**À faire :** envisager un backend seulement si les demandes doivent être conservées ou suivies. Aujourd’hui, le message est préparé côté navigateur et transmis uniquement après validation dans WhatsApp ou l’application e-mail ; tester ce parcours sur un téléphone réel.

#### 7. Donner une information honnête et utile sur les données personnelles

**Constats :** la politique a été complétée pour décrire le chargement du widget de traduction et le sélecteur téléphonique tiers, mais elle ne documente pas encore chaque outil. CV, CARTE, FACTURE et QR utilisent notamment le stockage du navigateur (`localStorage`) ; FACTURE peut conserver des coordonnées de clients et informations financières. Ce stockage n’est pas une sauvegarde chiffrée ; l’import FACTURE mérite aussi une validation stricte de chaque champ avant rendu. Voir [politique actuelle](PROJET%20ELIKYA/ELIKYA/pages/confidentialite.html#L14-L28), [stockage FACTURE](PROJET%20ELIKYA/ELIKYA/tools/facture/app.js#L1-L10), [stockage CV](PROJET%20ELIKYA/ELIKYA/tools/cv/app.js#L50-L55), [historique QR](PROJET%20ELIKYA/ELIKYA/tools/qr/app.js#L420-L435) et [stockage CARTE](PROJET%20ELIKYA/ELIKYA/tools/carte/app.js#L191-L199).

**À faire :** documenter outil par outil les catégories de données, leur emplacement, la durée ou les conditions de conservation, la suppression, l’export et les limites d’un appareil partagé. Avertir clairement avant la saisie de données financières ou personnelles. Vérifier également l’exactitude des affirmations de confidentialité et les dépendances externes utilisées.

#### 8. Durcir l’import de sauvegarde d’ELIKYA FACTURE

**Constats :** des valeurs textuelles sont échappées avec `esc()`, ce qui est un bon début. Cependant, l’import JSON vérifie principalement la version, les tableaux de premier niveau et quelques champs, sans valider tous les enregistrements imbriqués. Des identifiants et la valeur du logo sont ensuite interpolés dans du HTML. Une sauvegarde non fiable pourrait ainsi injecter du balisage lors de son rendu ; c’est un risque de validation à corriger, pas la preuve qu’une attaque a été exécutée. Voir [rendu des identifiants](PROJET%20ELIKYA/ELIKYA/tools/facture/app.js#L29-L35), [aperçu et logo](PROJET%20ELIKYA/ELIKYA/tools/facture/app.js#L52-L53) et [import JSON](PROJET%20ELIKYA/ELIKYA/tools/facture/app.js#L59-L60).

**À faire :** valider la structure, les types, les tailles, les nombres, les dates et les identifiants de chaque entité importée ; construire les éléments DOM et leurs attributs sans concaténer du HTML non fiable ; conserver une confirmation avant remplacement et tester des sauvegardes malformées ou préparées par un tiers.

### P2 — Accessibilité et qualité d’usage

#### 9. Améliorer le parcours clavier et les technologies d’assistance

**Constats :** le menu mobile annonce son état avec `aria-expanded` et le CSS respecte la préférence de réduction des animations, deux bons points. Il reste à vérifier le focus visible sur tous les liens et boutons, le repère de page courante, le contrôle du menu au clavier et les textes alternatifs des portraits. Voir [menu et navigation](PROJET%20ELIKYA/ELIKYA/app.js#L35-L65), [styles de navigation et breakpoints](PROJET%20ELIKYA/ELIKYA/style.css#L2-L3) et [préférence de mouvement réduit](PROJET%20ELIKYA/ELIKYA/style.css#L18).

**À faire :** ajouter un lien « Aller au contenu », des états `:focus-visible` cohérents, `aria-current="page"` pour la navigation active, un lien explicite entre le bouton et le menu, et une fermeture clavier par Échap. Tester au clavier seul, au lecteur d’écran et avec zoom à 200 %. Garder les animations décoratives discrètes et non bloquantes.

#### 10. Simplifier la lecture et renforcer les repères visuels

**Constat :** la palette sombre/violette est cohérente, mais les nombreuses cartes et formulations abstraites peuvent rendre les pages répétitives et diluer les informations les plus importantes.

**À faire :** privilégier des paragraphes courts, des titres orientés bénéfices et des listes limitées aux informations utiles. Réserver les cartes aux contenus comparables, augmenter la priorité visuelle des coordonnées et actions essentielles, et tester lisibilité et contraste sur téléphone en plein jour comme en faible luminosité.

#### 11. Améliorer la robustesse et la maintenance

**À faire :**
- Ajouter des tests de navigation pour vérifier que chaque lien interne, ancre, image et bouton d’outil mène à une page valide.
- Faire un contrôle HTML, clavier et responsive avant chaque publication ; tester aussi les cas où le stockage du navigateur est indisponible ou corrompu.
- Formater les scripts et feuilles de style pour faciliter les revues et réduire le risque d’erreurs lors des changements.
- Générer l’année du pied de page automatiquement plutôt que de devoir la mettre à jour à la main.

#### 12. Finaliser les références au nouveau logo — corrigé dans ce lot

**Correction :** les 13 pages HTML déclarent maintenant le favicon PNG avec son type MIME réel et sa résolution source 595 × 595. Les cinq outils utilisent le même PNG pour l’icône d’onglet et leurs marques d’en-tête ; la section À propos de CALCUL utilise également ce logo au lieu de son ancien SVG. Les six copies PNG (site + outils) ont été comparées et partagent la même empreinte SHA-256. Dans le navigateur, les 13 icônes ont été décodées correctement, et les logos d’en-tête des cinq outils ainsi que le logo de la section À propos de CALCUL ont été visualisés. La source 595 × 595 offre une marge de résolution pour les tailles d’affichage usuelles ; le navigateur intégré permet de vérifier le chargement et le rendu dans la page, mais pas de certifier le rendu de la barre d’onglets native sur un écran physique haute densité.

## Gains rapides, dans l’ordre

1. Confirmer les coordonnées et profils sociaux officiels, puis tester le contact sur des téléphones réels.
2. Retirer les placeholders, relire la page À propos et finaliser les mentions légales.
3. Vérifier les cinq liens des outils sur l’hébergement de production et corriger toute différence avec le test local.
4. Détailler les données locales de chaque outil et renforcer l’import JSON de FACTURE.
5. Terminer l’audit d’accessibilité et tester avec zoom 200 %, clavier et lecteur d’écran.
6. Vérifier l’éligibilité Google Website Translator pour le site commercial avant publication.

## Points forts à conserver

- Identité visuelle sombre et violette cohérente, avec une marque lisible.
- Appels à l’action visibles sur l’accueil et parcours de navigation simple.
- Site statique et outils majoritairement utilisables sans compte ni serveur applicatif.
- Le menu mobile met à jour `aria-expanded`, et le site prend en compte `prefers-reduced-motion`.
- Plusieurs outils indiquent que les données restent sur l’appareil ; FACTURE échappe déjà plusieurs champs rendus et gère les erreurs de stockage.

**Conclusion mise à jour :** le contact, le responsive, la proposition de valeur, le parcours de devis, la page Réalisations, les statuts prêts à l’emploi, les liens retour explicites des outils et le formulaire d’avis envoyé par le visiteur sont implémentés. La traduction a été testée sur les huit pages de la vitrine, mais pas dans les cinq outils autonomes. Restent à valider les biographies et mentions légales, les liens de production, la documentation des données locales, l’import FACTURE et l’accessibilité. Les modifications de cette session restent locales et non poussées.
