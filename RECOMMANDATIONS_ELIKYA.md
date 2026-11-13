# Audit et recommandations — site vitrine ELIKYA

**Date de l’audit :** 11 novembre 2026  
**Version examinée pour l’audit :** `main` (`6b47872`)  
**Branche de travail actuelle :** `feature/Ben_contributions` (`6b47872`)  
**Dépôt GitHub :** `origin/elikya-vitrine`  
**Dernier `main` récupéré :** `6b47872`

## Périmètre et état Git

Les références GitHub ont été actualisées et `main` a été synchronisée depuis `origin/main` (`6b47872`). L’audit a été réalisé sur cette version à jour. La branche de travail existe sous le nom exact `feature/Ben_contributions` (et non `featute/Ben_contributions`) ; elle a ensuite été mise à niveau par fast-forward depuis `main`. Elle pointe maintenant sur le même commit `6b47872` que `main`, ce qui intègre localement les dernières modifications de l’entreprise sans créer de commit de fusion. Aucun push n’a été effectué : cette branche locale est en avance de trois commits sur `origin/feature/Ben_contributions`. Ce fichier de recommandations reste non suivi par Git.

Revue des pages, scripts et styles du site vitrine et de quelques outils, plus contrôle visuel de la page d’accueil à différentes largeurs. Aucun fichier du site n’a été modifié. Les points ci-dessous distinguent les constats observés des actions recommandées. Les informations de contact et les obligations légales doivent être confirmées par le propriétaire ; ce document n’est pas un avis juridique.

## Priorités — du plus urgent au moins urgent

### P0 — À corriger avant de promouvoir le site

#### 1. Fiabiliser le contact : c’est le principal risque pour les demandes entrantes

**Constats :** le numéro WhatsApp contient un espace final, alors que le commentaire de configuration précise qu’il ne doit contenir ni espace ni séparateur (Espace retire). Le formulaire ouvre un brouillon WhatsApp et affiche ensuite une confirmation sans vérifier si la fenêtre a été bloquée ; l’utilisateur doit encore envoyer lui-même le message (propose moi une solution ici). Les quatre réseaux sociaux utilisent `Elikya-TECH` au lieu d’URL de profil complètes (en attendant les urls correctes ajoutez-y l'url de github: "https://github.com/elikyatech-DevTeam/" (comme d'habitude cette infos ne sera pas code dans le html directement mais plutot dans le fichier destine:app.js), et change les noms des reseau sociaux ils apparaitrons en infos-bulles lorsque l'utilisateur survollera les icones en couleurs grises des ces reseaux sociaux, ce derniers (icones) lors du survoles changerons dynamiquement du couleur grise vers leur couleurs officielles de ces icones, github y compris, et si un visiteur clique ou survolle (choisie le choix le plus pertinent et justifie toi) sur une icone et que le lien n'est pas encore dispo, on peut lui afficher un petit message lien indisponible,...). Voir [app.js — configuration et liens](PROJET%20ELIKYA/ELIKYA/app.js#L1-L18), [app.js — rendu des contacts](PROJET%20ELIKYA/ELIKYA/app.js#L72-L101) et [app.js — formulaire](PROJET%20ELIKYA/ELIKYA/app.js#L109-L137).

**À faire :**
- Confirmer le numéro, le normaliser en chiffres au format international et tester chaque lien WhatsApp sur téléphone et ordinateur.
- Renseigner les URL sociales officielles et vérifier qu’elles ouvrent le bon profil ; à défaut, ne pas afficher ces liens.
- Rendre téléphone et e-mail directement actionnables (fait-le: `tel:` et `mailto:`) avec le meme donnees livree par app.js ne coder aucune info directement dans index.html,. et aussidans ce meme formulaire on doit avoir pour le champ numero de la personne qui veut nous contacter, un partie qui va proposer les codes par pays depuis le +1 jusqu'au dernier (+1 pour les usa,...) dans une liste deroulante intelligente  integrant une barre de recherche lorsqu'elle est deroule pour permettre a un client de rechercher directement son pays
- Garder un retour honnête : « message préparé, vérifiez puis envoyez-le », et prévoir une solution si l’ouverture de WhatsApp est bloquée.
- Tester le formulaire de bout en bout avec champs valides, champs invalides, WhatsApp installé ou non, et fenêtres surgissantes bloquées.
- on peut integrer un mecanisme de traduction automatique du site par google sur la vitrine elle sera representer par un petite section apres le bouton faire un devis en haut a droite, et elle affichera la langue par defaut par l'icone du drapeau de ce pays et a cote le code en bref ex: "FR", et puis vient le boutonpour derouler et selectionner une langue parmis les dix langues le plus parlees au monde (integrant le swahili, le lingala, le francais (par defaut), l'anglais, puis les autres); cette section sera reproduit dans le pied de la page et la on aura carrement le mot "Langue" puis la langue par defaut, et le menu deroulant de langue, cette section doit etre comme une nouvelle rubrique dans le pied de page apres "Contact"
- fait tout ce que je dis ici (depuis le debut de ce fichier jusqu'ici (lignes 1-30)), teste et fait moi un message de commit claire, conscis et en francais, puis envoyer sur github sur ma branche de travail, on continuera le reste de tes recommandatiosn apres

#### 2. Retirer les textes provisoires et finaliser les informations de confiance

**Constats :** la page À propos contient encore des formulations provisoires, des fautes et une biographie de Vianney indiquée « à compléter ». Les mentions légales indiquent notamment une adresse générique (« DRC »), un contact générique et un hébergeur à compléter. La politique de confidentialité se présente elle-même comme un modèle à personnaliser. Le `main` récent a amélioré les profils de l’équipe et ajouté des portfolios, mais les informations restent incomplètes ; les noms, rôles et données légales doivent être confirmés par les responsables. Voir [À propos](PROJET%20ELIKYA/ELIKYA/pages/apropos.html#L8-L20), [mentions légales](PROJET%20ELIKYA/ELIKYA/pages/mentions-legales.html#L1) et [confidentialité](PROJET%20ELIKYA/ELIKYA/pages/confidentialite.html#L1).

**À faire :**
- Remplacer les textes provisoires par une présentation courte, relue et factuelle ; n’afficher que des personnes et rôles confirmés.
- Compléter les informations réelles de l’éditeur, du responsable, de contact et d’hébergement, puis faire vérifier les exigences applicables avant publication.
- Uniformiser l’orthographe, les noms et la casse de la marque sur tout le site.
- Ajouter un texte alternatif descriptif aux portraits informatifs ; corriger les attributs de dimensions HTML qui utilisent `px` au lieu de valeurs numériques.

#### 3. Afficher l’état réel des outils et éviter toute promesse contradictoire

**Constats :** les cinq cartes indiquent « Application en préparation » et « Intégration à venir », alors que les destinations sont renseignées dans la configuration centrale et que le script active les boutons. Cela donne deux informations contraires au visiteur. ELIKYA QR masque également son lien de retour vers la liste des outils tant que son URL reste vide. Voir [page Outils](PROJET%20ELIKYA/ELIKYA/pages/outils.html#L8-L13), [configuration des outils](PROJET%20ELIKYA/ELIKYA/app.js#L18-L26), [activation des boutons](PROJET%20ELIKYA/ELIKYA/app.js#L142-L151) et [ELIKYA QR](PROJET%20ELIKYA/ELIKYA/tools/qr/app.js#L5).

**À faire :**
- Pour chaque application, décider si elle est réellement publiée, en bêta ou en préparation ; faire correspondre le libellé, le bouton et la destination à cet état.
- Tester les cinq liens depuis le site hébergé, pas uniquement en local.
- Ajouter dans chaque outil un retour visible vers la vitrine ou la liste des outils.
- Indiquer brièvement les prérequis, limites et données conservées pour les outils qui traitent des informations personnelles ou financières.

#### 4. Corriger le débordement horizontal sur les largeurs intermédiaires et mobiles

**Constat vérifié dans le navigateur sur le code désormais présent dans `feature/Ben_contributions` :** la page d’accueil dépasse le viewport de 19 px à 320 px de large, 38 px à 768 px et 34 px à 785 px ; à 360 px elle tient (359 px de largeur de document). Les éléments qui dépassent sont les orbites décoratives de l’illustration principale. Voir [styles du hero et des orbites](PROJET%20ELIKYA/ELIKYA/style.css#L3-L5) et [breakpoints responsive](PROJET%20ELIKYA/ELIKYA/style.css#L15-L17).

**À faire :**
- Empêcher uniquement les décorations non interactives de créer une largeur de page supplémentaire, ou adapter leurs dimensions aux conteneurs.
- Ne pas masquer globalement le problème avec `overflow-x: hidden` sans vérifier qu’aucun texte, bouton ou contrôle utile n’est rogné.
- Vérifier les largeurs 320, 360, 390, 720, 768, 785, 980 et 1024 px, avec zoom navigateur à 200 %.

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

**Constats :** les coordonnées apparaissent comme du texte plutôt que comme des actions directes. Le texte indique qu’elles seront configurées alors que plusieurs valeurs sont renseignées dans le script. Le formulaire ne transmet rien à un serveur : il prépare un message dans WhatsApp ou l’application e-mail. Voir [page Contact](PROJET%20ELIKYA/ELIKYA/pages/contact.html#L5-L24) et [traitement du formulaire](PROJET%20ELIKYA/ELIKYA/app.js#L109-L137).

**À faire :** expliquer clairement le mode d’envoi avant la saisie, ce qui sera inclus dans le message et que l’utilisateur doit encore l’envoyer. Proposer WhatsApp, téléphone et e-mail comme choix directs ; ne pas afficher un succès trompeur si l’action n’a pas abouti. Réduire les champs au minimum nécessaire et conserver les erreurs près des champs concernés.

#### 7. Donner une information honnête et utile sur les données personnelles

**Constats :** la page Confidentialité parle du site vitrine, mais ne décrit pas les données conservées par les outils. CV, CARTE, FACTURE et QR utilisent notamment le stockage du navigateur (`localStorage`) ; FACTURE peut conserver des coordonnées de clients et informations financières. Ces données ne constituent pas une sauvegarde chiffrée et peuvent rester accessibles à une personne utilisant le même profil de navigateur. L’export PDF de CV peut aussi charger html2pdf.js depuis un CDN externe quand la copie locale est absente. Voir [politique actuelle](PROJET%20ELIKYA/ELIKYA/pages/confidentialite.html#L1), [stockage FACTURE](PROJET%20ELIKYA/ELIKYA/tools/facture/app.js#L1-L10), [stockage CV](PROJET%20ELIKYA/ELIKYA/tools/cv/app.js#L50-L55), [chargement de la bibliothèque PDF](PROJET%20ELIKYA/ELIKYA/tools/cv/app.js#L191-L200), [historique QR](PROJET%20ELIKYA/ELIKYA/tools/qr/app.js#L420-L435) et [stockage CARTE](PROJET%20ELIKYA/ELIKYA/tools/carte/app.js#L191-L199).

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

#### 12. Finaliser les références au nouveau logo

**Constat :** les derniers commits ont ajouté le logo PNG dans la vitrine et les outils, mais les liens favicon continuent d’annoncer un type SVG. ELIKYA CALCUL conserve également l’ancien logo SVG dans son panneau de présentation. Voir [favicon de la vitrine](PROJET%20ELIKYA/ELIKYA/index.html#L9), [favicon de CALCUL](PROJET%20ELIKYA/ELIKYA/tools/calcul/index.html#L9) et [panneau À propos de CALCUL](PROJET%20ELIKYA/ELIKYA/tools/calcul/index.html#L153).

**À faire :** harmoniser les favicons avec le format réellement référencé et vérifier visuellement le logo dans chaque outil, sur onglet et écran haute densité.

## Gains rapides, dans l’ordre

1. Retirer l’espace final du numéro WhatsApp et tester le parcours réel.
2. Remplacer les faux identifiants sociaux par les URL officielles, ou masquer les liens.
3. Enlever les placeholders — notamment la présentation de Vianney — et corriger les textes et coordonnées de confiance.
4. Aligner les statuts des outils avec leurs boutons et destinations réellement déployés.
5. Corriger le débordement horizontal à 360 px et autour de 785 px.
6. Rendre les coordonnées cliquables et expliquer le fonctionnement réel du formulaire.
7. Publier une politique de confidentialité qui couvre aussi les applications locales.

## Points forts à conserver

- Identité visuelle sombre et violette cohérente, avec une marque lisible.
- Appels à l’action visibles sur l’accueil et parcours de navigation simple.
- Site statique et outils majoritairement utilisables sans compte ni serveur applicatif.
- Le menu mobile met à jour `aria-expanded`, et le site prend en compte `prefers-reduced-motion`.
- Plusieurs outils indiquent que les données restent sur l’appareil ; FACTURE échappe déjà plusieurs champs rendus et gère les erreurs de stockage.

**Conclusion :** la priorité est de supprimer les signaux de site inachevé et de rendre le contact fiable. Ensuite, clarifier ce qui est réellement disponible, améliorer la preuve de sérieux, corriger le débordement mobile/tablette et terminer l’harmonisation du logo. Les améliorations de sécurité et d’accessibilité doivent accompagner ces changements avant une promotion plus large. La branche de travail a maintenant été mise à jour localement depuis `main` ; les trois commits reçus ne sont pas encore poussés vers `origin/feature/Ben_contributions`. Le rapport reste non versionné.
