ELIKYA — SOLUTIONS NUMÉRIQUES
==============================

1. OUVRIR LE SITE
- Extrayez le dossier ELIKYA.
- Ouvrez index.html dans un navigateur récent.
- Pour un hébergement, téléversez le contenu du dossier ELIKYA à la racine de votre hébergement.
- Aucun serveur, base de données ou installation n'est nécessaire pour cette version.

2. FICHIERS PRINCIPAUX
- index.html : page d'accueil.
- style.css : identité visuelle et mise en page responsive.
- app.js : navigation commune, coordonnées, formulaire et liens des outils.
- pages/ : pages Solutions, Outils, À propos, Contact, Mentions légales et Confidentialité.
- assets/logo/elikya-logo.svg : logo provisoire modifiable.
- tools/ : emplacements réservés aux applications ELIKYA existantes.

3. PERSONNALISER LES COORDONNÉES
Ouvrez app.js et modifiez l'objet ELIKYA_CONFIG au début du fichier :
- whatsapp : numéro international sans +, espace ou tiret (ex. 243XXXXXXXXX).
- phone : numéro de téléphone.
- email : adresse e-mail de contact.
- location : localisation.
- socials : URL des réseaux sociaux.
Ne laissez que des coordonnées officielles et vérifiées.

4. INTÉGRER LES OUTILS
Les dossiers tools/qr, carte, cv, calcul et facture sont volontairement vides.
Copiez les fichiers réels de chaque application dans le dossier correspondant.
Puis modifiez ELIKYA_CONFIG.tools dans app.js.
Exemple si le site est hébergé à la racine :
qr: "tools/qr/index.html"
Les boutons restent désactivés tant qu'aucune destination n'est configurée : le site ne prétend donc pas que les outils non intégrés fonctionnent déjà.

5. PERSONNALISER LA PAGE À PROPOS
Ouvrez pages/apropos.html :
- Remplacez [Nom complet à compléter].
- Remplacez les textes [À compléter] par la biographie, le parcours, les motivations et l'histoire réelle.
- Pour la photo du fondateur, placez votre image dans assets/images/ (ex. fondateur.jpg), puis remplacez le bloc .profile-placeholder par une balise img.
- Pour l'équipe, remplacez les trois cartes modèles par les vrais noms, fonctions, présentations et photos.
Aucun nom ni parcours fictif n'a été ajouté.

6. MODIFIER LES TEXTES ET LES COULEURS
Les descriptions commerciales sont dans pages/solutions.html.
Les couleurs officielles se trouvent au début de style.css dans :root.
Palette actuelle :
#09090F, #12111B, #8B5CF6, #A78BFA, #6D28D9, #FFFFFF, #A1A1AA, #272333.

7. FORMULAIRE DE CONTACT
Le formulaire prépare un message WhatsApp si whatsapp est configuré, sinon un e-mail si email est configuré.
Sans l'une de ces coordonnées, il affiche un avertissement et n'envoie rien.
Il ne stocke pas les demandes et ne remplace pas un backend de traitement de formulaires.

8. AVANT PUBLICATION
- Remplir les coordonnées et les informations du fondateur/équipe.
- Vérifier les mentions légales et adapter la politique de confidentialité à votre situation.
- Remplacer le logo provisoire si vous possédez un logo officiel.
- Ajouter les véritables applications dans tools/ et renseigner leurs chemins.
- Tester les liens et le formulaire sur téléphone et ordinateur.

Projet statique HTML5, CSS3 et JavaScript Vanilla. Aucune plateforme EDU, COMMERCE, EVENT ou ENTREPRISE indépendante n'est créée.


9. TRAVAILLER À PLUSIEURS AVEC GITHUB (WINDOWS 10 + VS CODE)

Accès nécessaire : un administrateur doit ajouter le collaborateur au dépôt GitHub avec les droits adaptés. Acceptez l'invitation et connectez-vous à GitHub dans votre navigateur. Installez Git (cocher la case Add to Path lors de l'installation) et VS Code si nécessaire.

CLONER LE PROJET (dans le terminal PowerShell de VS Code)
1. Ouvrez VS Code, puis Terminal > Nouveau terminal.
2. Placez-vous dans le dossier où garder le projet, puis exécutez :
	cd $HOME\Documents
	git clone https://github.com/elikyatech-DevTeam/elikya-vitrine.git
	cd elikya-vitrine
	code .

TRAVAIL QUOTIDIEN
Avant de commencer, récupérez les dernières modifications et créez votre branche de travail :
	git switch main
	git pull origin main
	git switch -c feature/description-courte

Remplacez feature/description-courte par un nom simple, par exemple feature/page-contact. Travaillez et testez vos changements, puis vérifiez-les et envoyez-les :
	git status
	git add .
	git commit -m "Décrire brièvement la modification"
	git push -u origin feature/description-courte

Sur GitHub, ouvrez une Pull Request de votre branche vers main, décrivez les changements et demandez une relecture. Après validation et fusion, reprenez le travail ainsi :
	git switch main
	git pull origin main

BONNES PRATIQUES
- Ne travaillez pas directement sur main : une branche par tâche ou correction.
- Avant de modifier des fichiers, synchronisez main et créez votre branche.
- Faites des changements ciblés, testez le site dans un navigateur et écrivez des messages de commit clairs.
- Relisez git status avant git add . ; ne publiez jamais de mot de passe, clé ou donnée privée.
- En cas de conflit, ne supprimez pas les changements d'un autre : demandez de l'aide si nécessaire.
