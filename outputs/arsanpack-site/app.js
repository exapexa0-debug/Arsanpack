const STORE_KEYS = {
  products: "arsan_products",
  posts: "arsan_posts",
  quotes: "arsan_quotes"
};

const MAP_URL = "https://www.google.com/maps/search/arsanpack/@36.8456453,10.2039048,13z";
const WHATSAPP_URL = "https://wa.me/21620330404";
let APP_DATA = ARSAN_DEFAULTS;

async function loadSiteData() {
  try {
    const res = await fetch("/api/data");
    if (res.ok) {
      APP_DATA = await res.json();
    }
  } catch {
    APP_DATA = ARSAN_DEFAULTS;
  }
}

function getProducts() {
  return (APP_DATA.products || ARSAN_DEFAULTS.products).slice(0, 15);
}

function getPosts() {
  return (APP_DATA.posts || ARSAN_DEFAULTS.posts).slice(0, 3);
}

function moneylessCta(productId = "") {
  return `contact.html${productId ? `?product=${encodeURIComponent(productId)}` : ""}#devis`;
}

function productCard(product) {
  return `
    <article class="card">
      <img class="product-img" src="${product.image}" alt="${product.name}" loading="lazy">
      <div class="card-body">
        <span class="badge">${product.category}</span>
        <h3>${product.name}</h3>
        <p>${product.short}</p>
        <div class="actions">
          <a class="btn" href="produit.html?id=${product.id}">Voir le produit</a>
          <a class="btn ghost" href="${moneylessCta(product.id)}">Demander un devis</a>
        </div>
      </div>
    </article>`;
}

function postCard(post) {
  return `
    <article class="card">
      <img class="product-img" src="${post.image}" alt="${post.title}" loading="lazy">
      <div class="card-body">
        <span class="badge">Conseil B2B</span>
        <h3>${post.title}</h3>
        <p>${post.excerpt}</p>
        <a class="btn ghost" href="article.html?id=${post.id}">Lire l'article</a>
      </div>
    </article>`;
}

function quoteForm(selected = "") {
  const options = getProducts().map(p => `<option value="${p.name}" ${selected === p.id || selected === p.name ? "selected" : ""}>${p.name}</option>`).join("");
  return `
    <form class="quote-form">
      <div class="form-row">
        <div><label>Nom complet</label><input name="name" required autocomplete="name" placeholder="Votre nom"></div>
        <div><label>Entreprise</label><input name="company" required autocomplete="organization" placeholder="Nom de la societe"></div>
      </div>
      <div class="form-row">
        <div><label>Email professionnel</label><input name="email" type="email" required autocomplete="email" placeholder="email@entreprise.com"></div>
        <div><label>Telephone</label><input name="phone" required autocomplete="tel" placeholder="+216 ..."></div>
      </div>
      <div><label>Produit concerne</label><select name="product" required><option value="">Selectionner un produit</option>${options}</select></div>
      <div><label>Message</label><textarea name="message" required placeholder="Quantite, dimensions, usage, delai souhaite..."></textarea></div>
      <button class="btn red" type="submit">Envoyer ma demande de devis</button>
    </form>`;
}

function layoutHeader() {
  const header = document.querySelector("#site-header");
  if (!header) return;
  header.innerHTML = `
    <div class="topbar"><div class="container"><a href="${MAP_URL}" target="_blank" rel="noopener">5 Rue 8607 Charguia 1, Tunis, Tunisia</a><span>71 808 358 - contact@atcorp-tn.com</span></div></div>
    <header class="site-header">
      <nav class="container nav">
        <a class="brand" href="index.html"><img src="assets/logo.png" alt="Logo ArsanPack"><span>ArsanPack</span></a>
        <button class="btn ghost menu-btn" type="button" aria-label="Menu">Menu</button>
        <div class="links">
          <a href="index.html">Accueil</a><a href="services.html">Services</a><a href="catalogue.html">Catalogue</a><a href="blog.html">Blog</a><a href="about.html">A propos</a><a href="contact.html">Contact</a>
          <a class="btn red" href="contact.html#devis">Envoyer un devis</a>
        </div>
      </nav>
    </header>`;
}

function layoutFooter() {
  const footer = document.querySelector("#site-footer");
  if (!footer) return;
  footer.innerHTML = `
    <footer class="footer">
      <div class="container footer-grid">
        <div>
          <img class="footer-logo" src="assets/logo.png" alt="Logo ArsanPack">
          <h3>ARSANPACK</h3>
          <p>Votre partenaire d'emballage de confiance pour les cartons, films, rubans, feuillards et solutions de protection en Tunisie.</p>
        </div>
        <div>
          <h3>Pages</h3>
          <p><a href="services.html">Services</a><br><a href="catalogue.html">Catalogue</a><br><a href="blog.html">Blog</a><br><a href="about.html">A propos</a><br><a href="admin.html">Espace Admin</a></p>
        </div>
        <div>
          <h3>Contact</h3>
          <p><a href="${MAP_URL}" target="_blank" rel="noopener">5 Rue 8607 Charguia 1, Tunis</a><br>71 808 358<br>contact@atcorp-tn.com</p>
          <a class="btn red" href="contact.html#devis">Demander un devis</a>
        </div>
        <div>
          <h3>Reseaux sociaux</h3>
          <p>Suivez ArsanPack et son equipe pour rester proche de l'actualite emballage.</p>
          <div class="social-links">
            <a class="social-icon" href="https://www.linkedin.com/in/anis-ben-romdhane-71088a1a/" target="_blank" rel="noopener" aria-label="LinkedIn ArsanPack">in</a>
            <a class="social-icon" href="https://www.facebook.com/p/Arsanpack-100094500637145/" target="_blank" rel="noopener" aria-label="Facebook ArsanPack">f</a>
          </div>
        </div>
      </div>
      <div class="container footer-bottom">© 2026 ArsanPack. Site vitrine B2B optimise SEO et devis.</div>
    </footer>`;
}

function homePage(root) {
  const products = getProducts();
  root.innerHTML = `
    <section class="hero"><div class="container">
      <div>
        <span class="eyebrow">Fabrication & vente d'emballages en Tunisie</span>
        <h1>Des solutions d'emballage fiables pour vos operations B2B.</h1>
        <p>ArsanPack accompagne les entreprises avec des cartons, films, rubans, feuillards et protections concus pour securiser les produits et accelerer la logistique.</p>
        <div class="hero-actions"><a class="btn red" href="#devis-home">Envoyer un devis</a><a class="btn ghost" href="catalogue.html">Voir le catalogue</a></div>
        <div class="stats"><div class="stat"><strong>B2B</strong>Devis rapide</div><div class="stat"><strong>360</strong>Catalogue complet</div><div class="stat"><strong>Tunis</strong>Service local</div></div>
      </div>
    </div></section>
    <section class="section">
      <div class="container why-grid">
        <img class="why-logo" src="assets/logo.png" alt="Logo ArsanPack Tunisie" loading="lazy">
        <div>
          <span class="eyebrow">Pourquoi ArsanPack</span>
          <h2>Un partenaire emballage qui pense protection, delais et volume.</h2>
          <p>Notre objectif est simple: aider vos equipes a emballer mieux, plus vite et avec moins de risque pendant le stockage, la manutention et l'expedition.</p>
        </div>
      </div>
    </section>
    <section class="section alt story-feature"><div class="container split"><img class="story-img" src="assets/imagesection1.png" alt="Solutions d'emballage carton et industriel ArsanPack" loading="lazy"><div><span class="eyebrow">Emballage carton Tunisie</span><h2>Des produits adaptes aux ateliers, entrepots et expeditions.</h2><p>Films, rubans, cartons, feuillards et protections: chaque solution aide vos equipes a preparer des commandes plus propres et plus securisees.</p><a class="btn ghost" href="catalogue.html">Explorer le catalogue</a></div></div></section>
    <section class="section alt"><div class="container"><div class="grid three">
      <article class="card service"><h3>Cartons & boites</h3><p>Solutions de conditionnement pour produits, lots, palettes et flux professionnels.</p></article>
      <article class="card service"><h3>Packaging industriel</h3><p>Film etirable, feuillard, chapes et accessoires pour securiser les charges.</p></article>
      <article class="card service"><h3>Protection logistique</h3><p>Cornieres, films, rubans et calage pour limiter les dommages et les retours.</p></article>
    </div></div></section>
    <section class="section story-feature"><div class="container split"><div><span class="eyebrow">Support commercial</span><h2>Un accompagnement simple pour transformer une visite en demande de devis.</h2><p>Le parcours est volontairement direct: selection du produit, formulaire court, contact par telephone ou email, puis reponse commerciale adaptee au besoin B2B.</p><a class="btn red" href="#devis-home">Demander un devis</a></div><img class="story-img" src="assets/imagesection2.jpeg" alt="Accompagnement ArsanPack pour les entreprises" loading="lazy"></div></section>
    <section class="section"><div class="container"><div class="section-head"><div><span class="eyebrow">Catalogue emballage</span><h2>Produits les plus demandes</h2></div><a class="btn ghost" href="catalogue.html">Tout voir</a></div><div class="grid three">${products.slice(0,6).map(productCard).join("")}</div></div></section>
    <section class="section media-band"><div class="container split"><div><span class="eyebrow">Conversion B2B</span><h2>Pas de prix affiche: chaque besoin merite un devis adapte.</h2><p>Vos clients B2B peuvent selectionner un produit, laisser leurs coordonnees, expliquer leur besoin et recevoir une reponse par email ou telephone.</p><a class="btn red" href="#devis-home">Recevoir mon devis</a></div><img class="about-img" src="assets/workshop.png" alt="Preparation emballage ArsanPack" loading="lazy"></div></section>
    <section class="section testimonials"><div class="container"><div class="section-head"><div><span class="eyebrow">Avis clients</span><h2>Ce que disent nos clients</h2></div><a class="btn ghost" href="${MAP_URL}" target="_blank" rel="noopener">Voir tous les avis Google</a></div><div class="grid three">
      ${[
        ["Service reactif", "Equipe disponible pour nous orienter vers le bon produit d'emballage avant expedition.", "Responsable achats"],
        ["Emballage fiable", "Les films, rubans et protections facilitent la preparation de nos palettes et cartons.", "Client industriel"],
        ["Devis clair", "Demande de devis simple, reponse commerciale rapide et produits adaptes au besoin.", "Societe B2B"]
      ].map(r => `<article class="card review-card"><div class="stars">5/5</div><p>${r[1]}</p><div class="review-meta"><span class="review-avatar">${r[0][0]}</span><div><strong>${r[0]}</strong><br><span>${r[2]}</span></div></div></article>`).join("")}
    </div></div></section>
    <section class="section home-quote" id="devis-home"><div class="container split"><div><span class="eyebrow">Formulaire de devis</span><h2>Recevez une proposition adaptee a votre besoin d'emballage.</h2><p>Indiquez le produit, votre entreprise, votre telephone et votre message. Le formulaire est concu pour qualifier les leads issus de vos campagnes publicitaires.</p></div><div class="quote-panel"><h3>Demande de devis rapide</h3>${quoteForm()}</div></div></section>`;
}

function servicesPage(root) {
  root.innerHTML = `
    <section class="page-hero"><div class="container"><span class="eyebrow">Services</span><h1>Solutions d'emballage professionnel en Tunisie</h1><p>Des services clairs pour les industriels, distributeurs, ateliers et entreprises qui veulent proteger leurs produits et fluidifier leurs expeditions.</p></div></section>
    <section class="section"><div class="container grid three">
      ${["Fabrication cartons et boites", "Emballage carton Tunisie", "Packaging industriel", "Film etirable et palettisation", "Rubans adhesifs professionnels", "Protection et cerclage"].map((title, i) => `<article class="card service"><h3>${title}</h3><p>${["Conditionnement adapte a vos produits, volumes et contraintes logistiques.", "Solutions carton pour emballer, stocker et expedier avec plus de fiabilite.", "Films, feuillards, chapes et accessoires pour securiser les charges.", "Maintien de palettes avec film manuel, machine ou opaque selon l'usage.", "Fermeture, identification et preparation de colis avec rubans fiables.", "Cornieres et protections pour limiter les dommages pendant le transport."][i]}</p><a class="btn ghost" href="contact.html#devis">Demander un devis</a></article>`).join("")}
    </div></section>`;
}

function cataloguePage(root) {
  const products = getProducts().slice(0, 15);
  const cats = ["Tous", ...new Set(products.map(p => p.category))];
  root.innerHTML = `
    <section class="page-hero"><div class="container"><span class="eyebrow">Catalogue</span><h1>Catalogue produits ArsanPack</h1><p>Choisissez le produit qui correspond a votre besoin. Chaque fiche contient un CTA pour demander un devis sans afficher de prix.</p></div></section>
    <section class="section"><div class="container"><div class="filters">${cats.map((c,i)=>`<button class="filter ${i===0?"active":""}" data-filter="${c}">${c}</button>`).join("")}</div><div id="catalogue-grid" class="grid three">${products.map(productCard).join("")}</div></div></section>`;
  root.querySelectorAll(".filter").forEach(btn => btn.addEventListener("click", () => {
    root.querySelectorAll(".filter").forEach(b => b.classList.remove("active"));
    btn.classList.add("active");
    const filter = btn.dataset.filter;
    document.querySelector("#catalogue-grid").innerHTML = products.filter(p => filter === "Tous" || p.category === filter).map(productCard).join("");
  }));
}

function detailPage(root) {
  const id = new URLSearchParams(location.search).get("id") || getProducts()[0].id;
  const product = getProducts().find(p => p.id === id) || getProducts()[0];
  document.title = `${product.name} | ArsanPack`;
  root.innerHTML = `
    <section class="page-hero"><div class="container"><span class="eyebrow">${product.category}</span><h1>${product.name}</h1><p>${product.meta}</p></div></section>
    <section class="section"><div class="container detail"><img src="${product.image}" alt="${product.name}" loading="lazy"><div><h2>Demander ce produit en devis</h2><p>${product.description}</p><h3>Utilisations frequentes</h3><ul class="list">${product.uses.map(u=>`<li>${u}</li>`).join("")}</ul><div class="quote-panel" id="devis">${quoteForm(product.id)}</div></div></div></section>`;
}

function blogPage(root) {
  root.innerHTML = `<section class="page-hero"><div class="container"><span class="eyebrow">Blog</span><h1>Conseils emballage & packaging industriel</h1><p>Trois articles SEO pour renforcer l'autorite du site sur l'emballage carton, la fabrication de cartons et le packaging industriel.</p></div></section><section class="section"><div class="container grid three">${getPosts().slice(0,3).map(postCard).join("")}</div></section>`;
}

function articlePage(root) {
  const id = new URLSearchParams(location.search).get("id") || getPosts()[0].id;
  const post = getPosts().find(p => p.id === id) || getPosts()[0];
  document.title = post.metaTitle || post.title;
  root.innerHTML = `<section class="page-hero"><div class="container"><span class="eyebrow">Article</span><h1>${post.title}</h1><p>${post.metaDescription}</p></div></section><section class="section"><div class="container split"><img class="about-img" src="${post.image}" alt="${post.title}" loading="lazy"><article><p>${post.content}</p><a class="btn red" href="contact.html#devis">Parler a ArsanPack</a></article></div></section>`;
}

function aboutPage(root) {
  root.innerHTML = `<section class="page-hero"><div class="container"><span class="eyebrow">A propos</span><h1>Optez pour la tranquillite d'esprit avec ArsanPack.</h1><p>Votre partenaire d'emballage de confiance a Tunis, au service des entreprises qui veulent des produits fiables et une reponse commerciale rapide.</p></div></section><section class="section"><div class="container split"><div><h2>Une approche simple: comprendre le besoin, proposer la bonne solution.</h2><p>ArsanPack fournit des solutions d'emballage pour les professionnels: cartons, films, rubans, feuillards, chapes et protections. Le site est pense pour convertir les visiteurs publicitaires en demandes de devis qualifiees.</p><a class="btn red" href="contact.html#devis">Demander un devis</a></div><img class="about-img" src="assets/all-products.png" alt="Produits d'emballage ArsanPack" loading="lazy"></div></section>`;
}

function contactPage(root) {
  const selected = new URLSearchParams(location.search).get("product") || "";
  root.innerHTML = `<section class="page-hero"><div class="container"><span class="eyebrow">Contact</span><h1>Demandez votre devis</h1><p>Laissez vos coordonnees et le produit souhaite. ArsanPack vous recontacte par email ou telephone.</p></div></section><section class="section" id="devis"><div class="container split"><div class="quote-panel"><h2>Formulaire de devis</h2>${quoteForm(selected)}</div><div><h2>Coordonnees</h2><p><strong>Adresse:</strong> <a href="${MAP_URL}" target="_blank" rel="noopener">5 Rue 8607 Charguia 1, Tunis, Tunisia</a><br><strong>Telephone:</strong> 71 808 358<br><strong>Email:</strong> contact@atcorp-tn.com</p><iframe title="Carte ArsanPack Charguia 1" src="https://www.google.com/maps?q=5%20Rue%208607%20Charguia%201%2C%20Tunis%2C%20Tunisia&output=embed" width="100%" height="320" style="border:0;border-radius:8px" loading="lazy"></iframe></div></div></section>`;
}

function wireCommon() {
  document.querySelector(".menu-btn")?.addEventListener("click", () => document.querySelector(".links")?.classList.toggle("open"));
  document.body.insertAdjacentHTML("beforeend", `
    <a class="whatsapp" aria-label="WhatsApp ArsanPack" href="${WHATSAPP_URL}" target="_blank" rel="noopener"><img src="assets/Whatsapp%20icon.jpg" alt="WhatsApp"></a>
    <div class="whatsapp-popup"><button class="whatsapp-close" type="button" aria-label="Fermer">×</button>Parlez directement avec un agent</div>
    <div class="support-cta"><button class="support-close" type="button" aria-label="Fermer">×</button><div class="support-head"><img src="assets/call-center.svg" alt="Call center"><strong>Besoin d'un emballage pour votre entreprise ?</strong></div><p>Un conseiller vous aide a choisir le bon produit et a preparer votre devis.</p><a class="btn red" href="contact.html#devis">Envoyer un devis</a></div>
    <div class="toast"></div>`);
  setTimeout(() => document.querySelector(".whatsapp-popup")?.classList.add("show"), 600);
  setTimeout(() => document.querySelector(".support-cta")?.classList.add("show"), 2200);
  document.querySelector(".whatsapp-close")?.addEventListener("click", () => document.querySelector(".whatsapp-popup")?.classList.remove("show"));
  document.querySelector(".support-close")?.addEventListener("click", () => document.querySelector(".support-cta")?.classList.remove("show"));
  document.addEventListener("submit", event => {
    if (!event.target.matches(".quote-form")) return;
    event.preventDefault();
    const data = Object.fromEntries(new FormData(event.target).entries());
    fetch("/api/quotes", {
      method: "POST",
      headers: {"Content-Type": "application/json"},
      body: JSON.stringify(data)
    }).then(res => {
      if (!res.ok) throw new Error("quote_failed");
      event.target.reset();
      toast("Demande envoyee. ArsanPack vous recontactera rapidement.");
    }).catch(() => {
      toast("Erreur d'envoi. Contactez-nous par telephone ou WhatsApp.");
    });
  });
}

function toast(message) {
  const t = document.querySelector(".toast");
  if (!t) return;
  t.textContent = message;
  t.classList.add("show");
  setTimeout(() => t.classList.remove("show"), 2800);
}

async function initSite() {
  await loadSiteData();
  layoutHeader();
  layoutFooter();
  const root = document.querySelector("#app");
  if (!root) return;
  const page = document.body.dataset.page;
  ({home: homePage, services: servicesPage, catalogue: cataloguePage, produit: detailPage, blog: blogPage, article: articlePage, about: aboutPage, contact: contactPage}[page] || homePage)(root);
  wireCommon();
}

document.addEventListener("DOMContentLoaded", initSite);
