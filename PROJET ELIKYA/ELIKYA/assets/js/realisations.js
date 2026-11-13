(() => {
  const host = document.getElementById("local-reviews");
  if (!host) return;

  const reviewManager = window.ELIKYA_FEEDBACK;
  const key = reviewManager?.storageKey || "elikya_beta_reviews_v1";
  let reviews = [];
  try {
    const stored = JSON.parse(localStorage.getItem(key) || "[]");
    if (Array.isArray(stored)) {
      reviews = stored.filter(item => item && typeof item.tool === "string"
        && Number.isInteger(item.rating) && item.rating >= 1 && item.rating <= 5
        && typeof item.comment === "string" && typeof item.date === "string");
    }
  } catch { /* Le navigateur peut bloquer le stockage local ; la page reste utilisable. */ }

  if (!reviews.length) {
    const empty = document.createElement("p");
    empty.className = "review-empty";
    empty.textContent = "Aucun avis enregistré dans ce navigateur pour le moment.";
    host.append(empty);
    return;
  }

  reviews.slice(-50).reverse().forEach(review => {
    const card = document.createElement("article");
    card.className = "review-card";
    const title = document.createElement("h3");
    title.textContent = review.tool;
    const stars = document.createElement("div");
    stars.className = "review-stars";
    stars.setAttribute("aria-label", `${review.rating} sur 5`);
    stars.textContent = `${"★".repeat(review.rating)}${"☆".repeat(5 - review.rating)}`;
    const date = document.createElement("time");
    date.className = "review-date";
    const parsedDate = new Date(review.date);
    if (!Number.isNaN(parsedDate.getTime())) {
      date.dateTime = parsedDate.toISOString();
      date.textContent = parsedDate.toLocaleDateString("fr-FR");
    } else {
      date.textContent = "Date non précisée";
    }
    card.append(title, stars, date);
    if (review.comment.trim()) {
      const comment = document.createElement("p");
      comment.textContent = review.comment.slice(0, 500);
      card.append(comment);
    }
    host.append(card);
  });
})();
