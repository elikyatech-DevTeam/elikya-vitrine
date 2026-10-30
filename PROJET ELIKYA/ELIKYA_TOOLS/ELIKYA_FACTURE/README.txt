ELIKYA FACTURE — VERSION 1.0
================================

1. EXTRACTION ET OUVERTURE
- Extrayez le dossier ELIKYA_FACTURE depuis le fichier ZIP.
- Ouvrez le dossier puis double-cliquez sur index.html.
- L'application fonctionne dans un navigateur moderne (Chrome, Edge, Firefox).
- Aucun serveur, compte utilisateur ou installation n'est obligatoire.

2. UTILISATION HORS LIGNE
L'interface et les fonctions principales fonctionnent localement. La feuille de style tente de charger les polices DM Sans et Manrope depuis Google Fonts ; si Internet est absent, le navigateur utilise une police de remplacement. Aucune API n'est utilisée.

3. CRÉER UNE FACTURE
- Configurez d'abord le nom et les coordonnées de votre entreprise dans Paramètres.
- Cliquez sur « Nouvelle facture ».
- Saisissez le client ou sélectionnez un client existant.
- Ajoutez des lignes, quantités, prix, remises et taxes.
- Les montants se recalculent automatiquement.
- Enregistrez le document. Un numéro est attribué automatiquement.

4. CRÉER UN DEVIS
- Cliquez sur « Nouveau devis ».
- Complétez les informations et les lignes.
- Définissez la date de validité.
- Enregistrez, puis consultez le document dans Factures & devis.
- Un devis accepté peut être converti en facture. Une seconde conversion est bloquée.

5. IMPRIMER / PDF
- Ouvrez le document avec le bouton « Voir ».
- Cliquez sur « Imprimer / PDF ».
- Dans la fenêtre d'impression du navigateur, choisissez « Enregistrer au format PDF ».
- Le document est mis en page pour le papier A4. Cette méthode native évite une bibliothèque PDF externe.
- L'impression/PDF nécessite un navigateur capable d'ouvrir une fenêtre d'impression. Autorisez les fenêtres surgissantes pour ce fichier si nécessaire.

6. PAIEMENTS
Dans la liste des documents, utilisez « + Paiement » sur une facture. Les paiements enregistrent le montant, la date, le mode, la référence et une note. Ils représentent une déclaration locale de l'utilisateur : l'application n'encaisse aucun argent et ne communique avec aucune banque ou Mobile Money.

7. SAUVEGARDER ET RESTAURER
- Ouvrez Paramètres > Sauvegarde & restauration.
- Cliquez sur « Exporter JSON » pour télécharger une copie complète.
- Pour restaurer, cliquez sur « Importer JSON » et sélectionnez une sauvegarde ELIKYA FACTURE valide.
- L'importation demande une confirmation et remplace les données actuellement présentes.

8. STOCKAGE ET LIMITES
- Les informations sont stockées dans LocalStorage du navigateur et sur cet appareil/profil de navigateur.
- Les données ne sont ni chiffrées, ni synchronisées dans le cloud, ni protégées par un compte.
- Effacer les données du navigateur, changer de navigateur ou de profil peut faire perdre les documents.
- Exportez régulièrement une sauvegarde JSON et conservez-la dans un endroit sûr.
- Le stockage local peut être limité ; un logo trop volumineux ou un grand nombre de documents peut saturer l'espace.
- Il s'agit d'une application locale monoposte. Elle ne remplace pas un logiciel comptable certifié et ne vérifie pas les obligations fiscales locales.
- Les montants sont calculés dans la devise choisie. Aucune conversion monétaire automatique n'est effectuée.
- Les documents finalisés conservent une copie des informations client et des lignes. Une modification ultérieure du catalogue n'altère pas les anciennes lignes.

9. FICHIERS
index.html       Structure de l'application
style.css        Identité visuelle ELIKYA et mise en page responsive
app.js           Logique métier, calculs, sauvegarde et interactions
assets/logo.svg  Logo vectoriel ELIKYA

ELIKYA — SOLUTIONS NUMÉRIQUES
