// =========================================================
// NovaHub — 3D Background, Multi-Page Catalog & Checkout
// =========================================================

// 1. 3D Animated Particle Starfield Canvas
(function init3DBackground() {
  const canvas = document.getElementById("bg-3d-canvas");
  const ctx = canvas.getContext("2d");
  let width, height;
  const particles = [];
  const COUNT = 110;
  const colors = ["#22d3ee", "#f43f5e", "#f59e0b", "#a855f7", "#10b981"];
  let mouseX = 0, mouseY = 0;

  function resize() {
    width = canvas.width = window.innerWidth;
    height = canvas.height = window.innerHeight;
  }
  window.addEventListener("resize", resize);
  resize();

  window.addEventListener("mousemove", (e) => {
    mouseX = (e.clientX / width - 0.5) * 2;
    mouseY = (e.clientY / height - 0.5) * 2;
  });

  for (let i = 0; i < COUNT; i++) {
    particles.push({
      x: (Math.random() - 0.5) * 1600,
      y: (Math.random() - 0.5) * 1000,
      z: Math.random() * 1000 + 100,
      color: colors[i % colors.length],
      size: Math.random() * 2.4 + 1
    });
  }

  function animate() {
    ctx.fillStyle = "rgba(9, 11, 22, 0.35)";
    ctx.fillRect(0, 0, width, height);

    const cx = width / 2;
    const cy = height / 2;

    for (const p of particles) {
      p.z -= 2.4;
      if (p.z <= 1) {
        p.z = 1000;
        p.x = (Math.random() - 0.5) * 1600;
        p.y = (Math.random() - 0.5) * 1000;
      }

      const scale = 420 / p.z;
      const sx = cx + (p.x - mouseX * 140) * scale;
      const sy = cy + (p.y - mouseY * 140) * scale;
      const r = Math.max(0.6, p.size * scale);

      ctx.beginPath();
      ctx.arc(sx, sy, r, 0, Math.PI * 2);
      ctx.fillStyle = p.color;
      ctx.globalAlpha = Math.min(1, (1000 - p.z) / 600);
      ctx.fill();
    }
    ctx.globalAlpha = 1;
    requestAnimationFrame(animate);
  }
  animate();
})();

// 2. Store Catalog Data (All prices in USD $)
const CATALOG = [
  // Apps & AI
  {
    id: "capcut-pro",
    image: "images/capcut.png",
    page: "apps",
    category: "Apps & AI",
    title: "CapCut Pro",
    meta: "v13.4 • 185 MB • Monthly Plan",
    price: 0.20,
    unit: "/ month",
    status: "live",
    gradient: "linear-gradient(135deg, #0ea5e9 0%, #6366f1 100%)",
    description: "Full 4K export, AI effects, auto-captions, and all pro templates unlocked.",
    features: ["No Watermark 4K 60fps Export", "All Pro Transitions & AI Filters", "Instant App Download + Activation"]
  },
  {
    id: "chatgpt-plus",
    image: "images/chatgpt.png",
    page: "apps",
    category: "AI Plans",
    title: "ChatGPT Plus Plan",
    meta: "GPT-5 / Voice / Image Gen",
    price: null,
    unit: "",
    status: "soon",
    gradient: "linear-gradient(135deg, #10b981 0%, #059669 100%)",
    description: "Shared & private monthly ChatGPT Plus subscriptions with priority access.",
    features: ["Faster responses & priority access", "Advanced data & image tools", "Launching very soon"]
  },
  {
    id: "chatgpt-team",
    image: "images/chatgpt.png",
    page: "apps",
    category: "AI Plans",
    title: "ChatGPT Pro / Team",
    meta: "Workspace • Unlimited Access",
    price: null,
    unit: "",
    status: "soon",
    gradient: "linear-gradient(135deg, #14b8a6 0%, #0f766e 100%)",
    description: "Dedicated high-limit workspace plan for creators, agencies, and coders.",
    features: ["Higher message caps", "Team workspace sharing", "Coming Soon"]
  },

  // Courses (Separate Page)
  {
    id: "course-web",
    image: "images/courses.jpg",
    page: "courses",
    category: "Courses",
    title: "Full-Stack Web Development",
    meta: "48 Lessons • 18h Video + Code",
    price: 15.00,
    unit: "lifetime",
    status: "live",
    gradient: "linear-gradient(135deg, #ec4899 0%, #f43f5e 100%)",
    description: "Learn HTML, CSS, JavaScript, and Node.js by building real websites & stores.",
    features: ["48 HD Video Lessons", "Complete Source Code Included", "Certificate of Completion"]
  },
  {
    id: "course-design",
    image: "images/courses.jpg",
    page: "courses",
    category: "Courses",
    title: "UI/UX & App Design in Figma",
    meta: "32 Lessons • 12h Video",
    price: 12.00,
    unit: "lifetime",
    status: "live",
    gradient: "linear-gradient(135deg, #f59e0b 0%, #ea580c 100%)",
    description: "Design modern mobile apps, dashboards, and landing pages from scratch.",
    features: ["Figma Auto-Layout & Components", "3 Real Portfolio Projects", "Lifetime Updates"]
  },
  {
    id: "course-freelance",
    image: "images/courses.jpg",
    page: "courses",
    category: "Courses",
    title: "Freelancing & Client Mastery",
    meta: "20 Lessons • 7h Video",
    price: 9.00,
    unit: "lifetime",
    status: "live",
    gradient: "linear-gradient(135deg, #8b5cf6 0%, #6366f1 100%)",
    description: "Win international clients on Fiverr & Upwork with proven proposal templates.",
    features: ["Profile & Gig SEO", "Proposal Templates", "Pricing & Payment Setup"]
  },

  // Game Boosters
  {
    id: "turbo-fps-pro",
    image: "images/booster.png",
    page: "boosters",
    category: "Game Booster",
    title: "Turbo FPS Pro",
    meta: "v4.2 APK • 18 MB • Zero Lag",
    price: 0.11,
    unit: "one-time",
    status: "live",
    gradient: "linear-gradient(135deg, #f97316 0%, #ef4444 100%)",
    description: "Unlock smooth 90/120 FPS, clear background RAM, and stabilize ping in heavy games.",
    features: ["One-Tap RAM & CPU Boost", "Ping Stabilizer Mode", "Lightweight 18 MB APK"]
  },
  {
    id: "ping-master-ultra",
    image: "images/booster.png",
    page: "boosters",
    category: "Game Booster",
    title: "Ping Master Ultra",
    meta: "DNS & Route Optimizer",
    price: null,
    unit: "",
    status: "soon",
    gradient: "linear-gradient(135deg, #eab308 0%, #d97706 100%)",
    description: "Lower latency and eliminate packet loss on mobile data & Wi-Fi.",
    features: ["Smart Gaming DNS", "Packet Loss Reduction", "Coming Soon"]
  },
  {
    id: "gfx-extreme",
    image: "images/booster.png",
    page: "boosters",
    category: "Game Booster",
    title: "GFX Extreme 120FPS",
    meta: "Android 11–15 Ready",
    price: null,
    unit: "",
    status: "soon",
    gradient: "linear-gradient(135deg, #f43f5e 0%, #be123c 100%)",
    description: "Custom resolution, shadow control, and ultra-smooth frame rate unlocker.",
    features: ["Custom Graphics Profiles", "Anti-Heating Mode", "Coming Soon"]
  },

  // Premium VPNs
  {
    id: "nord-vpn-10m",
    image: "images/nordvpn.png",
    page: "vpns",
    category: "Premium VPN",
    title: "NordVPN (10 Months)",
    meta: "60+ Countries • High Speed",
    price: 3.00,
    unit: "/ 10 mos",
    status: "live",
    gradient: "linear-gradient(135deg, #2563eb 0%, #1d4ed8 100%)",
    description: "Fast, encrypted browsing and streaming with 10-month premium access.",
    features: ["10 Months Full Access", "Ultra-Fast Streaming Servers", "No-Logs Privacy Protection"]
  },
  {
    id: "express-vpn",
    image: "images/expressvpn.png",
    page: "vpns",
    category: "Premium VPN",
    title: "ExpressVPN Premium",
    meta: "105 Countries • Ultra Fast",
    price: null,
    unit: "",
    status: "soon",
    gradient: "linear-gradient(135deg, #dc2626 0%, #991b1b 100%)",
    description: "Lightning-fast global servers for gaming, streaming, and privacy.",
    features: ["Lightway Protocol", "Multi-Device Support", "Coming Soon"]
  },
  {
    id: "surfshark-vpn",
    image: "images/nordvpn.png",
    page: "vpns",
    category: "Premium VPN",
    title: "Surfshark Unlimited",
    meta: "Unlimited Devices",
    price: null,
    unit: "",
    status: "soon",
    gradient: "linear-gradient(135deg, #06b6d4 0%, #0284c7 100%)",
    description: "CleanWeb ad-blocker and unlimited simultaneous connections.",
    features: ["CleanWeb Ad Blocker", "Unlimited Devices", "Coming Soon"]
  },

  // Free Fire Mods
  {
    id: "pato-team-1d",
    image: "images/freefire.png",
    page: "mods",
    category: "Free Fire Mod",
    title: "Pato Team (One Day)",
    meta: "1-Day Key • Instant Delivery",
    price: 0.20,
    unit: "/ 1 day",
    status: "live",
    gradient: "linear-gradient(135deg, #9333ea 0%, #ec4899 100%)",
    description: "1-day premium access key with fast setup and APK download link.",
    features: ["24-Hour Active Key", "Easy Setup Guide", "Instant Delivery"]
  },
  {
    id: "p2077king-1d",
    image: "images/freefire.png",
    page: "mods",
    category: "Free Fire Mod",
    title: "P2077king Premium (One Day)",
    meta: "1-Day Key • Lite & Smooth",
    price: 0.15,
    unit: "/ 1 day",
    status: "live",
    gradient: "linear-gradient(135deg, #e11d48 0%, #f59e0b 100%)",
    description: "1-day P2077king premium key optimized for smooth low-end & mid-range devices.",
    features: ["24-Hour Premium Key", "Low-RAM Friendly", "Instant Key Delivery"]
  },
  {
    id: "viperx-mod",
    image: "images/freefire.png",
    page: "mods",
    category: "Free Fire Mod",
    title: "ViperX Panel Pro",
    meta: "Weekly & Monthly Keys",
    price: null,
    unit: "",
    status: "soon",
    gradient: "linear-gradient(135deg, #4f46e5 0%, #06b6d4 100%)",
    description: "Upcoming weekly and monthly editions with cloud updates.",
    features: ["Cloud Auto-Update", "Weekly / Monthly Plans", "Coming Soon"]
  }
];

const PAGE_INFO = {
  home: { title: "All Featured Items", subtitle: "Apps, Courses, Game Boosters, VPNs, and Free Fire Mods — all in USD ($)" },
  courses: { title: "Online Courses", subtitle: "Dedicated learning page — master coding, design, and freelancing" },
  apps: { title: "Apps & AI Plans", subtitle: "Pro video editors, AI subscriptions, and direct app downloads" },
  boosters: { title: "Game Boosters", subtitle: "Boost FPS, lower ping, and optimize your gaming performance" },
  vpns: { title: "Premium VPNs", subtitle: "Secure, high-speed VPN plans at unbeatable USD prices" },
  mods: { title: "Free Fire Mods", subtitle: "1-Day premium keys and upcoming mod panels" }
};

let currentPage = "home";
let searchQuery = "";
let selectedPaymentMethod = "JazzCash / Easypaisa";
let cart = JSON.parse(localStorage.getItem("novahub_cart") || "[]");

const catalogGrid = document.getElementById("catalog-grid");
const heroBanner = document.getElementById("hero-banner");
const pageTitle = document.getElementById("page-title");
const pageSubtitle = document.getElementById("page-subtitle");
const searchInput = document.getElementById("search-input");
const cartCountEl = document.getElementById("cart-count");
const cartBackdrop = document.getElementById("cart-backdrop");
const cartItemsEl = document.getElementById("cart-items");
const cartTotalEl = document.getElementById("cart-total");
const cartFooterEl = document.getElementById("cart-footer");
const detailModal = document.getElementById("detail-modal");
const detailBody = document.getElementById("detail-modal-body");
const toastEl = document.getElementById("toast");

let toastTimer;
function showToast(msg) {
  toastEl.textContent = msg;
  toastEl.classList.add("show");
  clearTimeout(toastTimer);
  toastTimer = setTimeout(() => toastEl.classList.remove("show"), 2600);
}

window.switchPage = function (page) {
  currentPage = page;
  document.querySelectorAll(".nav-tab").forEach((t) => {
    t.classList.toggle("active", t.dataset.page === page);
  });
  heroBanner.style.display = page === "home" ? "grid" : "none";
  pageTitle.textContent = PAGE_INFO[page].title;
  pageSubtitle.textContent = PAGE_INFO[page].subtitle;
  document.getElementById("nav-links").classList.remove("open");
  renderCatalog();
};

function renderCatalog() {
  const q = searchQuery.trim().toLowerCase();
  const items = CATALOG.filter((item) => {
    const matchPage = currentPage === "home" || item.page === currentPage;
    const matchSearch =
      !q ||
      item.title.toLowerCase().includes(q) ||
      item.category.toLowerCase().includes(q) ||
      item.description.toLowerCase().includes(q);
    return matchPage && matchSearch;
  });

  if (!items.length) {
    catalogGrid.innerHTML = `<div style="grid-column:1/-1;text-align:center;padding:48px;background:var(--glass-bg);border:1px solid var(--glass-border);border-radius:16px;">No items found matching "${searchQuery}".</div>`;
    return;
  }

  catalogGrid.innerHTML = items
    .map((item) => {
      const isSoon = item.status === "soon";
      const inCart = cart.some((c) => c.id === item.id);
      return `
        <article class="item-card">
          <div class="item-banner" style="background: ${item.gradient};">
            <img class="item-photo" src="${item.image}" alt="${item.title}" loading="lazy" />
            <div class="item-badges">
              <span class="cat-badge">${item.category}</span>
              <span class="status-badge ${isSoon ? "status-soon" : "status-live"}">
                ${isSoon ? "Coming Soon" : "Available"}
              </span>
            </div>
            <h3>${item.title}</h3>
          </div>
          <div class="item-body">
            <div class="item-meta">${item.meta}</div>
            <p class="item-desc">${item.description}</p>
            <div class="item-footer">
              <div class="item-price">
                ${isSoon ? `<span style="font-size:0.95rem;color:var(--amber);">Coming Soon</span>` : `$${item.price.toFixed(2)} <small>${item.unit}</small>`}
              </div>
              <div class="item-actions">
                <button type="button" class="btn btn-glass btn-sm" onclick="openDetails('${item.id}')">Details</button>
                ${
                  isSoon
                    ? `<button type="button" class="btn btn-glass btn-sm" onclick="notifySoon('${item.title}')">Notify Me</button>`
                    : `<button type="button" class="btn btn-glow btn-sm" onclick="addToCart('${item.id}')">${inCart ? "In Cart" : "Buy / Get"}</button>`
                }
              </div>
            </div>
          </div>
        </article>
      `;
    })
    .join("");
}

window.notifySoon = function (title) {
  showToast(`We'll notify you as soon as ${title} launches!`);
};

window.openDetails = function (id) {
  const item = CATALOG.find((x) => x.id === id);
  if (!item) return;
  const isSoon = item.status === "soon";

  detailBody.innerHTML = `
    <span class="cat-badge" style="display:inline-block;margin-bottom:10px;">${item.category}</span>
    <h2 style="font-family:var(--font-display);margin-bottom:6px;">${item.title}</h2>
    <p style="color:var(--cyan);font-size:0.86rem;margin-bottom:14px;">${item.meta}</p>
    <p style="color:var(--text-soft);margin-bottom:16px;">${item.description}</p>
    <ul style="list-style:none;display:flex;flex-direction:column;gap:8px;margin-bottom:22px;">
      ${item.features.map((f) => `<li style="padding:10px 12px;background:rgba(255,255,255,0.05);border:1px solid var(--glass-border);border-radius:8px;font-size:0.9rem;">&#10003; ${f}</li>`).join("")}
    </ul>
    <div style="display:flex;align-items:center;justify-content:space-between;">
      <strong style="font-family:var(--font-display);font-size:1.35rem;">
        ${isSoon ? "Coming Soon" : `$${item.price.toFixed(2)} ${item.unit}`}
      </strong>
      ${
        isSoon
          ? `<button type="button" class="btn btn-glass" onclick="notifySoon('${item.title}');closeDetails();">Notify Me</button>`
          : `<button type="button" class="btn btn-glow" onclick="addToCart('${item.id}');closeDetails();">Add to Cart ($${item.price.toFixed(2)})</button>`
      }
    </div>
  `;
  detailModal.classList.add("open");
};

window.closeDetails = function () {
  detailModal.classList.remove("open");
};

function saveCart() {
  localStorage.setItem("novahub_cart", JSON.stringify(cart));
}

function updateCartUI() {
  cartCountEl.textContent = cart.length;
  if (!cart.length) {
    cartItemsEl.innerHTML = `<p style="color:var(--text-muted);text-align:center;padding:40px 0;">Your cart is empty.</p>`;
    cartFooterEl.style.display = "none";
    return;
  }
  cartFooterEl.style.display = "block";
  cartItemsEl.innerHTML = cart
    .map(
      (item) => `
      <div class="cart-item">
        <div>
          <h4>${item.title}</h4>
          <span>$${item.price.toFixed(2)} ${item.unit}</span>
        </div>
        <button type="button" class="remove-btn" onclick="removeFromCart('${item.id}')">Remove</button>
      </div>
    `
    )
    .join("");

  const total = cart.reduce((sum, item) => sum + item.price, 0);
  cartTotalEl.textContent = `$${total.toFixed(2)}`;
}

window.addToCart = function (id) {
  const item = CATALOG.find((x) => x.id === id);
  if (!item || item.status === "soon") return;
  if (cart.some((c) => c.id === id)) {
    cartBackdrop.classList.add("open");
    return;
  }
  cart.push(item);
  saveCart();
  updateCartUI();
  renderCatalog();
  showToast(`Added ${item.title} ($${item.price.toFixed(2)}) to cart`);
};

window.removeFromCart = function (id) {
  cart = cart.filter((c) => c.id !== id);
  saveCart();
  updateCartUI();
  renderCatalog();
};

// Event Listeners
document.querySelectorAll(".nav-tab, .brand").forEach((btn) => {
  btn.addEventListener("click", (e) => {
    e.preventDefault();
    if (btn.dataset.page) switchPage(btn.dataset.page);
  });
});

searchInput.addEventListener("input", (e) => {
  searchQuery = e.target.value;
  renderCatalog();
});

document.getElementById("open-cart-btn").addEventListener("click", () => cartBackdrop.classList.add("open"));
document.getElementById("close-cart-btn").addEventListener("click", () => cartBackdrop.classList.remove("open"));
cartBackdrop.addEventListener("click", (e) => {
  if (e.target === cartBackdrop) cartBackdrop.classList.remove("open");
});

document.getElementById("close-detail-btn").addEventListener("click", closeDetails);
detailModal.addEventListener("click", (e) => {
  if (e.target === detailModal) closeDetails();
});

document.getElementById("mobile-menu-btn").addEventListener("click", () => {
  document.getElementById("nav-links").classList.toggle("open");
});

// Payment Method Switcher
const paymentInfoBox = document.getElementById("payment-info-box");
const PAYMENT_HINTS = {
  "JazzCash / Easypaisa": "Send USD equivalent to <strong>JazzCash: 0300-0000000</strong> and enter your Transaction ID below.",
  "Binance Pay / USDT": "Send USDT (TRC20) to <strong>TXyz...YourWalletAddress</strong> or Binance Pay ID <strong>12345678</strong>.",
  "Card / Stripe": "Connect your real Stripe Checkout link or Payment Gateway API inside <code>script.js</code>."
};

document.getElementById("payment-methods").addEventListener("click", (e) => {
  const btn = e.target.closest(".pay-method");
  if (!btn) return;
  document.querySelectorAll(".pay-method").forEach((b) => b.classList.remove("active"));
  btn.classList.add("active");
  selectedPaymentMethod = btn.dataset.method;
  paymentInfoBox.innerHTML = PAYMENT_HINTS[selectedPaymentMethod];
});

// Checkout Submit
document.getElementById("payment-form").addEventListener("submit", (e) => {
  e.preventDefault();
  const name = document.getElementById("buyer-name").value.trim();
  const total = cart.reduce((s, i) => s + i.price, 0).toFixed(2);
  cart = [];
  saveCart();
  updateCartUI();
  renderCatalog();
  cartBackdrop.classList.remove("open");
  e.target.reset();
  showToast(`Order ($${total}) submitted via ${selectedPaymentMethod} for ${name}!`);
});

// Initialize
renderCatalog();
updateCartUI();
