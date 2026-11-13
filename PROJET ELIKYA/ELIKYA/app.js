/* ELIKYA — Configuration centrale et interactions du site.
   PERSONNALISATION : modifiez les valeurs ci-dessous une seule fois. */
const ELIKYA_CONFIG = {
  brand: "ELIKYA",
  // Remplacez les chaînes vides par les coordonnées officielles.
  whatsapp: "243987937181", // Exemple : 243XXXXXXXXX (sans +, espace ni tiret)
  phone: "+243 987 937 181",
  email: "elikyatech00@gmail.com",
  location: "RDC, Goma, Q.Murara, AV Du palmier, N°007",
  // Renseignez ici les profils officiels. Une URL vide affiche « lien indisponible ».
  socials: {
    facebook: "",
    instagram: "",
    linkedin: "",
    tiktok: "",
    github: "https://github.com/elikyatech-DevTeam/"
  },
  // Destinations des cinq outils ELIKYA prêts à l’emploi.
  // Ces chemins sont relatifs à la page /pages/outils.html.
  tools: {
    qr: "../tools/qr/index.html",
    carte: "../tools/carte/index.html",
    cv: "../tools/cv/index.html",
    calcul: "../tools/calcul/index.html",
    facture: "../tools/facture/index.html"
  }
};
// Je réutilise ces coordonnées dans le formulaire d’avis partagé pour éviter une seconde configuration divergente.
window.ELIKYA_FEEDBACK_EMAIL = ELIKYA_CONFIG.email;
window.ELIKYA_FEEDBACK_WHATSAPP = ELIKYA_CONFIG.whatsapp;

(() => {
  const page = document.body.dataset.page || "home";
  const inPages = location.pathname.includes("/pages/");
  const base = inPages ? "../" : "";
  const pageBase = inPages ? "" : "pages/";
  const navItems = [
    ["Accueil", `${base}index.html`, "home"],
    ["Nos solutions", `${pageBase}solutions.html`, "solutions"],
    ["Nos outils", `${pageBase}outils.html`, "tools"],
    ["Nos réalisations", `${pageBase}realisations.html`, "realisations"],
    ["À propos", `${pageBase}apropos.html`, "about"],
    ["Contact", `${pageBase}contact.html`, "contact"]
  ];
  // Je garde cette liste comme source unique pour les deux menus et pour Google Translate.
  // Je conserve les codes compatibles avec le widget et place les langues dans mon ordre de priorité.
  const languages = [
    { code: "fr", label: "Français" },
    { code: "ln", label: "Lingala" },
    { code: "sw", label: "Swahili" },
    { code: "en", label: "Anglais" },
    { code: "ar", label: "Arabe" },
    { code: "pt", label: "Portugais" },
    { code: "zh-CN", label: "Chinois mandarin" },
    { code: "hi", label: "Hindi" },
    { code: "es", label: "Espagnol" },
    { code: "bn", label: "Bengali" }
  ];
  const LANGUAGE_STORAGE_KEY = "elikya_site_language";
  const GOOGLE_TRANSLATE_CONTAINER_ID = "google_translate_element";
  let googleTranslatePromise = null;
  let activeLanguage = "fr";

  // Je génère ici l'en-tête et le pied de page sur toutes les pages ; base/pageBase
  // me permettent de garder des liens valides depuis la racine comme depuis /pages/.
  const header = document.getElementById("site-header");
  if (header) {
    header.className = "site-header";
    header.innerHTML = `
      <div class="container nav-wrap">
        <a class="brand notranslate" translate="no" href="${base}index.html" aria-label="ELIKYA, accueil">
          <img src="${base}assets/logo/E_logo_04_dynamique.png" alt="">
          <span>ELIKYA<small>SOLUTIONS NUMÉRIQUES</small></span>
        </a>
        <button class="menu-toggle" type="button" aria-label="Ouvrir le menu" aria-expanded="false">☰</button>
        <nav class="nav-links" aria-label="Navigation principale">
          ${navItems.map(([label,url,key]) => `<a href="${url}" class="${page===key?"active":""}">${label}</a>`).join("")}
          <a class="nav-cta" href="${pageBase}contact.html">Demander un devis ↗</a>
          ${languageSwitcher("header", false)}
        </nav>
      </div>`;
    const toggle = header.querySelector(".menu-toggle");
    const nav = header.querySelector(".nav-links");
    toggle.addEventListener("click", () => {
      const opened = nav.classList.toggle("open");
      toggle.setAttribute("aria-expanded", String(opened));
      toggle.textContent = opened ? "✕" : "☰";
    });
    nav.querySelectorAll("a").forEach(a => a.addEventListener("click", () => {
      nav.classList.remove("open"); toggle.setAttribute("aria-expanded","false"); toggle.textContent="☰";
    }));
  }

  const footer = document.getElementById("site-footer");
  if (footer) {
    footer.className = "site-footer";
    const solutionLinks = [["ELIKYA EDU","solutions.html#edu"],["ELIKYA COMMERCE","solutions.html#commerce"],["ELIKYA ENTREPRISE","solutions.html#entreprise"],["ELIKYA EVENT","solutions.html#event"],["ELIKYA WEB","solutions.html#web"]];
    const contactLines = [
      ELIKYA_CONFIG.whatsapp ? `<a href="https://wa.me/${normalizedWhatsApp()}" target="_blank" rel="noopener noreferrer">WhatsApp</a>` : `<span>WhatsApp : à configurer</span>`,
      ELIKYA_CONFIG.email ? `<a href="mailto:${ELIKYA_CONFIG.email}">E-mail</a>` : `<span>E-mail : à configurer</span>`,
      ELIKYA_CONFIG.phone ? `<a href="tel:${normalizedPhone()}">Téléphone</a>` : `<span>Téléphone : à configurer</span>`
    ].join("");
    footer.innerHTML = `
      <div class="container">
        <div class="footer-grid">
          <div class="footer-brand"><a class="brand notranslate" translate="no" href="${base}index.html"><img src="${base}assets/logo/E_logo_04_dynamique.png" alt=""><span>ELIKYA<small>SOLUTIONS NUMÉRIQUES</small></span></a><p>Des outils numériques pratiques, des sites web professionnels et des solutions adaptées à vos ambitions.</p></div>
          <div class="footer-col"><h3>Navigation</h3>${navItems.map(([label,url])=>`<a href="${url}">${label}</a>`).join("")}</div>
          <div class="footer-col"><h3>Nos solutions</h3>${solutionLinks.map(([label,url])=>`<a href="${pageBase}${url}">${label}</a>`).join("")}</div>
          <div class="footer-col"><h3>Contact</h3>${contactLines}</div>
          <div class="footer-col footer-language"><h3>Langue</h3>${languageSwitcher("footer", false)}</div>
        </div>
        <div class="footer-bottom"><span>© ${new Date().getFullYear()} ELIKYA — Solutions numériques. Tous droits réservés.</span><div class="footer-legal"><a href="${pageBase}mentions-legales.html">Mentions légales</a><a href="${pageBase}confidentialite.html">Confidentialité</a></div></div>
      </div>`;
  }

  // Coordonnées : les valeurs non configurées restent clairement indiquées.
  document.querySelectorAll("[data-contact]").forEach(el => {
    const key = el.dataset.contact;
    const value = ELIKYA_CONFIG[key];
    if (!value) {
      el.textContent = "À compléter";
      return;
    }
    if (key === "whatsapp") {
      el.replaceChildren(contactLink(`https://wa.me/${normalizedWhatsApp()}`, value, true));
    } else if (key === "phone") {
      el.replaceChildren(contactLink(`tel:${normalizedPhone()}`, value));
    } else if (key === "email") {
      el.replaceChildren(contactLink(`mailto:${value}`, value));
    } else {
      el.textContent = value;
    }
  });
  // Je transforme les URL sociales vides en boutons informatifs plutôt qu'en liens cassés.
  const socialBox = document.querySelector("[data-social-links]");
  if (socialBox) {
    socialBox.innerHTML = Object.entries(ELIKYA_CONFIG.socials).map(([name, url]) => {
      const label = ({ facebook: "Facebook", instagram: "Instagram", linkedin: "LinkedIn", tiktok: "TikTok", github: "GitHub" })[name] || name;
      const unavailable = !url || !url.trim();
      const tooltip = unavailable ? `${label} — lien indisponible pour le moment` : label;
      const icon = socialIcon(name);
      return unavailable
        ? `<button class="social-link is-unavailable" type="button" data-network="${name}" data-label="${label}" title="${tooltip}" aria-label="${tooltip}" aria-describedby="social-status">${icon}</button>`
        : `<a class="social-link" data-network="${name}" href="${safeUrl(url)}" target="_blank" rel="noopener noreferrer" title="${tooltip}" aria-label="${label} (nouvel onglet)">${icon}</a>`;
    }).join("") + '<span class="social-feedback" id="social-status" role="status" aria-live="polite"></span>';
    socialBox.querySelectorAll(".is-unavailable").forEach(button => button.addEventListener("click", () => {
      document.getElementById("social-status").textContent = `${button.dataset.label} : lien indisponible pour le moment.`;
    }));
  }

  // Je synchronise les deux menus et restaure le choix enregistré après leur affichage.
  const savedLanguage = getSavedLanguage();
  updateLanguageSummary(savedLanguage || "fr");
  if (savedLanguage && savedLanguage !== "fr") {
    chooseLanguage(savedLanguage, { restore: true });
  }

  // Je crée le champ pays/téléphone dans le point de montage de Contact ; intl-tel-input
  // ajoute ensuite la recherche de pays, l'indicatif et la validation.
  const phoneHost = document.querySelector("[data-phone-input]");
  if (phoneHost) {
    phoneHost.innerHTML = '<input id="contact-phone" name="phone" type="tel" autocomplete="tel-national" inputmode="tel" aria-describedby="phone-help" placeholder="Votre numéro de téléphone">';
    loadPhoneSelector(phoneHost.querySelector("input"));
  }

  // Préremplit l'objet du formulaire depuis les boutons des pages Solutions.
  const params = new URLSearchParams(location.search);
  const subject = document.getElementById("contact-subject");
  if (subject && params.get("subject")) subject.value = params.get("subject");

  // Je garde le message dans le navigateur jusqu'au choix explicite de WhatsApp ou de l'e-mail.
  // J'utilise un honeypot et un délai contre les robots simples, sans prétendre remplacer un backend.
  const form = document.getElementById("contact-form");
  if (form) {
    const formOpenedAt = Date.now();
    form.addEventListener("submit", async event => {
      event.preventDefault();
      const feedback = document.getElementById("form-feedback");
      const data = new FormData(form);
      // Honeypot anti-bot : un humain ne voit ni ne remplit ce champ.
      if (String(data.get("website") || "").trim()) {
        feedback.textContent = "Votre demande n’a pas pu être préparée. Veuillez réessayer.";
        feedback.className = "form-feedback error";
        return;
      }
      if (Date.now() - formOpenedAt < 1200) {
        feedback.textContent = "Veuillez vérifier les champs avant de réessayer.";
        feedback.className = "form-feedback error";
        return;
      }
      // Ouvrir la fenêtre pendant le geste utilisateur évite le blocage après l'attente de validation du téléphone.
      const whatsappWindow = ELIKYA_CONFIG.whatsapp.trim() ? window.open("about:blank", "_blank") : null;
      if (whatsappWindow) whatsappWindow.opener = null;
      let senderPhone = data.get("phone") || "Non renseigné";
      if (!phoneInstance && data.get("phone") && !String(data.get("phone")).trim().startsWith("+")) {
        feedback.textContent = "Le sélecteur de pays est indisponible. Ajoutez l’indicatif international, par exemple +243.";
        feedback.className = "form-feedback error";
        if (whatsappWindow) whatsappWindow.close();
        document.getElementById("contact-phone").focus();
        return;
      }
      if (phoneInstance && data.get("phone")) {
        try {
          await phoneInstance.promise;
          if (!phoneInstance.isValidNumber()) {
            feedback.textContent = "Vérifiez le numéro ou son indicatif de pays.";
            feedback.className = "form-feedback error";
            if (whatsappWindow) whatsappWindow.close();
            document.getElementById("contact-phone").focus();
            return;
          }
          senderPhone = phoneInstance.getNumber();
        } catch {
          const country = phoneInstance.getSelectedCountry();
          const nationalNumber = String(data.get("phone")).replace(/\D/g, "").replace(/^0+/, "");
          senderPhone = String(data.get("phone")).trim().startsWith("+")
            ? String(data.get("phone")).trim()
            : country ? `+${country.dialCode}${nationalNumber}` : data.get("phone");
        }
      }
      const lines = [
        "Bonjour ELIKYA, je souhaite vous contacter.",
        `Nom : ${data.get("name")}`,
        `E-mail : ${data.get("email") || "Non renseigné"}`,
        `Téléphone : ${senderPhone}`,
        `Objet : ${data.get("subject")}`,
        `Solution : ${data.get("type") || "Non précisée"}`,
        `Budget indicatif : ${data.get("budget") || "Non précisé"}`,
        `Projet : ${data.get("message")}`
      ];
      const message = lines.join("\n");
      if (ELIKYA_CONFIG.whatsapp.trim()) {
        const whatsappUrl = `https://wa.me/${normalizedWhatsApp()}?text=${encodeURIComponent(message)}`;
        if (whatsappWindow && !whatsappWindow.closed) {
          whatsappWindow.location.replace(whatsappUrl);
          feedback.textContent = "WhatsApp est ouvert sur la conversation ELIKYA. Vérifiez le message puis appuyez sur Envoyer.";
        } else {
          feedback.replaceChildren(document.createTextNode("La fenêtre a été bloquée. Ouvrez la conversation ELIKYA, vérifiez le message puis appuyez sur Envoyer : "));
          const whatsappLink = document.createElement("a");
          whatsappLink.href = whatsappUrl;
          whatsappLink.target = "_blank";
          whatsappLink.rel = "noopener noreferrer";
          whatsappLink.textContent = "Ouvrir WhatsApp";
          feedback.append(whatsappLink);
        }
        if (ELIKYA_CONFIG.email.trim()) {
          feedback.append(document.createTextNode(" · "));
          const emailLink = document.createElement("a");
          emailLink.href = `mailto:${ELIKYA_CONFIG.email}?subject=${encodeURIComponent(data.get("subject"))}&body=${encodeURIComponent(message)}`;
          emailLink.textContent = "ou envoyer par e-mail";
          feedback.append(emailLink);
        }
        feedback.className = "form-feedback success";
      } else if (ELIKYA_CONFIG.email.trim()) {
        feedback.replaceChildren(document.createTextNode("Votre message est prêt : "));
        const emailLink = document.createElement("a");
        emailLink.href = `mailto:${ELIKYA_CONFIG.email}?subject=${encodeURIComponent(data.get("subject"))}&body=${encodeURIComponent(message)}`;
        emailLink.textContent = "ouvrir votre application e-mail";
        feedback.append(emailLink);
        feedback.className = "form-feedback success";
      } else {
        feedback.textContent = "Envoi indisponible : configurez d'abord le numéro WhatsApp ou l'adresse e-mail dans app.js.";
        feedback.className = "form-feedback error";
      }
    });
  }

  // Je renseigne les destinations depuis une configuration centrale pour les cartes des outils.
  document.querySelectorAll("[data-tool]").forEach(button => {
    const key = button.dataset.tool;
    const destination = ELIKYA_CONFIG.tools[key];
    if (destination && destination.trim()) {
      if (button instanceof HTMLAnchorElement) {
        button.href = destination;
      } else {
        button.disabled = false;
        button.addEventListener("click", () => { window.location.href = destination; });
      }
      button.textContent = "Utiliser l’outil ↗";
    }
  });

  // Animations discrètes au défilement, avec fallback sans IntersectionObserver.
  const revealTargets = document.querySelectorAll(".benefit-card,.preview-card,.solution-detail,.tool-card,.team-card,.mission-card,.values-grid div,.cta-band");
  revealTargets.forEach(el => el.classList.add("reveal"));
  if ("IntersectionObserver" in window) {
    const observer = new IntersectionObserver(entries => entries.forEach(entry => {
      if (entry.isIntersecting) { entry.target.classList.add("visible"); observer.unobserve(entry.target); }
    }), {threshold: .12});
    revealTargets.forEach(el => observer.observe(el));
  } else revealTargets.forEach(el => el.classList.add("visible"));

  // Bouton de retour en haut, créé automatiquement.
  const topButton = document.createElement("button");
  topButton.className = "back-top"; topButton.type = "button"; topButton.textContent = "↑";
  topButton.setAttribute("aria-label","Retour en haut");
  Object.assign(topButton.style,{position:"fixed",right:"20px",bottom:"20px",width:"43px",height:"43px",borderRadius:"13px",border:"1px solid #49366F",background:"#171522",color:"#C4B5FD",fontSize:"1.3rem",cursor:"pointer",zIndex:"30",opacity:"0",pointerEvents:"none",transition:"opacity .2s"});
  document.body.appendChild(topButton);
  window.addEventListener("scroll",()=>{const show=window.scrollY>450;topButton.style.opacity=show?"1":"0";topButton.style.pointerEvents=show?"auto":"none";},{passive:true});
  topButton.addEventListener("click",()=>window.scrollTo({top:0,behavior:"smooth"}));

  function safeUrl(url) {
    try { const parsed = new URL(url); return parsed.protocol === "https:" ? parsed.href : "#"; }
    catch { return "#"; }
  }

  let phoneInstance = null;
  function normalizedWhatsApp() { return String(ELIKYA_CONFIG.whatsapp || "").replace(/\D/g, ""); }
  function normalizedPhone() { return String(ELIKYA_CONFIG.phone || "").replace(/[^\d+]/g, ""); }
  function contactLink(href, text, external = false) {
    const link = document.createElement("a");
    link.href = href;
    link.textContent = text;
    if (external) { link.target = "_blank"; link.rel = "noopener noreferrer"; }
    return link;
  }

  function socialIcon(name) {
    const paths = {
      facebook: '<path d="M13.5 21v-8h2.7l.4-3h-3.1V8.1c0-.9.3-1.5 1.6-1.5h1.7V3.9c-.3 0-1.4-.1-2.6-.1-2.6 0-4.3 1.6-4.3 4.5V10H7v3h2.9v8h3.6z"/>',
      instagram: '<rect x="3" y="3" width="18" height="18" rx="5"/><circle cx="12" cy="12" r="4"/><circle cx="17.5" cy="6.8" r=".8" class="icon-fill"/>',
      linkedin: '<path d="M5.2 8.5a2 2 0 1 0 0-4 2 2 0 0 0 0 4ZM3.5 10h3.4v10H3.5zM9 10h3.3v1.4h.1a3.6 3.6 0 0 1 3.2-1.7c3.4 0 4 2.2 4 5V20h-3.4v-4.7c0-1.1 0-2.6-1.6-2.6s-1.9 1.2-1.9 2.5V20H9z"/>',
      tiktok: '<path d="M16.6 3c.3 2.1 1.5 3.4 3.4 3.6v3.2a8.6 8.6 0 0 1-3.4-.9v6.2a6.2 6.2 0 1 1-6.2-6.2c.4 0 .8 0 1.2.1v3.4a2.8 2.8 0 1 0 1.7 2.6V3z"/>',
      github: '<path d="M12 .8a11.2 11.2 0 0 0-3.5 21.8c.6.1.8-.2.8-.6v-2.1c-3.2.7-3.9-1.3-3.9-1.3-.5-1.3-1.3-1.7-1.3-1.7-1-.7.1-.7.1-.7 1.1.1 1.7 1.2 1.7 1.2 1 1.7 2.5 1.2 3.1.9.1-.7.4-1.2.7-1.5-2.5-.3-5.1-1.2-5.1-5.5 0-1.2.4-2.2 1.2-3-.1-.3-.5-1.5.1-3 0 0 1-.3 3.1 1.2a10.7 10.7 0 0 1 5.6 0c2.1-1.5 3.1-1.2 3.1-1.2.6 1.5.2 2.7.1 3 .8.8 1.2 1.8 1.2 3 0 4.3-2.6 5.2-5.1 5.5.4.3.8 1 .8 2v3c0 .4.2.7.8.6A11.2 11.2 0 0 0 12 .8z"/>'
    };
    return `<svg viewBox="0 0 24 24" aria-hidden="true" focusable="false">${paths[name] || ""}</svg>`;
  }

  // Je génère le même sélecteur accessible aux deux emplacements et rends aria-controls unique avec id.
  // J'utilise un menu HTML personnalisé pour afficher mes drapeaux SVG, contrairement au select natif.
  function languageSwitcher(id, withLabel) {
    const options = languages.map(language => `<button class="language-option" type="button" role="option" data-language-option="${language.code}" aria-selected="false">${languageFlagSvg(language.code)}<span>${language.label}</span></button>`).join("");
    return `${withLabel ? '<span class="language-label">Langue</span>' : ""}<div class="language-control notranslate" translate="no"><button class="language-trigger" type="button" data-language-trigger aria-haspopup="listbox" aria-expanded="false" aria-controls="language-menu-${id}" aria-label="Choisir la langue du site"><span class="language-current" data-language-summary aria-hidden="true">${languageFlagSvg("fr")}<b>FR</b></span><svg class="language-chevron" viewBox="0 0 12 8" aria-hidden="true"><path d="m1 1 5 5 5-5"/></svg></button><div class="language-menu" id="language-menu-${id}" data-language-menu role="listbox" aria-label="Langues disponibles" hidden>${options}</div><span class="language-unavailable-tooltip" data-language-tooltip role="tooltip" hidden></span></div><span class="language-status sr-only" data-language-status role="status" aria-live="polite"></span>`;
  }

  function updateLanguageSummary(code) {
    const language = languages.find(item => item.code === code) || languages[0];
    document.querySelectorAll("[data-language-trigger]").forEach(trigger => {
      const summary = trigger.querySelector("[data-language-summary]");
      if (summary) summary.innerHTML = `${languageFlagSvg(language.code)}<b>${language.code.toUpperCase()}</b>`;
      trigger.setAttribute("aria-label", `Langue actuelle : ${language.label}. Choisir une langue`);
      trigger.parentElement.setAttribute("data-current-language", language.label);
      trigger.parentElement.querySelectorAll("[data-language-option]").forEach(option => {
        option.setAttribute("aria-selected", String(option.dataset.languageOption === language.code));
      });
    });
  }

  // Je gère le clavier du listbox : flèches, Home/End, Échap, clic extérieur et restitution du focus.
  function bindLanguageMenus() {
    document.querySelectorAll("[data-language-trigger]").forEach(trigger => {
      trigger.addEventListener("click", () => toggleLanguageMenu(trigger));
    });
    document.querySelectorAll("[data-language-option]").forEach(option => {
      option.addEventListener("click", () => {
        closeLanguageMenus(true);
        chooseLanguage(option.dataset.languageOption);
      });
      option.addEventListener("keydown", event => {
        const options = [...option.closest("[data-language-menu]").querySelectorAll("[data-language-option]")];
        const index = options.indexOf(option);
        if (event.key === "ArrowDown" || event.key === "ArrowUp") {
          event.preventDefault();
          options[(index + (event.key === "ArrowDown" ? 1 : -1) + options.length) % options.length].focus();
        } else if (event.key === "Home" || event.key === "End") {
          event.preventDefault();
          options[event.key === "Home" ? 0 : options.length - 1].focus();
        }
      });
    });
    document.querySelectorAll("[data-language-menu]").forEach(menu => {
      menu.addEventListener("focusout", () => requestAnimationFrame(() => {
        if (!menu.contains(document.activeElement)) closeLanguageMenus();
      }));
    });
  }

  function toggleLanguageMenu(trigger) {
    const menu = trigger.parentElement.querySelector("[data-language-menu]");
    const open = menu.hidden;
    closeLanguageMenus();
    menu.hidden = !open;
    trigger.setAttribute("aria-expanded", String(open));
    if (open) menu.querySelector('[aria-selected="true"]')?.focus();
  }

  function closeLanguageMenus(returnFocus = false) {
    document.querySelectorAll("[data-language-menu]").forEach(menu => { menu.hidden = true; });
    document.querySelectorAll("[data-language-trigger]").forEach(trigger => {
      const wasOpen = trigger.getAttribute("aria-expanded") === "true";
      trigger.setAttribute("aria-expanded", "false");
      if (returnFocus && wasOpen) trigger.focus();
    });
  }

  bindLanguageMenus();
  document.addEventListener("click", event => {
    if (!event.target.closest(".language-control")) closeLanguageMenus();
  });
  document.addEventListener("keydown", event => {
    if (event.key === "Escape") closeLanguageMenus(true);
  });

  // Je dessine les drapeaux en SVG intégré pour ne dépendre d'aucun fichier ni police emoji externe.
  function languageFlagSvg(code) {
    const flags = {
      fr: '<rect width="10" height="20" fill="#1B3F8B"/><rect x="10" width="10" height="20" fill="#fff"/><rect x="20" width="10" height="20" fill="#ED2939"/>',
      en: '<rect width="30" height="20" fill="#17316B"/><path d="M0 0l30 20M30 0L0 20" stroke="#fff" stroke-width="5"/><path d="M0 0l30 20M30 0L0 20" stroke="#C8102E" stroke-width="2"/><path d="M15 0v20M0 10h30" stroke="#fff" stroke-width="7"/><path d="M15 0v20M0 10h30" stroke="#C8102E" stroke-width="3"/>',
      "zh-CN": '<rect width="30" height="20" fill="#DE2910"/><path d="m6 3 1 3h3l-2.5 1.8 1 3L6 9l-2.5 1.8 1-3L2 6h3z" fill="#FFDE00"/><circle cx="13" cy="4" r=".8" fill="#FFDE00"/><circle cx="16" cy="7" r=".8" fill="#FFDE00"/><circle cx="16" cy="11" r=".8" fill="#FFDE00"/><circle cx="13" cy="14" r=".8" fill="#FFDE00"/>',
      hi: '<rect width="30" height="6.67" fill="#FF9933"/><rect y="6.67" width="30" height="6.66" fill="#fff"/><rect y="13.33" width="30" height="6.67" fill="#138808"/><circle cx="15" cy="10" r="2.5" fill="none" stroke="#000080" stroke-width=".8"/><circle cx="15" cy="10" r=".5" fill="#000080"/>',
      es: '<rect width="30" height="5" fill="#AA151B"/><rect y="5" width="30" height="10" fill="#F1BF00"/><rect y="15" width="30" height="5" fill="#AA151B"/>',
      ar: '<rect width="30" height="20" fill="#006C35"/><path d="M7 12h16M8 14h12" stroke="#fff" stroke-width="1.2" stroke-linecap="round"/>',
      bn: '<rect width="30" height="20" fill="#006A4E"/><circle cx="13" cy="10" r="5" fill="#F42A41"/>',
      pt: '<rect width="12" height="20" fill="#006600"/><rect x="12" width="18" height="20" fill="#FF0000"/><circle cx="12" cy="10" r="3" fill="#FFCC00"/>',
      sw: '<rect width="30" height="20" fill="#1EB53A"/><path d="M-2 20 30 0" stroke="#FCD116" stroke-width="7"/><path d="M-2 20 30 0" stroke="#000" stroke-width="4"/><path d="M-2 20 30 0" stroke="#00A3DD" stroke-width="1.5"/>',
      ln: '<rect width="30" height="20" fill="#007FFF"/><path d="M0 17 26 3" stroke="#F7D618" stroke-width="4"/><path d="M0 17 26 3" stroke="#CE1021" stroke-width="2.3"/><path d="m5 3 1 2.5h2.5l-2 1.5.8 2.5L6 8l-2.3 1.5.8-2.5-2-1.5H5z" fill="#F7D618"/>'
    };
    const language = languages.find(item => item.code === code);
    return `<svg class="language-flag-svg" viewBox="0 0 30 20" role="img" aria-label="Drapeau ${language?.label || ""}" focusable="false">${flags[code] || flags.fr}</svg>`;
  }

  function chooseLanguage(code, options = {}) {
    const language = languages.find(item => item.code === code);
    if (!language) return;
    setLanguageStatus("");
    if (code === "fr") {
      const combo = document.querySelector(".goog-te-combo");
      const shouldReloadOriginal = activeLanguage !== "fr" || getSavedLanguage() !== "fr" || Boolean(combo?.value);
      activeLanguage = "fr";
      document.documentElement.lang = "fr";
      updateLanguageSummary("fr");
      try { localStorage.removeItem(LANGUAGE_STORAGE_KEY); } catch { /* stockage privé ou bloqué */ }
      setGoogleTranslateCookie("fr");
      if (shouldReloadOriginal) {
        // The legacy widget has no reliable public reset method; a clean reload without its cookie restores the source HTML.
        location.reload();
        return;
      }
      setLanguageStatus("La page est déjà affichée en français.");
      return;
    }
    updateLanguageSummary(code);
    setLanguageStatus(options.restore ? "Restauration de votre langue…" : "Chargement de Google Traduction…");
    loadGoogleTranslateWidget(language.code)
      .then(combo => {
        const supportedOption = [...combo.options].find(option => option.value.toLowerCase() === language.code.toLowerCase());
        if (!supportedOption) {
          updateLanguageSummary(activeLanguage);
          showLanguageUnavailable(`Google Traduction ne propose pas ${language.label} pour ce site.`);
          return;
        }
        combo.value = supportedOption.value;
        combo.dispatchEvent(new Event("change", { bubbles: true }));
        activeLanguage = language.code;
        document.documentElement.lang = language.code;
        updateLanguageSummary(activeLanguage);
        saveLanguage(activeLanguage);
        setGoogleTranslateCookie(activeLanguage);
        setLanguageStatus("");
      })
      .catch(() => {
        updateLanguageSummary(activeLanguage);
        showLanguageUnavailable("La traduction Google est temporairement indisponible. Réessayez plus tard.");
      });
  }

  function loadGoogleTranslateWidget(requestedLanguageCode) {
    // Google injecte lui-même sa liste de langues de façon asynchrone : je partage une seule promesse
    // entre les clics, observe l'arrivée du sélecteur, puis impose un délai maximal pour libérer l'interface.
    const existingCombo = document.querySelector(".goog-te-combo");
    if (existingCombo?.options.length) return Promise.resolve(existingCombo);
    if (googleTranslatePromise) return googleTranslatePromise;
    googleTranslatePromise = new Promise((resolve, reject) => {
      let timeoutId;
      let optionsStableTimer;
      let observer;
      let script;
      let finished = false;
      const finish = (error, combo) => {
        if (finished) return;
        finished = true;
        clearTimeout(timeoutId);
        clearTimeout(optionsStableTimer);
        observer?.disconnect();
        if (error) {
          script?.remove();
          reject(error);
        }
        else resolve(combo);
      };
      const findCombo = () => {
        const combo = document.querySelector(".goog-te-combo");
        if (!combo) return;
        const requestedOption = [...combo.options].some(option => option.value.toLowerCase() === requestedLanguageCode.toLowerCase());
        if (requestedOption) {
          finish(null, combo);
          return;
        }
        if (combo.options.length) {
          clearTimeout(optionsStableTimer);
          optionsStableTimer = setTimeout(() => finish(null, combo), 800);
        }
      };
      const host = document.createElement("div");
      host.id = GOOGLE_TRANSLATE_CONTAINER_ID;
      host.className = "google-translate-element";
      host.setAttribute("aria-hidden", "true");
      document.body.appendChild(host);
      observer = new MutationObserver(findCombo);
      observer.observe(host, { childList: true, subtree: true, characterData: true });
      timeoutId = setTimeout(() => finish(new Error("Google Translate widget timeout")), 20000);

      window.googleTranslateElementInit = () => {
        try {
          new window.google.translate.TranslateElement({
            pageLanguage: "fr",
            includedLanguages: languages.filter(item => item.code !== "fr").map(item => item.code).join(","),
            autoDisplay: false
          }, GOOGLE_TRANSLATE_CONTAINER_ID);
          findCombo();
        } catch (error) {
          finish(error);
        }
      };

      script = document.createElement("script");
      script.src = "https://translate.google.com/translate_a/element.js?cb=googleTranslateElementInit";
      script.async = true;
      script.onerror = () => finish(new Error("Google Translate script failed to load"));
      document.head.appendChild(script);
    }).catch(error => {
      googleTranslatePromise = null;
      throw error;
    });
    return googleTranslatePromise;
  }

  function getSavedLanguage() {
    try {
      const saved = localStorage.getItem(LANGUAGE_STORAGE_KEY);
      if (languages.some(item => item.code === saved)) return saved;
    } catch { /* stockage privé ou bloqué */ }
    const cookieMatch = document.cookie.match(/(?:^|;\s*)googtrans=\/fr\/([^;]+)/);
    const cookieLanguage = cookieMatch ? decodeURIComponent(cookieMatch[1]) : "";
    return languages.some(item => item.code.toLowerCase() === cookieLanguage.toLowerCase()) ? cookieLanguage : "fr";
  }

  function saveLanguage(code) {
    try { localStorage.setItem(LANGUAGE_STORAGE_KEY, code); } catch { /* le cookie Google reste disponible */ }
  }

  function setGoogleTranslateCookie(code) {
    const expires = code === "fr" ? "Max-Age=0" : "Max-Age=31536000";
    const secure = location.protocol === "https:" ? "; Secure" : "";
    document.cookie = `googtrans=${code === "fr" ? "" : `/fr/${code}`}; ${expires}; path=/; SameSite=Lax${secure}`;
  }

  function showLanguageUnavailable(message) {
    updateLanguageSummary(activeLanguage);
    setLanguageStatus(message);
    document.querySelectorAll("[data-language-tooltip]").forEach(tooltip => {
      tooltip.textContent = message;
      tooltip.hidden = false;
      tooltip.parentElement?.classList.add("has-language-tooltip");
    });
  }

  function setLanguageStatus(message) {
    document.querySelectorAll("[data-language-status]").forEach(status => { status.textContent = message; });
    if (!message) {
      document.querySelectorAll("[data-language-tooltip]").forEach(tooltip => {
        tooltip.hidden = true;
        tooltip.textContent = "";
        tooltip.parentElement?.classList.remove("has-language-tooltip");
      });
    }
  }

  function loadPhoneSelector(input) {
    // Je charge cette dépendance uniquement sur les pages qui ont le point de montage téléphone.
    // En cas d'échec du CDN, je laisse une consigne pour saisir le numéro avec son indicatif.
    const version = "29.5.11";
    const stylesheet = document.createElement("link");
    stylesheet.rel = "stylesheet";
    stylesheet.href = `https://cdn.jsdelivr.net/npm/intl-tel-input@${version}/dist/css/intlTelInput.css`;
    document.head.appendChild(stylesheet);
    const script = document.createElement("script");
    script.src = `https://cdn.jsdelivr.net/npm/intl-tel-input@${version}/dist/js/intlTelInput.min.js`;
    script.async = true;
    script.onload = () => {
      if (!window.intlTelInput) return;
      phoneInstance = window.intlTelInput(input, {
        initialCountry: "cd",
        countryNameLocale: "fr",
        countryOrder: ["cd", "us", "fr"],
        countrySearch: true,
        separateDialCode: true,
        countrySelectorMode: "AUTO",
        loadUtils: () => import(`https://cdn.jsdelivr.net/npm/intl-tel-input@${version}/dist/js/utils.js`)
      });
      phoneInstance.promise.catch(() => {
        const help = document.getElementById("phone-help");
        if (help) help.textContent = "Le formatage du numéro est indisponible ; vérifiez l’indicatif choisi avant l’envoi.";
      });
    };
    script.onerror = () => {
      const help = document.getElementById("phone-help");
      if (help) help.textContent = "Sélecteur de pays indisponible. Ajoutez votre indicatif international, par exemple +243.";
    };
    document.head.appendChild(script);
  }
})();
