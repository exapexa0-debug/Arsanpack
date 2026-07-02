const MAX_PRODUCTS = 15;
const MAX_POSTS = 3;
let adminData = {products: [], posts: [], quotes: []};
let currentTab = "quotes";

/* ─── API ─────────────────────────────────────────────────────────────── */
async function api(path, options = {}) {
  const res = await fetch(path, {
    ...options,
    headers: {"Content-Type": "application/json", ...(options.headers || {})}
  });
  if (res.status === 401) { location.replace("/admin"); throw new Error("unauthorized"); }
  if (!res.ok) throw new Error("request_failed");
  return res.json();
}

async function uploadImage(file) {
  const safeName = file.name.replace(/[^a-zA-Z0-9._-]/g, "_");
  const res = await fetch(`/api/admin/upload?name=${encodeURIComponent(safeName)}`, {
    method: "POST",
    headers: {"Content-Type": file.type || "application/octet-stream"},
    body: file
  });
  if (!res.ok) throw new Error("upload_failed");
  return res.json();
}

async function loadAdminData() {
  adminData = await api("/api/admin/data");
}

/* ─── TOAST ───────────────────────────────────────────────────────────── */
function toast(message, isError = false) {
  const t = document.querySelector(".toast");
  t.textContent = message;
  t.className = "toast show" + (isError ? " error" : "");
  setTimeout(() => t.classList.remove("show"), 2800);
}

/* ─── UPLOAD WIDGET ───────────────────────────────────────────────────── */
function imageUploadWidget(inputName, currentValue) {
  const id = `uploader_${inputName}_${Date.now()}`;
  return `
    <div class="upload-group">
      <input name="${inputName}" id="${id}_input" required value="${currentValue || "assets/"}" placeholder="assets/nom-image.png">
      <label class="btn ghost upload-btn" for="${id}_file" title="Telecharger une image">
        📁 Upload
      </label>
      <input type="file" id="${id}_file" accept="image/*" style="display:none" data-target="${id}_input">
    </div>`;
}

function wireUploaders(container) {
  container.querySelectorAll("input[type=file][data-target]").forEach(fileInput => {
    fileInput.addEventListener("change", async () => {
      const file = fileInput.files[0];
      if (!file) return;
      const targetInput = document.getElementById(fileInput.dataset.target);
      const label = fileInput.previousElementSibling;
      label.textContent = "⏳ Envoi...";
      try {
        const result = await uploadImage(file);
        targetInput.value = result.path;
        label.textContent = "✅ OK";
        toast(`Image "${result.path}" uploadee avec succes.`);
        setTimeout(() => { label.textContent = "📁 Upload"; }, 2000);
      } catch {
        label.textContent = "📁 Upload";
        toast("Echec upload. Verifiez le serveur.", true);
      }
    });
  });
}

/* ─── INIT ────────────────────────────────────────────────────────────── */
async function init() {
  try {
    await loadAdminData();
  } catch {
    toast("Erreur de chargement du dashboard.", true);
    return;
  }
  document.querySelectorAll("[data-tab]").forEach(btn => {
    btn.addEventListener("click", () => {
      document.querySelectorAll("[data-tab]").forEach(b => b.classList.remove("active"));
      btn.classList.add("active");
      currentTab = btn.dataset.tab;
      render(currentTab);
    });
  });
  render("quotes");
}

function render(tab) {
  const fns = {quotes: renderQuotes, products: renderProducts, posts: renderPosts, settings: renderSettings};
  if (fns[tab]) fns[tab]();
}

/* ─── QUOTES ──────────────────────────────────────────────────────────── */
function renderQuotes() {
  const quotes = adminData.quotes || [];
  const content = document.querySelector("#admin-content");
  content.innerHTML = `
    <div class="admin-card">
      <h1>Demandes de devis</h1>
      <p>${quotes.length} demande(s) enregistree(s) depuis les formulaires du site.</p>
      <button class="btn" id="export-quotes">Exporter CSV</button>
    </div>
    <table class="admin-table">
      <thead><tr><th>Date</th><th>Nom / entreprise</th><th>Contact</th><th>Produit</th><th>Message</th><th></th></tr></thead>
      <tbody>
        ${quotes.map((q, i) => `
          <tr>
            <td>${q.date || ""}</td>
            <td><strong>${q.name}</strong><br>${q.company}</td>
            <td>${q.email}<br>${q.phone}</td>
            <td>${q.product}</td>
            <td>${q.message}</td>
            <td><button class="btn ghost" data-delete-quote="${i}">Supprimer</button></td>
          </tr>`).join("") || `<tr><td colspan="6">Aucune demande pour le moment.</td></tr>`}
      </tbody>
    </table>`;

  document.querySelector("#export-quotes").addEventListener("click", exportQuotes);
  content.querySelectorAll("[data-delete-quote]").forEach(btn => {
    btn.addEventListener("click", async () => {
      if (!confirm("Supprimer cette demande ?")) return;
      try {
        const result = await api(`/api/admin/quotes/${btn.dataset.deleteQuote}`, {method: "DELETE"});
        adminData.quotes = result.quotes;
        renderQuotes();
        toast("Demande supprimee.");
      } catch { toast("Erreur suppression.", true); }
    });
  });
}

/* ─── PRODUCTS ────────────────────────────────────────────────────────── */
function productForm(product = {}) {
  const isNew = !product.id;
  const isLimitReached = adminData.products.length >= MAX_PRODUCTS && isNew;
  return `
    <form id="product-form" class="admin-card">
      <h2>${isNew ? "Ajouter un produit" : "Modifier produit"}</h2>
      ${isLimitReached ? `<p class="badge">Limite catalogue atteinte: ${MAX_PRODUCTS} produits maximum.</p>` : ""}
      <input type="hidden" name="originalId" value="${product.id || ""}">
      <div class="form-row">
        <div><label>ID URL</label><input name="id" required value="${product.id || ""}" placeholder="film-etirable"></div>
        <div><label>Categorie</label><input name="category" required value="${product.category || ""}"></div>
      </div>
      <div><label>Nom</label><input name="name" required value="${product.name || ""}"></div>
      <div><label>Image</label>${imageUploadWidget("image", product.image)}</div>
      <div><label>Description courte</label><textarea name="short" required>${product.short || ""}</textarea></div>
      <div><label>Description detaillee</label><textarea name="description" required>${product.description || ""}</textarea></div>
      <div><label>Utilisations (separees par des virgules)</label><input name="uses" value="${(product.uses || []).join(", ")}"></div>
      <div><label>Meta description</label><input name="meta" value="${product.meta || ""}"></div>
      <button class="btn red" type="submit" ${isLimitReached ? "disabled" : ""}>Enregistrer le produit</button>
    </form>`;
}

function renderProducts(editId = "") {
  const products = adminData.products || [];
  const editing = products.find(p => p.id === editId);
  const content = document.querySelector("#admin-content");
  content.innerHTML = `
    ${productForm(editing)}
    <table class="admin-table">
      <thead><tr><th>Produit</th><th>Categorie</th><th>Image</th><th>Actions</th></tr></thead>
      <tbody>
        ${products.map(p => `
          <tr>
            <td><strong>${p.name}</strong><br><small>${p.short}</small></td>
            <td>${p.category}</td>
            <td><small>${p.image}</small></td>
            <td>
              <button class="btn ghost" data-edit-product="${p.id}">Modifier</button>
              <button class="btn ghost" data-delete-product="${p.id}">Supprimer</button>
            </td>
          </tr>`).join("")}
      </tbody>
    </table>`;

  wireUploaders(content);

  content.querySelector("#product-form").addEventListener("submit", async event => {
    event.preventDefault();
    const form = Object.fromEntries(new FormData(event.target).entries());
    if (!form.originalId && products.length >= MAX_PRODUCTS) {
      toast(`Catalogue limite a ${MAX_PRODUCTS} produits.`, true);
      return;
    }
    const item = {
      id: form.id, name: form.name, category: form.category,
      image: form.image, short: form.short, description: form.description,
      uses: form.uses.split(",").map(x => x.trim()).filter(Boolean),
      meta: form.meta
    };
    const next = products.filter(p => p.id !== (form.originalId || form.id));
    const btn = event.target.querySelector("[type=submit]");
    btn.disabled = true;
    btn.textContent = "Enregistrement...";
    try {
      const result = await api("/api/admin/products", {method: "PUT", body: JSON.stringify({products: [item, ...next].slice(0, MAX_PRODUCTS)})});
      adminData.products = result.products;
      toast("Produit enregistre avec succes.");
      renderProducts();
    } catch {
      toast("Erreur lors de l'enregistrement.", true);
      btn.disabled = false;
      btn.textContent = "Enregistrer le produit";
    }
  });

  content.querySelectorAll("[data-edit-product]").forEach(btn =>
    btn.addEventListener("click", () => renderProducts(btn.dataset.editProduct)));

  content.querySelectorAll("[data-delete-product]").forEach(btn =>
    btn.addEventListener("click", async () => {
      if (!confirm(`Supprimer "${btn.dataset.deleteProduct}" ?`)) return;
      try {
        const result = await api("/api/admin/products", {method: "PUT", body: JSON.stringify({products: products.filter(p => p.id !== btn.dataset.deleteProduct)})});
        adminData.products = result.products;
        toast("Produit supprime.");
        renderProducts();
      } catch { toast("Erreur suppression.", true); }
    }));
}

/* ─── POSTS ───────────────────────────────────────────────────────────── */
function postForm(post = {}) {
  return `
    <form id="post-form" class="admin-card">
      <h2>${post.id ? "Modifier article" : "Ajouter article"}</h2>
      <input type="hidden" name="originalId" value="${post.id || ""}">
      <div class="form-row">
        <div><label>ID URL</label><input name="id" required value="${post.id || ""}"></div>
        <div><label>Image</label>${imageUploadWidget("image", post.image)}</div>
      </div>
      <div><label>Titre</label><input name="title" required value="${post.title || ""}"></div>
      <div><label>Meta title</label><input name="metaTitle" value="${post.metaTitle || ""}"></div>
      <div><label>Meta description</label><textarea name="metaDescription">${post.metaDescription || ""}</textarea></div>
      <div><label>Extrait</label><textarea name="excerpt" required>${post.excerpt || ""}</textarea></div>
      <div><label>Contenu</label><textarea name="content" required rows="8">${post.content || ""}</textarea></div>
      <button class="btn red" type="submit">Enregistrer l'article</button>
    </form>`;
}

function renderPosts(editId = "") {
  const posts = (adminData.posts || []).slice(0, MAX_POSTS);
  const editing = posts.find(p => p.id === editId);
  const content = document.querySelector("#admin-content");
  const canAdd = posts.length < MAX_POSTS || editing;

  content.innerHTML = `
    ${canAdd ? postForm(editing) : `<div class="admin-card"><h1>Articles blog</h1><p>Limite atteinte: ${MAX_POSTS} articles max. Modifiez un article existant.</p></div>`}
    <table class="admin-table">
      <thead><tr><th>Article</th><th>SEO</th><th>Actions</th></tr></thead>
      <tbody>
        ${posts.map(p => `
          <tr>
            <td><strong>${p.title}</strong><br><small>${p.excerpt}</small></td>
            <td><small>${p.metaTitle || ""}<br>${p.metaDescription || ""}</small></td>
            <td>
              <button class="btn ghost" data-edit-post="${p.id}">Modifier</button>
              <button class="btn ghost" data-delete-post="${p.id}">Supprimer</button>
            </td>
          </tr>`).join("")}
      </tbody>
    </table>`;

  wireUploaders(content);

  content.querySelector("#post-form")?.addEventListener("submit", async event => {
    event.preventDefault();
    const form = Object.fromEntries(new FormData(event.target).entries());
    const originalId = form.originalId;
    delete form.originalId;
    const next = posts.filter(p => p.id !== (originalId || form.id));
    const btn = event.target.querySelector("[type=submit]");
    btn.disabled = true;
    btn.textContent = "Enregistrement...";
    try {
      const result = await api("/api/admin/posts", {method: "PUT", body: JSON.stringify({posts: [form, ...next].slice(0, MAX_POSTS)})});
      adminData.posts = result.posts;
      toast("Article enregistre avec succes.");
      renderPosts();
    } catch {
      toast("Erreur lors de l'enregistrement.", true);
      btn.disabled = false;
      btn.textContent = "Enregistrer l'article";
    }
  });

  content.querySelectorAll("[data-edit-post]").forEach(btn =>
    btn.addEventListener("click", () => renderPosts(btn.dataset.editPost)));

  content.querySelectorAll("[data-delete-post]").forEach(btn =>
    btn.addEventListener("click", async () => {
      if (!confirm("Supprimer cet article ?")) return;
      try {
        const result = await api("/api/admin/posts", {method: "PUT", body: JSON.stringify({posts: posts.filter(p => p.id !== btn.dataset.deletePost)})});
        adminData.posts = result.posts;
        toast("Article supprime.");
        renderPosts();
      } catch { toast("Erreur suppression.", true); }
    }));
}

/* ─── SETTINGS ────────────────────────────────────────────────────────── */
function renderSettings() {
  const content = document.querySelector("#admin-content");
  content.innerHTML = `
    <div class="admin-card">
      <h1>Export & reset</h1>
      <p>Exportez les demandes de devis ou revenez au contenu initial.</p>
      <div class="actions">
        <button class="btn" id="export-json">Exporter JSON complet</button>
        <button class="btn ghost" id="reset-content">Reset catalogue/blog</button>
        <button class="btn ghost" id="clear-quotes">Vider devis</button>
      </div>
    </div>
    <div class="admin-card">
      <h2>Images</h2>
      <p>Uploadez une image depuis votre ordinateur. Elle sera automatiquement disponible dans le champ image des produits et articles.</p>
      <div class="upload-standalone">
        <label class="btn upload-btn" for="standalone-upload">📁 Telecharger une image</label>
        <input type="file" id="standalone-upload" accept="image/*" style="display:none">
        <span id="standalone-result" style="margin-left:12px;color:var(--clr-muted,#888)"></span>
      </div>
    </div>`;

  document.querySelector("#export-json").addEventListener("click", () =>
    download("arsanpack-data.json", JSON.stringify(adminData, null, 2)));

  document.querySelector("#reset-content").addEventListener("click", async () => {
    if (!confirm("Restaurer le contenu initial ? Cette action efface vos modifications.")) return;
    try {
      await api("/api/admin/reset", {method: "POST", body: "{}"});
      await loadAdminData();
      toast("Contenu initial restaure.");
      renderSettings();
    } catch { toast("Erreur lors du reset.", true); }
  });

  document.querySelector("#clear-quotes").addEventListener("click", async () => {
    if (!confirm("Vider toutes les demandes de devis ?")) return;
    try {
      const result = await api("/api/admin/quotes", {method: "DELETE"});
      adminData.quotes = result.quotes;
      toast("Demandes supprimees.");
    } catch { toast("Erreur.", true); }
  });

  document.querySelector("#standalone-upload").addEventListener("change", async function () {
    const file = this.files[0];
    if (!file) return;
    const result_span = document.querySelector("#standalone-result");
    result_span.textContent = "⏳ Envoi en cours...";
    try {
      const result = await uploadImage(file);
      result_span.textContent = `✅ Chemin : ${result.path}`;
      toast(`Image uploadee : ${result.path}`);
    } catch {
      result_span.textContent = "❌ Echec upload.";
      toast("Echec de l'upload. Verifiez le serveur.", true);
    }
  });
}

/* ─── EXPORT / DOWNLOAD ───────────────────────────────────────────────── */
function exportQuotes() {
  const rows = [
    ["date","name","company","email","phone","product","message"],
    ...(adminData.quotes || []).map(q => [q.date,q.name,q.company,q.email,q.phone,q.product,q.message])
  ];
  download("demandes-devis-arsanpack.csv",
    rows.map(r => r.map(cell => `"${String(cell || "").replaceAll('"','""')}"`).join(",")).join("\n"));
}

function download(filename, content) {
  const a = document.createElement("a");
  a.href = URL.createObjectURL(new Blob([content], {type: "text/plain"}));
  a.download = filename;
  a.click();
  URL.revokeObjectURL(a.href);
}

/* ─── BOOT ────────────────────────────────────────────────────────────── */
document.addEventListener("DOMContentLoaded", () => {
  init().catch(() => toast("Erreur de chargement du dashboard.", true));
});
