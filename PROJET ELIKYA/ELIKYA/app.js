/* ELIKYA — Configuration centrale et interactions du site.
   PERSONNALISATION : modifiez les valeurs ci-dessous une seule fois. */
const ELIKYA_CONFIG = {
  brand: "ELIKYA",
  // Remplacez les chaînes vides par les coordonnées officielles.
  whatsapp: "243987937181 ", // Exemple : 243XXXXXXXXX (sans +, espace ni tiret)
  phone: "+243987937181",
  email: "elikyatech00@gmail.com",
  location: "RDC, Goma, Q.Murara, AV Du palmier, N°007",
  // Ajoutez les URL réelles des réseaux sociaux. Laissez vide si indisponible.
  socials: {
    facebook: "Elikya-TECH",
    instagram: "Elikya-TECH",
    linkedin: "Elikya-TECH",
    tiktok: "Elikya-TECH"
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

  const header = document.getElementById("site-header");
  if (header) {
    header.className = "site-header";
    header.innerHTML = `
      <div class="container nav-wrap">
        <a class="brand" href="${base}index.html" aria-label="ELIKYA, accueil">
          <img src="${base}assets/logo/E_logo_04_dynamique.png" alt="">
          <span>ELIKYA<small>SOLUTIONS NUMÉRIQUES</small></span>
        </a>
        <button class="menu-toggle" type="button" aria-label="Ouvrir le menu" aria-expanded="false">☰</button>
        <nav class="nav-links" aria-label="Navigation principale">
          ${navItems.map(([label,url,key]) => `<a href="${url}" class="${page===key?"active":""}">${label}</a>`).join("")}
          <a class="nav-cta" href="${pageBase}contact.html">Demander un devis ↗</a>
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
      ELIKYA_CONFIG.whatsapp ? `<a href="https://wa.me/${ELIKYA_CONFIG.whatsapp}" target="_blank" rel="noopener">WhatsApp</a>` : `<span>WhatsApp : à configurer</span>`,
      ELIKYA_CONFIG.email ? `<a href="mailto:${ELIKYA_CONFIG.email}">E-mail</a>` : `<span>E-mail : à configurer</span>`,
      ELIKYA_CONFIG.phone ? `<a href="tel:${ELIKYA_CONFIG.phone.replace(/\\s/g,"")}">Téléphone</a>` : `<span>Téléphone : à configurer</span>`
    ].join("");
    footer.innerHTML = `
      <div class="container">
        <div class="footer-grid">
          <div class="footer-brand"><a class="brand" href="${base}index.html"><img src="${base}assets/logo/E_logo_04_dynamique.png" alt=""><span>ELIKYA<small>SOLUTIONS NUMÉRIQUES</small></span></a><p>Des outils numériques pratiques, des sites web professionnels et des solutions adaptées à vos ambitions.</p></div>
          <div class="footer-col"><h3>Navigation</h3>${navItems.map(([label,url])=>`<a href="${url}">${label}</a>`).join("")}</div>
          <div class="footer-col"><h3>Nos solutions</h3>${solutionLinks.map(([label,url])=>`<a href="${pageBase}${url}">${label}</a>`).join("")}</div>
          <div class="footer-col"><h3>Contact</h3>${contactLines}</div>
        </div>
        <div class="footer-bottom"><span>© 2026 ELIKYA — Solutions numériques. Tous droits réservés.</span><div class="footer-legal"><a href="${pageBase}mentions-legales.html">Mentions légales</a><a href="${pageBase}confidentialite.html">Confidentialité</a></div></div>
      </div>`;
  }

  // Coordonnées : les valeurs non configurées restent clairement indiquées.
  document.querySelectorAll("[data-contact]").forEach(el => {
    const key = el.dataset.contact;
    const value = ELIKYA_CONFIG[key];
    el.textContent = value || "À compléter";
  });
  const socialBox = document.querySelector("[data-social-links]");
  if (socialBox) {
    const links = Object.entries(ELIKYA_CONFIG.socials).filter(([,url]) => url.trim());
    socialBox.innerHTML = links.length
      ? links.map(([name,url])=>`<a href="${safeUrl(url)}" target="_blank" rel="noopener">${name[0].toUpperCase()+name.slice(1)}</a>`).join("")
      : "<span>Liens à configurer</span>";
  }

  // Préremplit l'objet du formulaire depuis les boutons des pages Solutions.
  const params = new URLSearchParams(location.search);
  const subject = document.getElementById("contact-subject");
  if (subject && params.get("subject")) subject.value = params.get("subject");

  // Contact : ouverture de WhatsApp ou e-mail seulement si le propriétaire l'a configuré.
  const form = document.getElementById("contact-form");
  if (form) {
    form.addEventListener("submit", event => {
      event.preventDefault();
      const feedback = document.getElementById("form-feedback");
      const data = new FormData(form);
      const lines = [
        "Bonjour ELIKYA, je souhaite vous contacter.",
        `Nom : ${data.get("name")}`,
        `E-mail : ${data.get("email") || "Non renseigné"}`,
        `Téléphone : ${data.get("phone") || "Non renseigné"}`,
        `Objet : ${data.get("subject")}`,
        `Solution : ${data.get("type") || "Non précisée"}`,
        `Projet : ${data.get("message")}`
      ];
      const message = lines.join("\n");
      if (ELIKYA_CONFIG.whatsapp.trim()) {
        window.open(`https://wa.me/${ELIKYA_CONFIG.whatsapp}?text=${encodeURIComponent(message)}`, "_blank", "noopener");
        feedback.textContent = "Votre message a été préparé dans WhatsApp. Vérifiez-le puis envoyez-le.";
        feedback.className = "form-feedback success";
      } else if (ELIKYA_CONFIG.email.trim()) {
        window.location.href = `mailto:${ELIKYA_CONFIG.email}?subject=${encodeURIComponent(data.get("subject"))}&body=${encodeURIComponent(message)}`;
        feedback.textContent = "Votre application e-mail va s'ouvrir avec le message prérempli.";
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
    try { const parsed = new URL(url, location.href); return ["http:","https:"].includes(parsed.protocol) ? parsed.href : "#"; }
    catch { return "#"; }
  }
})();
