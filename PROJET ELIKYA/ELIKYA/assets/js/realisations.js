(() => {
  const host = document.getElementById("local-reviews");
  if (!host) return;

  // Je ne garde pas les avis sur l’appareil : le visiteur choisit lui-même WhatsApp ou son e-mail.
  const info = document.createElement("p");
  info.className = "review-empty";
  info.textContent = "Votre retour nous aide à améliorer nos outils. Aucun avis n’est publié automatiquement.";
  const button = document.createElement("button");
  button.className = "btn btn-primary";
  button.type = "button";
  button.textContent = "Envoyer mon avis";
  button.addEventListener("click", () => window.ELIKYA_FEEDBACK?.openForm("Site vitrine ELIKYA"));
  host.replaceChildren(info, button);
})();
