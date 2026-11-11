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
  // Renseignez les chemins lorsque les applications seront réellement intégrées.
  // Exemple : "tools/qr/index.html" depuis la racine, ou "../tools/qr/index.html" selon la page.
  tools: {
    qr: "../tools/qr/index.html",
    carte: "../tools/carte/index.html",
    cv: "../tools/cv/index.html",
    calcul: "../tools/calcul/index.html",
    facture: "../tools/facture/index.html"
  }
};

(() => {
  const page = document.body.dataset.page || "home";
  const inPages = location.pathname.includes("/pages/");
  const base = inPages ? "../" : "";
  const pageBase = inPages ? "" : "pages/";
  const navItems = [
    ["Accueil", `${base}index.html`, "home"],
    ["Nos solutions", `${pageBase}solutions.html`, "solutions"],
    ["Nos outils", `${pageBase}outils.html`, "tools"],
    ["À propos", `${pageBase}apropos.html`, "about"],
    ["Contact", `${pageBase}contact.html`, "contact"]
  ];
  const languages = [
    { code: "fr", label: "Français" },
    { code: "en", label: "Anglais" },
    { code: "zh-CN", label: "Chinois mandarin" },
    { code: "hi", label: "Hindi" },
    { code: "es", label: "Espagnol" },
    { code: "ar", label: "Arabe" },
    { code: "bn", label: "Bengali" },
    { code: "pt", label: "Portugais" },
    { code: "sw", label: "Swahili" },
    { code: "ln", label: "Lingala" }
  ];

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
        <div class="footer-bottom"><span>© 2026 ELIKYA — Solutions numériques. Tous droits réservés.</span><div class="footer-legal"><a href="${pageBase}mentions-legales.html">Mentions légales</a><a href="${pageBase}confidentialite.html">Confidentialité</a></div></div>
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

  document.querySelectorAll("[data-language-select]").forEach(select => {
    select.addEventListener("change", () => chooseLanguage(select.value));
  });
  document.querySelectorAll("[data-language-select]").forEach(select => updateLanguageSummary(select.value));

  const phoneHost = document.querySelector("[data-phone-input]");
  if (phoneHost) {
    phoneHost.innerHTML = '<input id="contact-phone" name="phone" type="tel" autocomplete="tel-national" inputmode="tel" aria-describedby="phone-help" placeholder="Votre numéro de téléphone">';
    loadPhoneSelector(phoneHost.querySelector("input"));
  }

  // Préremplit l'objet du formulaire depuis les boutons des pages Solutions.
  const params = new URLSearchParams(location.search);
  const subject = document.getElementById("contact-subject");
  if (subject && params.get("subject")) subject.value = params.get("subject");

  // Contact : ouverture de WhatsApp ou e-mail seulement si le propriétaire l'a configuré.
  const form = document.getElementById("contact-form");
  if (form) {
    form.addEventListener("submit", async event => {
      event.preventDefault();
      const feedback = document.getElementById("form-feedback");
      const data = new FormData(form);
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

  // Activation des liens d'outils uniquement lorsque leur véritable page est intégrée.
  document.querySelectorAll("[data-tool]").forEach(button => {
    const key = button.dataset.tool;
    const destination = ELIKYA_CONFIG.tools[key];
    if (destination && destination.trim()) {
      button.disabled = false;
      button.textContent = "Utiliser l'outil ↗";
      button.addEventListener("click", () => { window.location.href = destination; });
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

  function languageSwitcher(id, withLabel) {
    const options = languages.map(language => `<option value="${language.code}">${language.code.toUpperCase()} — ${language.label}</option>`).join("");
    return `${withLabel ? '<span class="language-label">Langue</span>' : ""}<div class="language-control"><span class="language-current" data-language-summary aria-hidden="true"><svg class="language-globe" viewBox="0 0 24 24"><circle cx="12" cy="12" r="9"/><path d="M3 12h18M12 3a14 14 0 0 1 0 18M12 3a14 14 0 0 0 0 18"/></svg><b>FR</b><svg class="language-chevron" viewBox="0 0 12 8"><path d="m1 1 5 5 5-5"/></svg></span><select id="language-${id}" data-language-select aria-label="Choisir la langue du site">${options}</select></div><span class="language-status sr-only" data-language-status role="status" aria-live="polite"></span>`;
  }

  function updateLanguageSummary(code) {
    const language = languages.find(item => item.code === code) || languages[0];
    document.querySelectorAll("[data-language-select]").forEach(select => {
      if (select.value !== language.code) select.value = language.code;
      const summary = select.parentElement.querySelector("[data-language-summary]");
      if (summary) summary.innerHTML = `<svg class="language-globe" viewBox="0 0 24 24"><circle cx="12" cy="12" r="9"/><path d="M3 12h18M12 3a14 14 0 0 1 0 18M12 3a14 14 0 0 0 0 18"/></svg><b>${language.code.toUpperCase()}</b><svg class="language-chevron" viewBox="0 0 12 8"><path d="m1 1 5 5 5-5"/></svg>`;
      if (summary) summary.parentElement.setAttribute("data-current-language", language.label);
    });
  }

  function chooseLanguage(code) {
    const language = languages.find(item => item.code === code);
    if (!language) return;
    updateLanguageSummary(code);
    if (code === "fr") {
      setLanguageStatus("La page est déjà affichée en français.");
      return;
    }
    if (!/^https?:$/.test(location.protocol)) {
      setLanguageStatus("La traduction Google sera disponible après la mise en ligne du site.");
      return;
    }
    // Traduction gratuite en ligne via le service Google Translate ; la page traduite est servie par Google.
    const translateUrl = new URL("https://translate.google.com/translate");
    translateUrl.searchParams.set("sl", "fr");
    translateUrl.searchParams.set("tl", code);
    translateUrl.searchParams.set("u", location.href);
    location.assign(translateUrl.href);
  }

  function setLanguageStatus(message) {
    document.querySelectorAll("[data-language-status]").forEach(status => { status.textContent = message; });
  }

  function loadPhoneSelector(input) {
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
