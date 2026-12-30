// =========================================================
// NovaHub Winterland — 3D Snow, Cloudflare Auth, Profile,
// 5 Shop-Pro Keys, 4s Redirect Download & PayPal/Card Popup
// =========================================================

const SECURITY_CONFIG = {
  // Replace with your Cloudflare Turnstile Site Key from dash.cloudflare.com
  turnstileSiteKey: "1x00000000000000000000AA"
};

const WHATSAPP_NUMBER = "+44 7700 174593";
const WHATSAPP_URL = "https://wa.me/447700174593";
const CAPCUT_MOD_URL = "https://liteapks.com/download/capcut-311";

// =========================================================
// 1. Magical Winterland 3D Falling Snow Canvas
// =========================================================
let snowBurstMultiplier = 1;

(function initWinterSnow3D() {
  const canvas = document.getElementById("bg-3d-canvas");
  const ctx = canvas.getContext("2d");
  let width, height;
  const flakes = [];
  const FLAKE_COUNT = 160;
  const tintPalette = ["#ffffff", "#e0f2fe", "#bae6fd", "#f5d0fe", "#fde68a"];
  let mouseX = 0;

  function resize() {
    width = canvas.width = window.innerWidth;
    height = canvas.height = window.innerHeight;
  }
  window.addEventListener("resize", resize);
  resize();

  window.addEventListener("mousemove", (e) => {
    mouseX = (e.clientX / width - 0.5) * 1.6;
  });

  for (let i = 0; i < FLAKE_COUNT; i++) {
    flakes.push({
      x: Math.random() * width,
      y: Math.random() * height,
      z: Math.random() * 3 + 0.5,
      r: Math.random() * 3.2 + 1.1,
      drift: Math.random() * Math.PI * 2,
      color: tintPalette[i % tintPalette.length]
    });
  }

  function animate() {
    ctx.clearRect(0, 0, width, height);

    for (const f of flakes) {
      f.drift += 0.018;
      f.y += (0.65 + f.z * 0.65) * snowBurstMultiplier;
      f.x += Math.sin(f.drift) * 0.65 + mouseX * f.z * 0.45;

      if (f.y > height + 10) {
        f.y = -10;
        f.x = Math.random() * width;
      }
      if (f.x > width + 10) f.x = -10;
      if (f.x < -10) f.x = width + 10;

      ctx.beginPath();
      ctx.arc(f.x, f.y, f.r * (f.z * 0.45), 0, Math.PI * 2);
      ctx.fillStyle = f.color;
      ctx.globalAlpha = Math.min(0.95, 0.35 + f.z * 0.22);
      ctx.shadowBlur = f.z > 2 ? 8 : 0;
      ctx.shadowColor = "#bae6fd";
      ctx.fill();
    }
    ctx.globalAlpha = 1;
    ctx.shadowBlur = 0;
    requestAnimationFrame(animate);
  }
  animate();
})();

// =========================================================
// 2. Web Audio Sound Effects (No external audio files needed)
// =========================================================
function playWinterChime() {
  try {
    const AudioCtx = window.AudioContext || window.webkitAudioContext;
    const ctx = new AudioCtx();
    const notes = [523.25, 659.25, 783.99, 1046.5, 1318.51]; // C5 major sparkle
    notes.forEach((freq, idx) => {
      const osc = ctx.createOscillator();
      const gain = ctx.createGain();
      osc.type = "sine";
      osc.frequency.setValueAtTime(freq, ctx.currentTime + idx * 0.09);
      gain.gain.setValueAtTime(0.001, ctx.currentTime + idx * 0.09);
      gain.gain.exponentialRampToValueAtTime(0.16, ctx.currentTime + idx * 0.09 + 0.04);
      gain.gain.exponentialRampToValueAtTime(0.001, ctx.currentTime + idx * 0.09 + 0.9);
      osc.connect(gain);
      gain.connect(ctx.destination);
      osc.start(ctx.currentTime + idx * 0.09);
      osc.stop(ctx.currentTime + idx * 0.09 + 0.95);
    });
  } catch (e) {
    // Ignore if audio context is blocked
  }
}

function playFadeEndChime() {
  try {
    const AudioCtx = window.AudioContext || window.webkitAudioContext;
    const ctx = new AudioCtx();
    const osc = ctx.createOscillator();
    const gain = ctx.createGain();
    osc.type = "triangle";
    osc.frequency.setValueAtTime(880, ctx.currentTime);
    osc.frequency.exponentialRampToValueAtTime(440, ctx.currentTime + 0.45);
    gain.gain.setValueAtTime(0.15, ctx.currentTime);
    gain.gain.exponentialRampToValueAtTime(0.001, ctx.currentTime + 0.5);
    osc.connect(gain);
    gain.connect(ctx.destination);
    osc.start();
    osc.stop(ctx.currentTime + 0.52);
  } catch (e) {
    // Ignore if blocked
  }
}

// =========================================================
// 3. Store Catalog, 5 Shop-Pro Keys & Plans (All USD $)
// =========================================================
const CATALOG = [
  // Page 1: Apps & Courses Combined
  {
    id: "capcut-mod-apk",
    image: "images/capcut.png",
    page: "apps-courses",
    category: "Mod App",
    title: "CapCut Mod APK",
    meta: "v13.5 Pro Unlocked • Direct APK",
    price: 1.00,
    unit: "one-time",
    proFree: true,
    redirectUrl: CAPCUT_MOD_URL,
    status: "live",
    gradient: "linear-gradient(135deg, #0284c7 0%, #4f46e5 100%)",
    description: "Premium CapCut Mod APK with all Pro templates, filters, and 4K export. Free for Pro Key members!",
    features: ["FREE with any Shop-Pro Key or Plan", "4-Second Verified Safe Redirect", "No Watermark & 4K Export Unlocked"]
  },
  {
    id: "capcut-pro",
    image: "images/capcut.png",
    page: "apps-courses",
    category: "Apps & AI",
    title: "CapCut Pro (Monthly)",
    meta: "v13.4 • 185 MB • Monthly Plan",
    price: 0.20,
    unit: "/ month",
    status: "live",
    gradient: "linear-gradient(135deg, #0ea5e9 0%, #6366f1 100%)",
    description: "Official monthly CapCut Pro access with AI effects, auto-captions, and cloud templates.",
    features: ["No Watermark 4K 60fps Export", "All Pro Transitions & AI Filters", "10% OFF for Pro Members"]
  },
  {
    id: "chatgpt-plus",
    image: "images/chatgpt.png",
    page: "apps-courses",
    category: "AI Plans",
    title: "ChatGPT Plus Plan",
    meta: "GPT-5 / Voice / Image Gen",
    price: null,
    unit: "",
    status: "soon",
    gradient: "linear-gradient(135deg, #10b981 0%, #059669 100%)",
    description: "Shared & private monthly ChatGPT Plus subscriptions with priority access.",
    features: ["Faster responses & priority access", "Advanced data & image tools", "Coming Soon"]
  },
  {
    id: "course-web",
    image: "images/courses.jpg",
    page: "apps-courses",
    category: "Courses",
    title: "Full-Stack Web Development",
    meta: "48 Lessons • 18h Video + Code",
    price: 15.00,
    unit: "lifetime",
    status: "live",
    gradient: "linear-gradient(135deg, #ec4899 0%, #f43f5e 100%)",
    description: "Learn HTML, CSS, JavaScript, and Node.js by building real websites & stores.",
    features: ["48 HD Video Lessons", "Complete Source Code Included", "10% OFF for Pro Members"]
  },
  {
    id: "course-design",
    image: "images/courses.jpg",
    page: "apps-courses",
    category: "Courses",
    title: "UI/UX & App Design in Figma",
    meta: "32 Lessons • 12h Video",
    price: 12.00,
    unit: "lifetime",
    status: "live",
    gradient: "linear-gradient(135deg, #f59e0b 0%, #ea580c 100%)",
    description: "Design modern mobile apps, dashboards, and landing pages from scratch.",
    features: ["Figma Auto-Layout & Components", "3 Real Portfolio Projects", "10% OFF for Pro Members"]
  },
  {
    id: "course-freelance",
    image: "images/courses.jpg",
    page: "apps-courses",
    category: "Courses",
    title: "Freelancing & Client Mastery",
    meta: "20 Lessons • 7h Video",
    price: 9.00,
    unit: "lifetime",
    status: "live",
    gradient: "linear-gradient(135deg, #8b5cf6 0%, #6366f1 100%)",
    description: "Win international clients on Fiverr & Upwork with proven proposal templates.",
    features: ["Profile & Gig SEO", "Proposal Templates", "10% OFF for Pro Members"]
  },

  // Page 2: Game Boosters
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
    features: ["One-Tap RAM & CPU Boost", "Ping Stabilizer Mode", "10% OFF for Pro Members"]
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

  // Page 3: Premium VPNs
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
    features: ["10 Months Full Access", "Ultra-Fast Streaming Servers", "10% OFF for Pro Members"]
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

  // Page 4: Free Fire Mods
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
    features: ["24-Hour Active Key", "Easy Setup Guide", "10% OFF for Pro Members"]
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
    features: ["24-Hour Premium Key", "Low-RAM Friendly", "10% OFF for Pro Members"]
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
    badge: "Monthly Pro",
    title: "Starter Pro",
    price: 4.99,
    unit: "/ month",
    popular: false,
    description: "Unlock CapCut Mod APK FREE, 10% OFF store-wide, and zero ads.",
    features: [
      "&#10003; Red Diamond Profile Icon",
      "&#10003; CapCut Mod APK FREE Download",
      "&#10003; 10% Discount on All Store Items",
      "&#10003; Ad-Free Experience"
    ]
  },
  {
    id: "plan-pro-unlimited",
    badge: "Most Popular",
    title: "Pro Unlimited",
    price: 9.99,
    unit: "/ month",
    popular: true,
    description: "All Pro benefits plus priority Winterland download servers & WhatsApp support.",
    features: [
      "&#10003; Red Diamond Profile Icon",
      "&#10003; CapCut Mod APK FREE Download",
      "&#10003; 10% Discount on All Courses, VPNs &amp; Mods",
      "&#10003; 100% Ad-Free Store"
    ]
  },
  {
    id: "plan-lifetime-legend",
    badge: "Best Value",
    title: "Lifetime Legend",
    price: 24.99,
    unit: "lifetime",
    popular: false,
    description: "One-time upgrade for permanent Red Diamond Pro status and lifetime savings.",
    features: [
      "&#10003; Permanent Red Diamond Profile Badge",
      "&#10003; CapCut Mod APK FREE Forever",
      "&#10003; 10% Lifetime Discount on Everything",
      "&#10003; Zero Ads Forever"
    ]
  }
];

// 5 Working Shop-Pro Keys
const VALID_PRO_KEYS = {
  "SHOP-PRO-7K9M2X": { planName: "Winterland Pro (30 Days)" },
  "SHOP-PRO-4Q8W5Z": { planName: "Winterland Pro (90 Days)" },
  "SHOP-PRO-9R3N6V": { planName: "Winterland Pro (6 Months)" },
  "SHOP-PRO-2L5P8T": { planName: "Winterland Pro (1 Year)" },
  "SHOP-PRO-6B4H9Y": { planName: "Winterland Lifetime Legend" }
};

const STORE_PAGES = ["apps-courses", "boosters", "vpns", "mods"];

const PAGE_INFO = {
  "apps-courses": { title: "Apps & Online Courses", subtitle: "Page 1 — CapCut Mod APK, Apps, AI Plans, and Courses (USD $)" },
  boosters: { title: "Game Boosters", subtitle: "Page 2 — Boost FPS, reduce ping, and eliminate lag" },
  vpns: { title: "Premium VPNs", subtitle: "Page 3 — High-speed global VPN plans in USD ($)" },
  mods: { title: "Free Fire Mods", subtitle: "Page 4 — 1-Day keys and pro mod panels" },
  plans: { title: "Premium Plans & Pro Keys", subtitle: "Activate a Shop-Pro Key for Red Diamond status, FREE CapCut Mod, 10% OFF & No Ads" },
  profile: { title: "My Profile & Pro Key", subtitle: "Enter Pro Keys, track usage stats, and view your download history" }
};

// =========================================================
// 4. State & Helpers
// =========================================================
let currentPage = "apps-courses";
let searchQuery = "";
let authMode = "email";
let paymentPopupMethod = "PayPal";
let generatedOtp = null;
let turnstileToken = null;
let downloadTimerId = null;

let cart = JSON.parse(localStorage.getItem("novahub_cart") || "[]");
let usersDB = JSON.parse(localStorage.getItem("novahub_users") || "{}");
let currentUserId = localStorage.getItem("novahub_current_user") || null;

// DOM Elements
const catalogGrid = document.getElementById("catalog-grid");
const paginationBar = document.getElementById("pagination-bar");
const pageIndicator = document.getElementById("page-indicator");
const prevPageBtn = document.getElementById("prev-page-btn");
const nextPageBtn = document.getElementById("next-page-btn");
const plansView = document.getElementById("plans-view");
const plansGrid = document.getElementById("plans-grid");
const profileView = document.getElementById("profile-view");
const downloadPage = document.getElementById("download-page");
const heroBanner = document.getElementById("hero-banner");
const adBanner = document.getElementById("ad-banner");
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
const paymentPopup = document.getElementById("payment-popup");
const toastEl = document.getElementById("toast");

let toastTimer;
function showToast(msg) {
  toastEl.textContent = msg;
  toastEl.classList.add("show");
  clearTimeout(toastTimer);
  toastTimer = setTimeout(() => toastEl.classList.remove("show"), 3200);
}

function getCurrentUser() {
  if (!currentUserId || !usersDB[currentUserId]) return null;
  return usersDB[currentUserId];
}

function isUserPro() {
  const user = getCurrentUser();
  return !!(user && user.isPro);
}

function saveUsersDB() {
  localStorage.setItem("novahub_users", JSON.stringify(usersDB));
}

function getEffectivePrice(item) {
  if (item.price === null) return null;
  const pro = isUserPro();
  if (item.proFree && pro) return 0;
  if (pro) return Number((item.price * 0.90).toFixed(2)); // 10% PRO Discount
  return item.price;
}

function updateUIForUserState() {
  const user = getCurrentUser();
  const pro = isUserPro();

  const signInBtn = document.getElementById("open-auth-btn");
  const profileBtn = document.getElementById("open-profile-btn");
  const navAvatar = document.getElementById("nav-avatar");
  const navLabel = document.getElementById("nav-user-label");
  const navVipBadge = document.getElementById("nav-vip-badge");

  // Hide ads completely for Pro users
  adBanner.classList.toggle("hidden", pro);

  if (!user) {
    signInBtn.classList.remove("hidden");
    profileBtn.classList.add("hidden");
    return;
  }

  signInBtn.classList.add("hidden");
  profileBtn.classList.remove("hidden");
  navLabel.textContent = user.label.length > 14 ? user.label.slice(0, 12) + "..." : user.label;

  if (pro) {
    navAvatar.innerHTML = "&#128142;"; // Diamond icon
    navAvatar.classList.add("diamond-pro");
    navVipBadge.classList.remove("hidden");
  } else {
    navAvatar.textContent = user.label.charAt(0).toUpperCase();
    navAvatar.classList.remove("diamond-pro");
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

// =========================================================
// 5. Pro Key Activation + Winterland Celebration + Audio
// =========================================================
function triggerWinterlandCelebration() {
  playWinterChime();
  snowBurstMultiplier = 3.2;
  const overlay = document.getElementById("winter-celebration");
  overlay.classList.remove("hidden");

  setTimeout(() => {
    snowBurstMultiplier = 1;
    overlay.classList.add("hidden");
  }, 3400);
}

window.activateProKey = function (rawInput) {
  const user = getCurrentUser();
  if (!user) {
    showToast("Please Sign In or create a Profile first to enter a Pro Key.");
    openAuthModal();
    return false;
  }

  const keyCode = rawInput.trim().toUpperCase();
  const keyInfo = VALID_PRO_KEYS[keyCode];
  if (!keyInfo) {
    showToast("Invalid Pro Key! Format: Shop-Pro-XXXXXX");
    return false;
  }

  if (user.redeemedKeys.includes(keyCode)) {
    showToast("This Pro Key is already activated on your Profile.");
    return false;
  }

  user.redeemedKeys.push(keyCode);
  user.isPro = true;
  user.premiumPlan = keyInfo.planName;
  addUserHistory({
    title: `Pro Key Activated (${keyInfo.planName})`,
    type: "Pro Key",
    detail: `Key: ${keyCode}`
  });
  saveUsersDB();
  updateUIForUserState();
  updateCartUI();
  if (currentPage === "plans") renderPlans();
  if (currentPage === "profile") renderProfile();
  if (STORE_PAGES.includes(currentPage)) renderCatalog();

  triggerWinterlandCelebration();
  showToast("Pro Key activated! Red Diamond Profile & Ad-Free Mode unlocked.");
  return true;
};

// =========================================================
// 6. Cloudflare Turnstile
// =========================================================
function renderTurnstileWidget() {
  const container = document.getElementById("cf-turnstile-container");
  const statusEl = document.getElementById("cf-status");
  turnstileToken = null;
  statusEl.textContent = "Verifying...";
  statusEl.classList.remove("verified");

  if (typeof window.turnstile !== "undefined") {
    container.innerHTML = "";
    window.turnstile.render(container, {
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
      }
    });
  } else {
    container.innerHTML = `<p style="font-size:0.78rem;color:var(--text-muted);">Cloudflare Turnstile loads on live HTTPS. <button type="button" class="btn btn-glass btn-sm" style="margin-top:6px;" onclick="retryTurnstile()">Retry Check</button></p>`;
    statusEl.textContent = "Offline";
  }
}

window.retryTurnstile = renderTurnstileWidget;

// =========================================================
// 7. Page Switching & Next/Prev Navigation
// =========================================================
window.switchPage = function (page) {
  if (downloadTimerId) {
    clearInterval(downloadTimerId);
    downloadTimerId = null;
  }

  currentPage = page;
  document.querySelectorAll(".nav-tab").forEach((t) => {
    t.classList.toggle("active", t.dataset.page === page);
  });

  heroBanner.style.display = page === "apps-courses" ? "grid" : "none";
  searchWrap.style.display = STORE_PAGES.includes(page) ? "flex" : "none";
  controlsBar.style.display = "flex";

  pageTitle.textContent = PAGE_INFO[page].title;
  pageSubtitle.textContent = PAGE_INFO[page].subtitle;
  document.getElementById("nav-links").classList.remove("open");

  catalogGrid.classList.add("hidden");
  paginationBar.classList.add("hidden");
  plansView.classList.add("hidden");
  profileView.classList.add("hidden");
  downloadPage.classList.add("hidden");

  if (page === "plans") {
    plansView.classList.remove("hidden");
    renderPlans();
  } else if (page === "profile") {
    profileView.classList.remove("hidden");
    renderProfile();
  } else {
    catalogGrid.classList.remove("hidden");
    paginationBar.classList.remove("hidden");
    const idx = STORE_PAGES.indexOf(page);
    pageIndicator.textContent = `Page ${idx + 1} of ${STORE_PAGES.length}`;
    prevPageBtn.disabled = idx <= 0;
    nextPageBtn.disabled = idx >= STORE_PAGES.length - 1;
    renderCatalog();
  }
};

window.goNextPage = function () {
  const idx = STORE_PAGES.indexOf(currentPage);
  const nextIdx = idx === -1 ? 1 : Math.min(STORE_PAGES.length - 1, idx + 1);
  switchPage(STORE_PAGES[nextIdx]);
  window.scrollTo({ top: 0, behavior: "smooth" });
};

window.goPrevPage = function () {
  const idx = STORE_PAGES.indexOf(currentPage);
  if (idx > 0) {
    switchPage(STORE_PAGES[idx - 1]);
    window.scrollTo({ top: 0, behavior: "smooth" });
  }
};

// =========================================================
// 8. Catalog, 4-Second Download Redirect & Plans/Profile
// =========================================================
function renderCatalog() {
  const q = searchQuery.trim().toLowerCase();
  const pro = isUserPro();

  const items = CATALOG.filter((item) => {
    const matchPage = q ? true : item.page === currentPage;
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
      const isProFree = !!(item.proFree && pro);
      const effectivePrice = getEffectivePrice(item);

      // Badge on top right of image
      let statusBadge = `<span class="status-badge status-live">Available</span>`;
      if (isSoon) {
        statusBadge = `<span class="status-badge status-soon">Coming Soon</span>`;
      } else if (isProFree) {
        statusBadge = `<span class="status-badge status-pro-free">FREE (PRO)</span>`;
      } else if (pro) {
        statusBadge = `<span class="status-badge status-discount">-10% PRO</span>`;
      }

      // Price HTML
      let priceHtml = "";
      if (isSoon) {
        priceHtml = `<span style="font-size:0.95rem;color:var(--amber);">Coming Soon</span>`;
      } else if (isProFree) {
        priceHtml = `<span class="price-old">$${item.price.toFixed(2)}</span><span class="price-free">FREE</span>`;
      } else if (pro) {
        priceHtml = `<span class="price-old">$${item.price.toFixed(2)}</span>$${effectivePrice.toFixed(2)} <span class="discount-pill">10% OFF</span>`;
      } else {
        priceHtml = `$${item.price.toFixed(2)} <small>${item.unit}</small>`;
      }

      // Action button
      let actionBtn = "";
      if (isSoon) {
        actionBtn = `<button type="button" class="btn btn-glass btn-sm" onclick="notifySoon('${item.title}')">Notify Me</button>`;
      } else if (isProFree && item.redirectUrl) {
        actionBtn = `<button type="button" class="btn btn-glow btn-sm" onclick="startDownloadRedirect('${item.id}')">Free Download</button>`;
      } else {
        actionBtn = `<button type="button" class="btn btn-glow btn-sm" onclick="addToCart('${item.id}')">${inCart ? "In Cart" : "Buy Now"}</button>`;
      }

      return `
        <article class="item-card">
          <div class="item-banner" style="background: ${item.gradient};">
            <img class="item-photo" src="${item.image}" alt="${item.title}" loading="lazy" />
            <div class="item-badges">
              <span class="cat-badge">${item.category}</span>
              ${statusBadge}
            </div>
            <h3>${item.title}</h3>
          </div>
          <div class="item-body">
            <div class="item-meta">${item.meta}</div>
            <p class="item-desc">${item.description}</p>
            <div class="item-footer">
              <div class="item-price">${priceHtml}</div>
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

window.startDownloadRedirect = function (id) {
  const item = CATALOG.find((x) => x.id === id);
  if (!item || !item.redirectUrl) return;

  const user = getCurrentUser();
  if (user) {
    user.downloads = (user.downloads || 0) + 1;
    addUserHistory({
      title: item.title,
      type: "Free Pro Download",
      detail: "Redirected to download link",
      amount: 0
    });
  }

  // Show the 4-second smooth download page
  heroBanner.style.display = "none";
  controlsBar.style.display = "none";
  catalogGrid.classList.add("hidden");
  paginationBar.classList.add("hidden");
  plansView.classList.add("hidden");
  profileView.classList.add("hidden");
  downloadPage.classList.remove("hidden");

  const dlTitle = document.getElementById("dl-title");
  const dlSeconds = document.getElementById("dl-seconds");
  const dlFill = document.getElementById("dl-progress-fill");
  const dlManual = document.getElementById("dl-manual-link");

  dlTitle.textContent = `Preparing ${item.title}...`;
  dlManual.href = item.redirectUrl;
  dlManual.classList.add("hidden");
  dlFill.style.width = "0%";

  const totalMs = 4000;
  const start = Date.now();

  if (downloadTimerId) clearInterval(downloadTimerId);
  downloadTimerId = setInterval(() => {
    const elapsed = Date.now() - start;
    const progress = Math.min(100, (elapsed / totalMs) * 100);
    const remaining = Math.max(0, (totalMs - elapsed) / 1000).toFixed(1);

    dlFill.style.width = `${progress}%`;
    dlSeconds.textContent = remaining;

    if (elapsed >= totalMs) {
      clearInterval(downloadTimerId);
      downloadTimerId = null;
      dlManual.classList.remove("hidden");
      dlTitle.textContent = `${item.title} Ready!`;
      showToast("Redirecting to your download...");
      window.open(item.redirectUrl, "_blank", "noopener,noreferrer");
    }
  }, 50);
};

window.cancelDownloadRedirect = function () {
  if (downloadTimerId) {
    clearInterval(downloadTimerId);
    downloadTimerId = null;
  }
  switchPage("apps-courses");
};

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
          ${isCurrent ? "Current Active Plan ✓" : `Buy ${plan.title}`}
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
        <h3 style="margin-bottom:10px;">Sign In to Access Your Profile</h3>
        <p style="color:var(--text-muted);margin-bottom:20px;">Create your profile with Email or US Phone Number (+1) to unlock the Pro Key option and save your download history.</p>
        <button type="button" class="btn btn-glow" onclick="openAuthModal()">Sign In / Create Profile</button>
      </div>
    `;
    return;
  }

  const pro = !!user.isPro;

  profileView.innerHTML = `
    <div class="profile-header-card">
      <div class="profile-identity">
        <div class="profile-avatar-lg ${pro ? "diamond-pro" : ""}">
          ${pro ? "&#128142;" : user.label.charAt(0).toUpperCase()}
        </div>
        <div>
          <h3 style="font-family:var(--font-display);font-size:1.45rem;">${user.label}</h3>
          <p style="font-size:0.86rem;color:var(--text-muted);">Signed in with ${user.method === "phone" ? "US Phone (+1)" : "Email"} &bull; Joined ${user.joined}</p>
          <span class="status-badge ${pro ? "status-discount" : "status-soon"}" style="display:inline-block;margin-top:6px;">
            ${pro ? `RED DIAMOND PRO &bull; ${user.premiumPlan}` : "Free Account (Ads Enabled)"}
          </span>
        </div>
      </div>
      <div style="display:flex;gap:10px;flex-wrap:wrap;">
        <button type="button" class="btn btn-glass btn-sm" onclick="switchPage('apps-courses')">Back to Store</button>
        <button type="button" class="btn btn-glass btn-sm" onclick="signOutUser()">Sign Out</button>
      </div>
    </div>

    <!-- Pro Key Option Inside Profile -->
    <div class="profile-key-box">
      <div>
        <span class="hero-tag" style="margin-bottom:6px;">Pro Key Option</span>
        <h3 style="font-family:var(--font-display);font-size:1.3rem;">Activate Your Shop-Pro Key</h3>
        <p style="font-size:0.86rem;color:var(--text-soft);">Unlock the glowing Red Diamond icon, FREE CapCut Mod APK, 10% OFF everything, and Ad-Free browsing.</p>
      </div>
      <form id="profile-pro-key-form" class="key-redeem-form" onsubmit="handleProfileKeySubmit(event)">
        <input type="text" id="profile-pro-key-input" placeholder="Shop-Pro-XXXXXX" required />
        <button type="submit" class="btn btn-glow">Activate Key</button>
      </form>
    </div>

    <div class="profile-stats-row">
      <div class="stat-box">
        <strong>${user.downloads || 0}</strong>
        <span>Total Downloads</span>
      </div>
      <div class="stat-box">
        <strong>${user.redeemedKeys.length}</strong>
        <span>Pro Keys Active</span>
      </div>
      <div class="stat-box">
        <strong>${pro ? "10% OFF" : "0%"}</strong>
        <span>Member Discount</span>
      </div>
      <div class="stat-box">
        <strong>${pro ? "Ad-Free" : "Standard"}</strong>
        <span>Account Mode</span>
      </div>
    </div>

    <div class="profile-history-card">
      <h3>Usage &amp; Download History</h3>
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
            : `<p style="color:var(--text-muted);">No downloads or keys recorded yet.</p>`
        }
      </div>
    </div>
  `;
}

window.handleProfileKeySubmit = function (e) {
  e.preventDefault();
  const input = document.getElementById("profile-pro-key-input");
  if (activateProKey(input.value)) {
    input.value = "";
  }
};

document.getElementById("redeem-key-form").addEventListener("submit", (e) => {
  e.preventDefault();
  const input = document.getElementById("redeem-key-input");
  if (activateProKey(input.value)) {
    input.value = "";
  }
});

window.notifySoon = function (title) {
  showToast(`We will notify you when ${title} launches!`);
};

window.openDetails = function (id) {
  const item = CATALOG.find((x) => x.id === id);
  if (!item) return;
  const isSoon = item.status === "soon";
  const pro = isUserPro();
  const isProFree = !!(item.proFree && pro);
  const priceVal = getEffectivePrice(item);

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
        ${isSoon ? "Coming Soon" : isProFree ? "FREE (Pro Unlocked)" : `$${priceVal.toFixed(2)} ${item.unit}`}
      </strong>
      ${
        isSoon
          ? `<button type="button" class="btn btn-glass" onclick="notifySoon('${item.title}');closeDetails();">Notify Me</button>`
          : isProFree && item.redirectUrl
          ? `<button type="button" class="btn btn-glow" onclick="closeDetails();startDownloadRedirect('${item.id}');">Free Download</button>`
          : `<button type="button" class="btn btn-glow" onclick="addToCart('${item.id}');closeDetails();">Add to Cart ($${priceVal.toFixed(2)})</button>`
      }
    </div>
  `;
  detailModal.classList.add("open");
};

window.closeDetails = function () {
  detailModal.classList.remove("open");
};

// =========================================================
// 9. Auth Modal (Email + US Phone + Cloudflare)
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
  updateUIForUserState();
  showToast("Signed out.");
  switchPage("apps-courses");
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
  document.getElementById("otp-hint").textContent = `Verification OTP: ${generatedOtp}`;
  showToast(`US Phone (+1 ${digits}) OTP: ${generatedOtp}`);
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
      isPro: false,
      premiumPlan: null,
      redeemedKeys: [],
      downloads: 0,
      history: []
    };
    saveUsersDB();
  }

  currentUserId = userId;
  localStorage.setItem("novahub_current_user", currentUserId);
  updateUIForUserState();
  closeAuthModal();
  renderCatalog();
  showToast(`Welcome, ${label}! Open your Profile to enter a Pro Key.`);
});

// =========================================================
// 10. Cart & PayPal / Credit Card Payment UI Popup
// =========================================================
function saveCart() {
  localStorage.setItem("novahub_cart", JSON.stringify(cart));
}

function getCartTotal() {
  return cart.reduce((sum, item) => {
    if (item.isPlan) return sum + item.price;
    const catItem = CATALOG.find((c) => c.id === item.id);
    return sum + (catItem ? getEffectivePrice(catItem) : item.price);
  }, 0);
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
    .map((item) => {
      const catItem = item.isPlan ? null : CATALOG.find((c) => c.id === item.id);
      const price = catItem ? getEffectivePrice(catItem) : item.price;
      return `
        <div class="cart-item">
          <div>
            <h4>${item.title}</h4>
            <span>$${price.toFixed(2)} ${item.unit}</span>
          </div>
          <button type="button" class="remove-btn" onclick="removeFromCart('${item.id}')">Remove</button>
        </div>
      `;
    })
    .join("");

  cartTotalEl.textContent = `$${getCartTotal().toFixed(2)}`;
}

window.addToCart = function (id) {
  const item = CATALOG.find((x) => x.id === id);
  if (!item || item.status === "soon") return;
  if (cart.some((c) => c.id === id)) {
    cartBackdrop.classList.add("open");
    return;
  }
  cart.push({ id: item.id, title: item.title, price: item.price, unit: item.unit });
  saveCart();
  updateCartUI();
  renderCatalog();
  showToast(`Added ${item.title} to your cart.`);
};

window.buyPlan = function (planId) {
  const plan = PREMIUM_PLANS.find((p) => p.id === planId);
  if (!plan) return;
  if (!cart.some((c) => c.id === plan.id)) {
    cart.push({ id: plan.id, title: `${plan.title} Plan`, price: plan.price, unit: plan.unit, isPlan: true });
    saveCart();
    updateCartUI();
  }
  openPaymentPopup();
};

window.removeFromCart = function (id) {
  cart = cart.filter((c) => c.id !== id);
  saveCart();
  updateCartUI();
  renderCatalog();
};

function openPaymentPopup() {
  cartBackdrop.classList.remove("open");
  document.getElementById("popup-total").textContent = `$${getCartTotal().toFixed(2)}`;
  document.getElementById("payment-whatsapp-notice").classList.add("hidden");
  document.getElementById("popup-payment-form").classList.remove("hidden");
  paymentPopup.classList.add("open");
}

document.getElementById("open-payment-popup-btn").addEventListener("click", openPaymentPopup);
document.getElementById("close-payment-popup-btn").addEventListener("click", () => paymentPopup.classList.remove("open"));
paymentPopup.addEventListener("click", (e) => {
  if (e.target === paymentPopup) paymentPopup.classList.remove("open");
});

document.getElementById("popup-payment-tabs").addEventListener("click", (e) => {
  const btn = e.target.closest(".pay-popup-tab");
  if (!btn) return;
  document.querySelectorAll(".pay-popup-tab").forEach((t) => t.classList.remove("active"));
  btn.classList.add("active");
  paymentPopupMethod = btn.dataset.method;
  document.getElementById("paypal-step-fields").classList.toggle("hidden", paymentPopupMethod !== "PayPal");
  document.getElementById("card-step-fields").classList.toggle("hidden", paymentPopupMethod !== "Credit Card");
});

// Completing PayPal or Credit Card steps shows incomplete payment notice + 3-second Green Icon + sound
document.getElementById("popup-payment-form").addEventListener("submit", (e) => {
  e.preventDefault();

  if (paymentPopupMethod === "PayPal") {
    const email = document.getElementById("paypal-email").value.trim();
    const name = document.getElementById("paypal-note").value.trim();
    if (!email || !email.includes("@") || !name) {
      showToast("Please complete your PayPal email and billing name.");
      return;
    }
  } else {
    const holder = document.getElementById("card-holder").value.trim();
    const num = document.getElementById("card-number").value.replace(/\s/g, "");
    const exp = document.getElementById("card-expiry").value.trim();
    const cvv = document.getElementById("card-cvv").value.trim();
    if (!holder || num.length < 12 || !exp || cvv.length < 3) {
      showToast("Please fill in all Credit / Debit Card fields.");
      return;
    }
  }

  // Show the WhatsApp notice inside the payment popup
  document.getElementById("popup-payment-form").classList.add("hidden");
  document.getElementById("payment-whatsapp-notice").classList.remove("hidden");

  // Show 3-second Green Icon overlay, then play sound & dismiss
  const greenOverlay = document.getElementById("green-icon-overlay");
  greenOverlay.classList.remove("hidden");
  setTimeout(() => {
    playFadeEndChime();
    greenOverlay.classList.add("hidden");
  }, 3000);
});

// =========================================================
// 11. Global Listeners & Init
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

updateUIForUserState();
switchPage("apps-courses");
updateCartUI();
