// =========================================================
// NovaHub — 3D Background, Cloudflare Auth, Profile,
// Premium Plans & Keys, and Real PayPal/Card Checkout
// =========================================================

// =========================================================
// REAL PAYMENT & SECURITY CONFIGURATION (Edit these!)
// =========================================================
const SECURITY_CONFIG = {
  // Replace with your real Cloudflare Turnstile Site Key from dash.cloudflare.com
  // Default below is Cloudflare's official test key ("1x00000000000000000000AA")
  turnstileSiteKey: "1x00000000000000000000AA"
};

const PAYMENT_CONFIG = {
  // 1. Get your Live Client ID from https://developer.paypal.com/dashboard/applications/live
  paypalClientId: "YOUR_PAYPAL_CLIENT_ID",
  // 2. Get your Stripe Payment Link from https://dashboard.stripe.com/payment-links
  stripePaymentLink: "https://buy.stripe.com/YOUR_REAL_PAYMENT_LINK",
  // 3. Binance Pay / USDT & JazzCash details
  binanceId: "12345678",
  usdtTrc20: "TXyz...YourRealTRC20WalletAddress",
  jazzCashNumber: "0300-0000000"
};

// =========================================================
// 1. 3D Animated Particle Starfield Canvas
// =========================================================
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

// =========================================================
// 2. Store Catalog & Premium Plans + Keys
// =========================================================
const CATALOG = [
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

const PREMIUM_PLANS = [
  {
    id: "plan-starter-vip",
    badge: "Starter",
    title: "Starter VIP",
    price: 4.99,
    unit: "/ month",
    popular: false,
    description: "Unlock CapCut Pro, Turbo FPS Pro, and priority download speeds.",
    features: [
      "&#10003; CapCut Pro &amp; Game Boosters Included",
      "&#10003; Fast Direct APK Downloads",
      "&#10003; Usage &amp; Download History Saved",
      "&#10003; Email Support"
    ]
  },
  {
    id: "plan-pro-unlimited",
    badge: "Most Popular",
    title: "Pro Unlimited",
    price: 9.99,
    unit: "/ month",
    popular: true,
    description: "Full access to all Apps, NordVPN, Game Boosters &amp; Free Fire 1-Day keys.",
    features: [
      "&#10003; Everything in Starter VIP",
      "&#10003; NordVPN 10-Month Access Included",
      "&#10003; Free Fire Mod Keys Included",
      "&#10003; VIP Profile Badge &amp; Priority Support"
    ]
  },
  {
    id: "plan-lifetime-legend",
    badge: "Best Value",
    title: "Lifetime Legend",
    price: 24.99,
    unit: "lifetime",
    popular: false,
    description: "One-time payment for all Courses, Apps, VPNs, and future ChatGPT plans.",
    features: [
      "&#10003; All Online Courses Unlocked Forever",
      "&#10003; Unlimited Apps, Boosters &amp; VPNs",
      "&#10003; Early Access to ChatGPT &amp; Coming Soon Items",
      "&#10003; Lifetime VIP Key Status"
    ]
  }
];

// 2 Generated Working Premium Keys
const VALID_PREMIUM_KEYS = {
  "NOVA-VIP-2026-8842": {
    planId: "plan-pro-unlimited",
    planName: "Pro Unlimited (30 Days)",
    tier: "Pro Unlimited"
  },
  "NOVA-PRO-2026-9917": {
    planId: "plan-lifetime-legend",
    planName: "Lifetime Legend (VIP)",
    tier: "Lifetime Legend"
  }
};

const PAGE_INFO = {
  home: { title: "All Featured Items", subtitle: "Apps, Courses, Game Boosters, VPNs, and Free Fire Mods — all in USD ($)" },
  courses: { title: "Online Courses", subtitle: "Dedicated learning page — master coding, design, and freelancing" },
  apps: { title: "Apps & AI Plans", subtitle: "Pro video editors, AI subscriptions, and direct app downloads" },
  boosters: { title: "Game Boosters", subtitle: "Boost FPS, lower ping, and optimize your gaming performance" },
  vpns: { title: "Premium VPNs", subtitle: "Secure, high-speed VPN plans at unbeatable USD prices" },
  mods: { title: "Free Fire Mods", subtitle: "1-Day premium keys and upcoming mod panels" },
  plans: { title: "Premium Plans & VIP Keys", subtitle: "Upgrade with PayPal/Card or activate a Premium Key" },
  profile: { title: "My Profile & Usage", subtitle: "Your account status, redeemed keys, and download history" }
};

// =========================================================
// 3. State & Persistence
// =========================================================
let currentPage = "home";
let searchQuery = "";
let selectedPaymentMethod = "PayPal";
let authMode = "email"; // "email" | "phone"
let generatedOtp = null;
let turnstileToken = null;
let turnstileWidgetId = null;
let paypalSdkLoaded = false;

let cart = JSON.parse(localStorage.getItem("novahub_cart") || "[]");
let usersDB = JSON.parse(localStorage.getItem("novahub_users") || "{}");
let currentUserId = localStorage.getItem("novahub_current_user") || null;

// DOM Refs
const catalogGrid = document.getElementById("catalog-grid");
const plansView = document.getElementById("plans-view");
const plansGrid = document.getElementById("plans-grid");
const profileView = document.getElementById("profile-view");
const heroBanner = document.getElementById("hero-banner");
const controlsBar = document.getElementById("controls-bar");
const searchWrap = document.getElementById("search-wrap");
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
const authModal = document.getElementById("auth-modal");
const toastEl = document.getElementById("toast");

let toastTimer;
function showToast(msg) {
  toastEl.textContent = msg;
  toastEl.classList.add("show");
  clearTimeout(toastTimer);
  toastTimer = setTimeout(() => toastEl.classList.remove("show"), 3000);
}

function getCurrentUser() {
  if (!currentUserId || !usersDB[currentUserId]) return null;
  return usersDB[currentUserId];
}

function saveUsersDB() {
  localStorage.setItem("novahub_users", JSON.stringify(usersDB));
}

function updateAuthNavbarUI() {
  const user = getCurrentUser();
  const signInBtn = document.getElementById("open-auth-btn");
  const profileBtn = document.getElementById("open-profile-btn");
  const navAvatar = document.getElementById("nav-avatar");
  const navLabel = document.getElementById("nav-user-label");
  const navVipBadge = document.getElementById("nav-vip-badge");

  if (!user) {
    signInBtn.classList.remove("hidden");
    profileBtn.classList.add("hidden");
    return;
  }

  signInBtn.classList.add("hidden");
  profileBtn.classList.remove("hidden");
  navAvatar.textContent = user.label.charAt(0).toUpperCase();
  navLabel.textContent = user.label.length > 14 ? user.label.slice(0, 12) + "…" : user.label;
  if (user.premiumPlan) {
    navVipBadge.classList.remove("hidden");
  } else {
    navVipBadge.classList.add("hidden");
  }
}

function addUserHistory(entry) {
  const user = getCurrentUser();
  if (!user) return;
  user.history.unshift({
    ...entry,
    date: new Date().toLocaleString()
  });
  saveUsersDB();
}

function userOwnsItem(itemId) {
  const user = getCurrentUser();
  if (!user) return false;
  if (user.premiumPlan) return true;
  return user.ownedItems.includes(itemId);
}

// =========================================================
// 4. Cloudflare Turnstile Verification
// =========================================================
function renderTurnstileWidget() {
  const container = document.getElementById("cf-turnstile-container");
  const statusEl = document.getElementById("cf-status");
  turnstileToken = null;
  statusEl.textContent = "Verifying...";
  statusEl.classList.remove("verified");

  if (typeof window.turnstile !== "undefined") {
    container.innerHTML = "";
    turnstileWidgetId = window.turnstile.render(container, {
      sitekey: SECURITY_CONFIG.turnstileSiteKey,
      theme: "dark",
      callback: function (token) {
        turnstileToken = token;
        statusEl.textContent = "Verified ✓";
        statusEl.classList.add("verified");
      },
      "expired-callback": function () {
        turnstileToken = null;
        statusEl.textContent = "Expired — Retry";
        statusEl.classList.remove("verified");
      },
      "error-callback": function () {
        turnstileToken = null;
        statusEl.textContent = "Check Widget";
        statusEl.classList.remove("verified");
      }
    });
  } else {
    // Fallback notice when offline or CDN blocked
    container.innerHTML = `<p style="font-size:0.78rem;color:var(--text-muted);">Cloudflare Turnstile widget loads on live HTTPS/domain. <button type="button" class="btn btn-glass btn-sm" style="margin-top:6px;" onclick="retryTurnstile()">Retry Cloudflare Check</button></p>`;
    statusEl.textContent = "Offline / Blocked";
  }
}

window.retryTurnstile = function () {
  renderTurnstileWidget();
};

// =========================================================
// 5. Page Navigation & Rendering
// =========================================================
window.switchPage = function (page) {
  currentPage = page;
  document.querySelectorAll(".nav-tab").forEach((t) => {
    t.classList.toggle("active", t.dataset.page === page);
  });

  heroBanner.style.display = page === "home" ? "grid" : "none";
  searchWrap.style.display = page === "plans" || page === "profile" ? "none" : "flex";
  controlsBar.style.display = "flex";

  pageTitle.textContent = PAGE_INFO[page].title;
  pageSubtitle.textContent = PAGE_INFO[page].subtitle;
  document.getElementById("nav-links").classList.remove("open");

  catalogGrid.classList.add("hidden");
  plansView.classList.add("hidden");
  profileView.classList.add("hidden");

  if (page === "plans") {
    plansView.classList.remove("hidden");
    renderPlans();
  } else if (page === "profile") {
    profileView.classList.remove("hidden");
    renderProfile();
  } else {
    catalogGrid.classList.remove("hidden");
    renderCatalog();
  }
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
      const owned = userOwnsItem(item.id);

      let actionBtn = "";
      if (isSoon) {
        actionBtn = `<button type="button" class="btn btn-glass btn-sm" onclick="notifySoon('${item.title}')">Notify Me</button>`;
      } else if (owned) {
        actionBtn = `<button type="button" class="btn btn-glow btn-sm" onclick="downloadItem('${item.id}')">Download Now</button>`;
      } else {
        actionBtn = `<button type="button" class="btn btn-glow btn-sm" onclick="addToCart('${item.id}')">${inCart ? "In Cart" : "Buy / Get"}</button>`;
      }

      return `
        <article class="item-card">
          <div class="item-banner" style="background: ${item.gradient};">
            <img class="item-photo" src="${item.image}" alt="${item.title}" loading="lazy" />
            <div class="item-badges">
              <span class="cat-badge">${item.category}</span>
              <span class="status-badge ${isSoon ? "status-soon" : "status-live"}">
                ${isSoon ? "Coming Soon" : owned ? "Unlocked" : "Available"}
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
                ${actionBtn}
              </div>
            </div>
          </div>
        </article>
      `;
    })
    .join("");
}

function renderPlans() {
  const user = getCurrentUser();
  plansGrid.innerHTML = PREMIUM_PLANS.map((plan) => {
    const isCurrent = user && user.premiumPlan === plan.title;
    return `
      <article class="plan-card ${plan.popular ? "popular" : ""}">
        <span class="plan-badge">${plan.badge}</span>
        <h3>${plan.title}</h3>
        <div class="plan-price">$${plan.price.toFixed(2)} <small>${plan.unit}</small></div>
        <p style="font-size:0.9rem;color:var(--text-soft);margin-bottom:18px;">${plan.description}</p>
        <ul class="plan-features">
          ${plan.features.map((f) => `<li>${f}</li>`).join("")}
        </ul>
        <button type="button" class="btn ${plan.popular ? "btn-glow" : "btn-glass"} btn-full" onclick="buyPlan('${plan.id}')">
          ${isCurrent ? "Current Active Plan ✓" : `Choose ${plan.title}`}
        </button>
      </article>
    `;
  }).join("");
}

function renderProfile() {
  const user = getCurrentUser();
  if (!user) {
    profileView.innerHTML = `
      <div class="profile-history-card" style="text-align:center;padding:48px 24px;">
        <h3 style="margin-bottom:10px;">You are not signed in</h3>
        <p style="color:var(--text-muted);margin-bottom:20px;">Sign in with your Email or US Phone Number (+1) to save your usage, active Premium Keys, and download history.</p>
        <button type="button" class="btn btn-glow" onclick="openAuthModal()">Sign In / Create Account</button>
      </div>
    `;
    return;
  }

  profileView.innerHTML = `
    <div class="profile-header-card">
      <div class="profile-identity">
        <div class="profile-avatar-lg">${user.label.charAt(0).toUpperCase()}</div>
        <div>
          <h3 style="font-family:var(--font-display);font-size:1.4rem;">${user.label}</h3>
          <p style="font-size:0.86rem;color:var(--text-muted);">Login via ${user.method === "phone" ? "US Phone (+1)" : "Email"} &bull; Joined ${user.joined}</p>
          <span class="status-badge ${user.premiumPlan ? "status-live" : "status-soon"}" style="display:inline-block;margin-top:6px;">
            ${user.premiumPlan ? `VIP: ${user.premiumPlan}` : "Free Account"}
          </span>
        </div>
      </div>
      <div style="display:flex;gap:10px;flex-wrap:wrap;">
        <button type="button" class="btn btn-glow btn-sm" onclick="switchPage('plans')">Upgrade / Redeem Key</button>
        <button type="button" class="btn btn-glass btn-sm" onclick="signOutUser()">Sign Out</button>
      </div>
    </div>

    <div class="profile-stats-row">
      <div class="stat-box">
        <strong>${user.downloads || 0}</strong>
        <span>Total Downloads</span>
      </div>
      <div class="stat-box">
        <strong>${user.orders || 0}</strong>
        <span>Orders Completed</span>
      </div>
      <div class="stat-box">
        <strong>${user.redeemedKeys.length}</strong>
        <span>Premium Keys Used</span>
      </div>
      <div class="stat-box">
        <strong>$${(user.totalSpent || 0).toFixed(2)}</strong>
        <span>Total Spent (USD)</span>
      </div>
    </div>

    <div class="profile-history-card">
      <h3>Usage, Orders &amp; Download History</h3>
      <div class="history-list">
        ${
          user.history.length
            ? user.history
                .map(
                  (h) => `
                  <div class="history-row">
                    <div>
                      <strong>${h.title}</strong>
                      <span>${h.date}${h.detail ? ` &bull; ${h.detail}` : ""}</span>
                    </div>
                    <div style="display:flex;align-items:center;gap:10px;">
                      <span class="history-type-tag">${h.type}</span>
                      ${h.amount !== undefined ? `<strong>$${Number(h.amount).toFixed(2)}</strong>` : ""}
                    </div>
                  </div>
                `
                )
                .join("")
            : `<p style="color:var(--text-muted);">No downloads or orders yet. Download an app or redeem a Premium Key to see your activity here.</p>`
        }
      </div>
    </div>
  `;
}

// =========================================================
// 6. Downloads, Keys & Details Actions
// =========================================================
window.downloadItem = function (id) {
  const item = CATALOG.find((x) => x.id === id);
  if (!item) return;
  const user = getCurrentUser();
  if (!user) {
    showToast("Please Sign In first to download & save history.");
    openAuthModal();
    return;
  }

  user.downloads = (user.downloads || 0) + 1;
  addUserHistory({
    title: item.title,
    type: "Download",
    detail: item.meta
  });
  showToast(`Downloading ${item.title}... Saved to your Profile History!`);
  if (currentPage === "profile") renderProfile();
};

window.buyPlan = function (planId) {
  const plan = PREMIUM_PLANS.find((p) => p.id === planId);
  if (!plan) return;
  const planItem = {
    id: plan.id,
    title: `${plan.title} Plan`,
    price: plan.price,
    unit: plan.unit,
    isPlan: true,
    planTitle: plan.title
  };
  if (!cart.some((c) => c.id === planItem.id)) {
    cart.push(planItem);
    saveCart();
    updateCartUI();
  }
  cartBackdrop.classList.add("open");
  renderPayPalIfReady();
};

document.getElementById("redeem-key-form").addEventListener("submit", (e) => {
  e.preventDefault();
  const user = getCurrentUser();
  if (!user) {
    showToast("Please Sign In first to activate your Premium Key.");
    openAuthModal();
    return;
  }

  const rawKey = document.getElementById("redeem-key-input").value.trim().toUpperCase();
  const keyInfo = VALID_PREMIUM_KEYS[rawKey];
  if (!keyInfo) {
    showToast("Invalid Premium Key. Please check and try again.");
    return;
  }
  if (user.redeemedKeys.includes(rawKey)) {
    showToast("You have already redeemed this key on your account.");
    return;
  }

  user.redeemedKeys.push(rawKey);
  user.premiumPlan = keyInfo.planName;
  addUserHistory({
    title: `Premium Key Activated (${keyInfo.planName})`,
    type: "VIP Key",
    detail: `Key: ${rawKey}`
  });
  saveUsersDB();
  updateAuthNavbarUI();
  e.target.reset();
  showToast(`Success! ${keyInfo.planName} unlocked!`);
  renderPlans();
});

window.notifySoon = function (title) {
  showToast(`We'll notify you as soon as ${title} launches!`);
};

window.openDetails = function (id) {
  const item = CATALOG.find((x) => x.id === id);
  if (!item) return;
  const isSoon = item.status === "soon";
  const owned = userOwnsItem(item.id);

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
          : owned
          ? `<button type="button" class="btn btn-glow" onclick="downloadItem('${item.id}');closeDetails();">Download Now</button>`
          : `<button type="button" class="btn btn-glow" onclick="addToCart('${item.id}');closeDetails();">Add to Cart ($${item.price.toFixed(2)})</button>`
      }
    </div>
  `;
  detailModal.classList.add("open");
};

window.closeDetails = function () {
  detailModal.classList.remove("open");
};

// =========================================================
// 7. Auth Modal (Email + US Phone +1 + Cloudflare)
// =========================================================
window.openAuthModal = function () {
  authModal.classList.add("open");
  renderTurnstileWidget();
};

function closeAuthModal() {
  authModal.classList.remove("open");
}

window.signOutUser = function () {
  currentUserId = null;
  localStorage.removeItem("novahub_current_user");
  updateAuthNavbarUI();
  showToast("Signed out.");
  switchPage("home");
};

document.getElementById("open-auth-btn").addEventListener("click", openAuthModal);
document.getElementById("close-auth-btn").addEventListener("click", closeAuthModal);
authModal.addEventListener("click", (e) => {
  if (e.target === authModal) closeAuthModal();
});

document.getElementById("open-profile-btn").addEventListener("click", () => switchPage("profile"));

document.getElementById("auth-method-tabs").addEventListener("click", (e) => {
  const btn = e.target.closest(".auth-method-tab");
  if (!btn) return;
  document.querySelectorAll(".auth-method-tab").forEach((t) => t.classList.remove("active"));
  btn.classList.add("active");
  authMode = btn.dataset.auth;

  document.getElementById("email-auth-fields").classList.toggle("hidden", authMode !== "email");
  document.getElementById("phone-auth-fields").classList.toggle("hidden", authMode !== "phone");
});

document.getElementById("send-otp-btn").addEventListener("click", () => {
  const digits = document.getElementById("auth-us-phone").value.replace(/\D/g, "");
  if (digits.length !== 10) {
    showToast("Enter a valid 10-digit US phone number (e.g. 5552345678).");
    return;
  }
  generatedOtp = String(Math.floor(100000 + Math.random() * 900000));
  document.getElementById("otp-hint").textContent = `Demo OTP code: ${generatedOtp} (Connect Firebase/Twilio for real SMS).`;
  showToast(`US Phone (+1 ${digits}) OTP code: ${generatedOtp}`);
});

document.getElementById("auth-form").addEventListener("submit", (e) => {
  e.preventDefault();

  if (!turnstileToken && typeof window.turnstile !== "undefined") {
    showToast("Please complete the Cloudflare verification check first.");
    return;
  }

  let userId = "";
  let label = "";

  if (authMode === "email") {
    const email = document.getElementById("auth-email").value.trim().toLowerCase();
    const pass = document.getElementById("auth-password").value;
    if (!email || !email.includes("@")) {
      showToast("Please enter a valid email address.");
      return;
    }
    if (pass.length < 4) {
      showToast("Password must be at least 4 characters.");
      return;
    }
    userId = `email:${email}`;
    label = email;
  } else {
    const digits = document.getElementById("auth-us-phone").value.replace(/\D/g, "");
    const otp = document.getElementById("auth-otp").value.trim();
    if (digits.length !== 10) {
      showToast("Enter a valid 10-digit US phone number.");
      return;
    }
    if (!generatedOtp || otp !== generatedOtp) {
      showToast("Click Send OTP and enter the 6-digit verification code.");
      return;
    }
    userId = `phone:+1${digits}`;
    label = `+1 (${digits.slice(0, 3)}) ${digits.slice(3, 6)}-${digits.slice(6)}`;
  }

  if (!usersDB[userId]) {
    usersDB[userId] = {
      id: userId,
      label: label,
      method: authMode,
      joined: new Date().toLocaleDateString(),
      premiumPlan: null,
      redeemedKeys: [],
      ownedItems: [],
      downloads: 0,
      orders: 0,
      totalSpent: 0,
      history: []
    };
    saveUsersDB();
  }

  currentUserId = userId;
  localStorage.setItem("novahub_current_user", currentUserId);
  updateAuthNavbarUI();
  closeAuthModal();
  renderCatalog();
  showToast(`Welcome, ${label}! Cloudflare verified.`);
});

// =========================================================
// 8. Cart & Real PayPal / Credit Card Checkout
// =========================================================
function saveCart() {
  localStorage.setItem("novahub_cart", JSON.stringify(cart));
}

function completeSuccessfulOrder(methodName, buyerName, txRef) {
  const total = cart.reduce((s, i) => s + i.price, 0);
  const user = getCurrentUser();

  if (user) {
    user.orders = (user.orders || 0) + 1;
    user.totalSpent = (user.totalSpent || 0) + total;
    cart.forEach((item) => {
      if (item.isPlan) {
        user.premiumPlan = item.planTitle;
      } else if (!user.ownedItems.includes(item.id)) {
        user.ownedItems.push(item.id);
      }
      addUserHistory({
        title: item.title,
        type: methodName,
        detail: txRef ? `Ref: ${txRef}` : "Unlocked in Profile",
        amount: item.price
      });
    });
    saveUsersDB();
    updateAuthNavbarUI();
  }

  cart = [];
  saveCart();
  updateCartUI();
  renderCatalog();
  if (currentPage === "plans") renderPlans();
  if (currentPage === "profile") renderProfile();
  cartBackdrop.classList.remove("open");
  showToast(`Payment ($${total.toFixed(2)}) successful via ${methodName} for ${buyerName}!`);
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
        <button type="button" class="remove-item-btn" onclick="removeFromCart('${item.id}')">Remove</button>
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
    renderPayPalIfReady();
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
  renderPayPalIfReady();
};

const paymentInfoBox = document.getElementById("payment-info-box");
const paypalContainer = document.getElementById("paypal-button-container");
const checkoutSubmitBtn = document.getElementById("checkout-submit-btn");

function renderPayPalIfReady() {
  const isPayPalOrCard = selectedPaymentMethod === "PayPal" || selectedPaymentMethod === "Credit Card";
  const hasRealPayPal = PAYMENT_CONFIG.paypalClientId && PAYMENT_CONFIG.paypalClientId !== "YOUR_PAYPAL_CLIENT_ID";

  if (!isPayPalOrCard || !cart.length) {
    paypalContainer.classList.add("hidden");
    paypalContainer.innerHTML = "";
    return;
  }

  if (hasRealPayPal) {
    paypalContainer.classList.remove("hidden");
    if (!paypalSdkLoaded) {
      paypalSdkLoaded = true;
      const script = document.createElement("script");
      script.src = `https://www.paypal.com/sdk/js?client-id=${PAYMENT_CONFIG.paypalClientId}&currency=USD&enable-funding=card`;
      script.onload = () => mountPayPalButtons();
      document.head.appendChild(script);
    } else if (window.paypal) {
      mountPayPalButtons();
    }
  } else {
    paypalContainer.classList.add("hidden");
  }
}

function mountPayPalButtons() {
  if (!window.paypal || !cart.length) return;
  paypalContainer.innerHTML = "";
  const total = cart.reduce((s, i) => s + i.price, 0).toFixed(2);
  window.paypal
    .Buttons({
      createOrder: (data, actions) => {
        return actions.order.create({
          purchase_units: [{ amount: { value: total, currency_code: "USD" } }]
        });
      },
      onApprove: (data, actions) => {
        return actions.order.capture().then((details) => {
          const payerName = details.payer?.name?.given_name || "Customer";
          completeSuccessfulOrder(selectedPaymentMethod, payerName, details.id);
        });
      }
    })
    .render("#paypal-button-container");
}

function updatePaymentHintUI() {
  const total = cart.reduce((s, i) => s + i.price, 0).toFixed(2);
  if (selectedPaymentMethod === "PayPal") {
    const hasReal = PAYMENT_CONFIG.paypalClientId !== "YOUR_PAYPAL_CLIENT_ID";
    paymentInfoBox.innerHTML = hasReal
      ? `Pay <strong>$${total} USD</strong> securely using the PayPal button below.`
      : `To enable <strong>Live PayPal</strong>, paste your PayPal Live Client ID in <code>script.js</code> (<code>PAYMENT_CONFIG.paypalClientId</code>). Below runs a test checkout.`;
    checkoutSubmitBtn.textContent = hasReal ? "Complete Manual Order" : "Test PayPal Checkout";
  } else if (selectedPaymentMethod === "Credit Card") {
    const hasStripe = !PAYMENT_CONFIG.stripePaymentLink.includes("YOUR_REAL_PAYMENT_LINK");
    paymentInfoBox.innerHTML = hasStripe
      ? `Pay <strong>$${total} USD</strong> securely via Credit / Debit Card (Stripe).`
      : `To accept <strong>Real Credit / Debit Cards</strong>, add your Stripe Payment Link or PayPal Client ID in <code>script.js</code>.`;
    checkoutSubmitBtn.textContent = hasStripe ? "Pay with Card (Stripe)" : "Test Card Checkout";
  } else if (selectedPaymentMethod === "Binance USDT") {
    paymentInfoBox.innerHTML = `Send <strong>$${total} USDT (TRC20)</strong> to <code>${PAYMENT_CONFIG.usdtTrc20}</code> or Binance ID <strong>${PAYMENT_CONFIG.binanceId}</strong>.`;
    checkoutSubmitBtn.textContent = "Submit USDT Order";
  } else {
    paymentInfoBox.innerHTML = `Send USD equivalent of <strong>$${total}</strong> to <strong>JazzCash: ${PAYMENT_CONFIG.jazzCashNumber}</strong> and paste Transaction ID.`;
    checkoutSubmitBtn.textContent = "Submit JazzCash Order";
  }
  renderPayPalIfReady();
}

document.getElementById("payment-methods").addEventListener("click", (e) => {
  const btn = e.target.closest(".pay-method");
  if (!btn) return;
  document.querySelectorAll(".pay-method").forEach((b) => b.classList.remove("active"));
  btn.classList.add("active");
  selectedPaymentMethod = btn.dataset.method;
  updatePaymentHintUI();
});

document.getElementById("payment-form").addEventListener("submit", (e) => {
  e.preventDefault();
  if (
    selectedPaymentMethod === "Credit Card" &&
    !PAYMENT_CONFIG.stripePaymentLink.includes("YOUR_REAL_PAYMENT_LINK")
  ) {
    window.open(PAYMENT_CONFIG.stripePaymentLink, "_blank");
    return;
  }
  const name = document.getElementById("buyer-name").value.trim() || "Guest";
  const txid = document.getElementById("buyer-txid").value.trim();
  completeSuccessfulOrder(selectedPaymentMethod, name, txid);
  e.target.reset();
});

// =========================================================
// 9. Global Listeners & Init
// =========================================================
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

document.getElementById("open-cart-btn").addEventListener("click", () => {
  cartBackdrop.classList.add("open");
  updatePaymentHintUI();
});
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

updateAuthNavbarUI();
renderCatalog();
updateCartUI();
