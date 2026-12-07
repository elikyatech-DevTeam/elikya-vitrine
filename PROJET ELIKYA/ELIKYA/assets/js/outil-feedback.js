(() => {
  // Les outils autonomes ne chargent pas app.js ; je garde donc leur numéro configuré en secours.
  const WHATSAPP_NUMBER = window.ELIKYA_FEEDBACK_WHATSAPP || "243987937181";
  const EMAIL_ADDRESS = window.ELIKYA_FEEDBACK_EMAIL || "elikyatech00@gmail.com";
  const toolName = (document.title.split("—")[0] || "Outil ELIKYA").trim();
  let dialogNode = null;
  let launcherNode = null;
  let activeTool = toolName;

  // Je partage le même formulaire entre les cinq outils et la page Nos réalisations.
  const styles = document.createElement("style");
  styles.textContent = `
    .site-return-links{display:flex;align-items:center;justify-content:flex-end;gap:8px;flex-wrap:wrap;margin-left:auto}
    .site-return-links a,.site-return-link{display:inline-flex;align-items:center;justify-content:center;padding:7px 11px;border:1px solid #393347;border-radius:9px;background:#171522;color:#e5ddff;text-decoration:none;font:600 12px/1.3 system-ui,sans-serif;white-space:nowrap}
    .site-return-links a:hover,.site-return-link:hover{border-color:#8b5cf6;color:#fff}
    body.light .site-return-links a,body.light .site-return-link,[data-theme="light"] .site-return-links a,[data-theme="light"] .site-return-link{border-color:#ddd4eb;background:#fff;color:#4c268e}
    .tool-ready-badge{display:inline-flex;padding:5px 9px;border:1px solid #8b5cf660;border-radius:999px;background:#8b5cf61a;color:#c4b5fd;font:700 11px/1.2 system-ui,sans-serif}
    body.light .tool-ready-badge,[data-theme="light"] .tool-ready-badge{border-color:#c4b5fd;background:#f0eaff;color:#5b21b6}
    .feedback-dialog button{border:1px solid #8b5cf6;border-radius:9px;padding:9px 12px;background:#a78bfa;color:#100b1b;font:750 12px system-ui,sans-serif;cursor:pointer}
    .feedback-dialog button.secondary{border-color:#393347;background:#171522;color:#ddd6ed}.feedback-dialog button:hover{filter:brightness(1.12)}
    .feedback-launcher{display:flex;width:max-content;max-width:100%;margin:16px 0 16px auto;border:1px solid #8b5cf6;border-radius:999px;padding:8px 12px;background:#a78bfa;color:#100b1b;box-shadow:0 8px 24px #0006;font:700 12px system-ui,sans-serif;cursor:pointer}
    .feedback-dialog{width:min(500px,calc(100vw - 28px));max-width:500px;max-height:min(90vh,760px);overflow:auto;border:1px solid #49366f;border-radius:18px;padding:0;background:#12111b;color:#fff;box-shadow:0 24px 70px #000b;font:14px/1.5 system-ui,sans-serif}
    .feedback-dialog::backdrop{background:#05040acc;backdrop-filter:blur(3px)}.feedback-dialog form{display:grid;gap:13px;padding:22px}.feedback-dialog h2{margin:0;font-size:1.35rem}.feedback-dialog p{margin:0;color:#c4c0cf}.feedback-dialog label{display:grid;gap:6px;color:#e4deef;font-weight:650}.feedback-dialog input[type=text],.feedback-dialog input[type=email],.feedback-dialog textarea{width:100%;border:1px solid #393347;border-radius:9px;padding:10px;background:#09090f;color:#fff;font:inherit}.feedback-dialog textarea{min-height:110px;resize:vertical}.feedback-stars{display:flex;align-items:center;gap:5px}.feedback-star{border:0!important;background:transparent!important;color:#6b6677!important;padding:2px!important;font-size:2rem!important;line-height:1;cursor:pointer}.feedback-star[aria-pressed=true],.feedback-star.is-highlighted{color:#facc15!important}.feedback-star:focus-visible{outline:2px solid #c4b5fd!important;outline-offset:3px}.feedback-rating-help,.feedback-rating-value{font-size:.82rem!important;color:#aaa4b8!important}.feedback-actions{display:flex;justify-content:flex-end;gap:9px;flex-wrap:wrap;margin-top:3px}.feedback-actions button{min-height:40px}.feedback-status{min-height:1.4em;color:#c4b5fd!important;font-size:.82rem}.feedback-honeypot{position:absolute!important;left:-10000px!important;width:1px!important;height:1px!important;overflow:hidden!important;clip-path:inset(50%)!important;white-space:nowrap!important}
    @keyframes elikyaFeedbackIn{from{opacity:0;transform:translateY(8px)}to{opacity:1;transform:none}}
    @media(max-width:600px){.site-return-links{gap:5px}.site-return-links a,.site-return-link{padding:6px 8px;font-size:11px}.feedback-launcher{margin:12px 0 12px auto;padding:8px 10px}.feedback-dialog form{padding:18px}.feedback-actions{display:grid;grid-template-columns:1fr}.feedback-actions button{width:100%}}
  `;
  document.head.append(styles);

  function showLauncher() {
    if (document.body.dataset.page === "realisations" || launcherNode) return;
    launcherNode = document.createElement("button");
    launcherNode.type = "button";
    launcherNode.className = "feedback-launcher";
    launcherNode.textContent = "Donner votre avis";
    launcherNode.addEventListener("click", () => openForm(toolName));
    const host = document.querySelector("main") || document.body;
    const footer = host.querySelector("footer");
    host.insertBefore(launcherNode, footer);
  }

  function buildDialog() {
    dialogNode = document.createElement("dialog");
    dialogNode.className = "feedback-dialog";
    dialogNode.setAttribute("aria-labelledby", "feedback-title");
    dialogNode.innerHTML = `
      <form novalidate>
        <h2 id="feedback-title">Avis sur nos outils</h2>
        <p class="feedback-intro">Votre retour aide l’équipe ELIKYA à améliorer ses outils. Choisissez une note et décrivez votre expérience.</p>
        <fieldset class="feedback-rating-field" style="border:0;padding:0;margin:0">
          <legend style="color:#e4deef;font-weight:650;margin-bottom:6px">Votre note <span aria-hidden="true">*</span></legend>
          <div class="feedback-stars" role="radiogroup" aria-label="Note de 1 à 5 étoiles">
            ${[1, 2, 3, 4, 5].map(value => `<button class="feedback-star" type="button" role="radio" aria-checked="false" aria-label="${value} étoile${value > 1 ? "s" : ""}" title="${value} étoile${value > 1 ? "s" : ""} : ${ratingLabel(value)}" data-rating="${value}">★</button>`).join("")}
          </div>
          <input type="hidden" name="rating" value="">
          <p class="feedback-rating-help">1 étoile = Mauvais · 5 étoiles = Excellent</p>
          <p class="feedback-rating-value" aria-live="polite">Sélectionnez une note. Survolez une étoile pour lire son explication.</p>
        </fieldset>
        <label for="feedback-comment">Détails de votre avis <span aria-hidden="true">*</span>
          <textarea id="feedback-comment" name="comment" required maxlength="1000" placeholder="Qu’avez-vous apprécié ? Que pouvons-nous améliorer ?"></textarea>
        </label>
        <label for="feedback-contact">Votre e-mail ou téléphone (facultatif)
          <input id="feedback-contact" name="contact" type="text" maxlength="120" autocomplete="email" placeholder="Pour que nous puissions vous répondre, si vous le souhaitez">
        </label>
        <div class="feedback-honeypot" aria-hidden="true"><label for="feedback-website">Ne pas remplir ce champ</label><input id="feedback-website" name="website" type="text" tabindex="-1" autocomplete="off"></div>
        <p class="feedback-status" aria-live="polite"></p>
        <div class="feedback-actions">
          <button class="secondary" type="button" data-feedback-cancel>Annuler</button>
          <button type="button" data-send="whatsapp">Envoyer par WhatsApp</button>
          <button type="button" data-send="email">Envoyer par e-mail</button>
        </div>
      </form>`;

    dialogNode.querySelectorAll("[data-rating]").forEach(star => {
      star.addEventListener("click", () => setRating(Number(star.dataset.rating)));
      star.addEventListener("mouseenter", () => highlightRating(Number(star.dataset.rating)));
      star.addEventListener("focus", () => highlightRating(Number(star.dataset.rating)));
    });
    dialogNode.querySelector(".feedback-stars").addEventListener("mouseleave", () => highlightRating(Number(dialogNode.querySelector('[name="rating"]').value)));
    dialogNode.querySelector("[data-feedback-cancel]").addEventListener("click", () => dialogNode.close());
    dialogNode.querySelectorAll("[data-send]").forEach(button => button.addEventListener("click", () => sendReview(button.dataset.send)));
    dialogNode.addEventListener("click", event => {
      if (event.target === dialogNode) dialogNode.close();
    });
    dialogNode.addEventListener("close", showLauncher);
    dialogNode.addEventListener("keydown", event => {
      if (!event.target.matches("[data-rating]")) return;
      if (event.key === "ArrowRight" || event.key === "ArrowLeft") {
        event.preventDefault();
        const current = Number(dialogNode.querySelector('[name="rating"]').value) || 1;
        const delta = event.key === "ArrowRight" ? 1 : -1;
        const next = Math.max(1, Math.min(5, current + delta));
        setRating(next);
        dialogNode.querySelector(`[data-rating="${next}"]`).focus();
      }
    });
    document.body.append(dialogNode);
  }

  function ratingLabel(rating) {
    return ["", "Mauvais", "Insuffisant", "Moyen", "Très bien", "Excellent"][rating] || "";
  }

  function setRating(rating) {
    const form = dialogNode.querySelector("form");
    form.elements.rating.value = String(rating);
    form.querySelectorAll("[data-rating]").forEach(star => {
      const value = Number(star.dataset.rating);
      star.setAttribute("aria-checked", String(value === rating));
      star.classList.toggle("is-highlighted", value <= rating);
    });
    form.querySelector(".feedback-rating-value").textContent = `${rating} étoile${rating > 1 ? "s" : ""} — ${ratingLabel(rating)}.`;
    form.querySelector(".feedback-status").textContent = "";
  }

  function highlightRating(rating) {
    dialogNode.querySelectorAll("[data-rating]").forEach(star => {
      star.classList.toggle("is-highlighted", Number(star.dataset.rating) <= rating);
    });
  }

  function openForm(context = toolName) {
    activeTool = String(context || toolName).slice(0, 100);
    if (!dialogNode) buildDialog();
    launcherNode?.remove();
    launcherNode = null;
    const form = dialogNode.querySelector("form");
    form.reset();
    form.querySelectorAll("[data-rating]").forEach(star => {
      star.setAttribute("aria-checked", "false");
      star.classList.remove("is-highlighted");
    });
    form.querySelector(".feedback-rating-value").textContent = "Sélectionnez une note. Survolez une étoile pour lire son explication.";
    form.querySelector(".feedback-status").textContent = "";
    dialogNode.showModal();
    dialogNode.querySelector("[data-rating=\"5\"]").focus();
  }

  function sendReview(channel) {
    // Je ne sauvegarde ni ne publie l’avis : je prépare un lien externe et laisse l’utilisateur
    // vérifier puis confirmer lui-même l’envoi dans WhatsApp ou son application e-mail.
    const form = dialogNode.querySelector("form");
    const rating = Number(form.elements.rating.value);
    const comment = form.elements.comment.value.trim();
    const contact = form.elements.contact.value.trim();
    if (form.elements.website.value.trim()) {
      dialogNode.close();
      return;
    }
    if (!Number.isInteger(rating) || rating < 1 || rating > 5) {
      form.querySelector(".feedback-status").textContent = "Choisissez une note de 1 à 5 étoiles avant l’envoi.";
      form.querySelector("[data-rating=\"5\"]").focus();
      return;
    }
    if (!comment) {
      form.querySelector(".feedback-status").textContent = "Ajoutez les détails de votre avis avant l’envoi.";
      form.elements.comment.focus();
      return;
    }
    const message = [
      "Bonjour ELIKYA, je souhaite donner mon avis.",
      `Outil concerné : ${activeTool}`,
      `Note : ${rating}/5 — ${ratingLabel(rating)}`,
      `Détails : ${comment}`,
      contact ? `Contact facultatif : ${contact}` : "Contact : non renseigné"
    ].join("\n");
    if (channel === "whatsapp") {
      if (!WHATSAPP_NUMBER.trim()) {
        form.querySelector(".feedback-status").textContent = "L’envoi WhatsApp n’est pas configuré. Choisissez l’envoi par e-mail.";
        return;
      }
      window.open(`https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(message)}`, "_blank", "noopener,noreferrer");
      form.querySelector(".feedback-status").textContent = "WhatsApp s’ouvre avec votre avis. Vérifiez le message puis confirmez son envoi dans WhatsApp.";
      return;
    }
    if (channel === "email") {
      window.location.href = `mailto:${EMAIL_ADDRESS}?subject=${encodeURIComponent(`Avis ELIKYA — ${activeTool}`)}&body=${encodeURIComponent(message)}`;
      form.querySelector(".feedback-status").textContent = "Votre application e-mail va s’ouvrir avec votre avis. Vérifiez le message puis confirmez son envoi.";
    }
  }

  // Le formulaire reste à la demande : un bouton compact remplace l’invitation intrusive.
  if (document.body.dataset.page !== "realisations") requestAnimationFrame(showLauncher);
  window.ELIKYA_FEEDBACK = { openForm, showPrompt: showLauncher, completed: () => {} };
})();
