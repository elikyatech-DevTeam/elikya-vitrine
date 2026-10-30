ELIKYA CALCUL — GUIDE D'INSTALLATION
====================================

CONTENU
- index.html : structure de l'application
- style.css  : identité visuelle et responsive design
- app.js     : calculs, analyseur mathématique, conversions et stockage
- assets/logo.svg : logo vectoriel ELIKYA

OUVRIR SANS SERVEUR
1. Décompressez ELIKYA_CALCUL.zip.
2. Ouvrez le dossier ELIKYA_CALCUL.
3. Double-cliquez sur index.html (ou ouvrez-le avec Chrome, Firefox ou Edge).
Les fonctions de calcul, les conversions et l'historique local fonctionnent sans backend.
La copie/lecture du presse-papiers peut être limitée par le navigateur en ouverture file://.

AVEC VISUAL STUDIO CODE ET LIVE SERVER
1. Ouvrez Visual Studio Code.
2. Fichier > Ouvrir le dossier > sélectionnez ELIKYA_CALCUL.
3. Installez l'extension « Live Server » si elle n'est pas déjà installée.
4. Faites un clic droit sur index.html puis « Open with Live Server ».
5. Le navigateur ouvrira une adresse locale (généralement http://127.0.0.1:5500).

UTILISATION
- La navigation latérale permet d'accéder aux différents modules.
- Calculatrice standard/scientifique : boutons ou clavier physique. Entrée calcule, Échap efface.
- Scientifique : sélectionnez DEG ou RAD avant les fonctions trigonométriques.
- Calculs quotidiens : renseignez les champs puis lancez le calcul.
- Convertisseur : choisissez une catégorie, les unités et saisissez la valeur. Le résultat se met à jour automatiquement.
- Finance : tous les taux et durées sont saisis par l'utilisateur.
- Historique : les calculs de la calculatrice sont conservés dans localStorage.
- Thème : le bouton en bas du menu bascule entre clair et sombre.

PRÉCISION ET LIMITES
- Les expressions sont analysées par un tokenizer et un algorithme RPN ; eval() et Function() ne sont pas utilisés.
- Les résultats numériques sont calculés avec le type Number JavaScript (IEEE-754), puis arrondis à 12 chiffres significatifs pour l'affichage. Pour la comptabilité réglementaire, utilisez un logiciel financier spécialisé et appliquez les règles d'arrondi requises.
- Les intérêts, l'épargne et les mensualités sont des modèles mathématiques estimatifs, hors frais, taxes, assurance et conditions contractuelles.
- Les conversions de température sont prises en charge séparément des conversions à facteur.
- Le change de devises est manuel : aucun taux actuel n'est téléchargé ni inventé.
- Les données restent sur l'appareil dans le stockage local du navigateur. Effacer les données du site peut supprimer l'historique et le thème.

TESTS MANUELS CONSEILLÉS
- Standard : 8+7 = 15 ; 9/0 doit signaler une erreur.
- Scientifique : sqrt(81) = 9 ; 2^3 = 8 ; log(100) = 2 ; 5! = 120.
- Trigonométrie : sin(30) = 0,5 en DEG ; sin(pi/2) = 1 en RAD.
- Conversion : 1 km = 1000 m ; 0 °C = 32 °F.
- TVA : HT 100, taux 16 % donne TTC 116.
- Remise : 100 avec 15 % donne 85.
- Prêt : capital 1200, taux 0 %, durée 1 an donne 100 par mois.
- Historique : effectuer un calcul puis recharger la page.

ELIKYA — Solutions numériques
« La technologie au service de vos ambitions. »
