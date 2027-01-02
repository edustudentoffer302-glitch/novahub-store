// =========================================================
// NovaHub Winterland — Complete Multi-Theme, Multi-Language,
// Worldwide Payment, Claim Account & Tutorial Store
// =========================================================

const SECURITY_CONFIG = {
  // Replace with your Cloudflare Turnstile Site Key from dash.cloudflare.com
  turnstileSiteKey: "1x00000000000000000000AA"
};

const PAYMENT_CONFIG = {
  // Connect your real worldwide merchant accounts here:
  googleMerchantId: "YOUR_GOOGLE_MERCHANT_ID",
  googleMerchantName: "NovaHub Store",
  paypalClientId: "YOUR_PAYPAL_CLIENT_ID",
  stripePaymentLink: "https://buy.stripe.com/YOUR_REAL_PAYMENT_LINK"
};

const WHATSAPP_URL = "https://wa.me/447700174593";
const TUTORIAL_YOUTUBE_URL = "https://youtu.be/niY3_3lsLWk?si=ymxuGTvamKlqepYs";
const VALID_PROMO_KEYS = ["FPS120-PRO-2027", "CAPCUT-120FPS"];

// =========================================================
// 1. Winterland All-Color Themes & 3D Falling Snow Canvas
// =========================================================
const THEME_SNOW_COLORS = {
  ice: ["#ffffff", "#e0f2fe", "#bae6fd", "#7dd3fc"],
  aurora: ["#ffffff", "#d1fae5", "#6ee7b7", "#5eead4"],
  crimson: ["#ffffff", "#ffe4e6", "#fda4af", "#fecdd3"],
  amethyst: ["#ffffff", "#f3e8ff", "#d8b4fe", "#f5d0fe"],
  gold: ["#ffffff", "#fef3c7", "#fde68a", "#fcd34d"],
  rainbow: ["#ffffff", "#bae6fd", "#fda4af", "#fde68a", "#a7f3d0", "#d8b4fe"]
};

let activeTheme = localStorage.getItem("novahub_theme") || "ice";
let snowBurstMultiplier = 1;

function applyWinterTheme(theme) {
  if (!THEME_SNOW_COLORS[theme]) theme = "ice";
  activeTheme = theme;
  document.body.setAttribute("data-theme", theme);
  localStorage.setItem("novahub_theme", theme);
  document.querySelectorAll(".theme-opt").forEach((b) => {
    b.classList.toggle("active", b.dataset.theme === theme);
  });
}
applyWinterTheme(activeTheme);

(function initWinterSnow3D() {
  const canvas = document.getElementById("bg-3d-canvas");
  const ctx = canvas.getContext("2d");
  let width, height;
  const flakes = [];
  const FLAKE_COUNT = 160;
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
      idx: i
    });
  }

  function animate() {
    ctx.clearRect(0, 0, width, height);
    const palette = THEME_SNOW_COLORS[activeTheme] || THEME_SNOW_COLORS.ice;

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
      ctx.fillStyle = palette[f.idx % palette.length];
      ctx.globalAlpha = Math.min(0.95, 0.35 + f.z * 0.22);
      ctx.shadowBlur = f.z > 2 ? 8 : 0;
      ctx.shadowColor = palette[1];
      ctx.fill();
    }
    ctx.globalAlpha = 1;
    ctx.shadowBlur = 0;
    requestAnimationFrame(animate);
  }
  animate();
})();

// =========================================================
// 2. Web Audio Sound Effects
// =========================================================
function playWinterChime() {
  try {
    const AudioCtx = window.AudioContext || window.webkitAudioContext;
    const ctx = new AudioCtx();
    const notes = [523.25, 659.25, 783.99, 1046.5, 1318.51];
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
  } catch (e) {}
}

// =========================================================
// 3. Available Store Catalog Only (Unavailable Items Removed)
// =========================================================
const CATALOG = [
  // Page 1: Apps, Accounts & Courses
  {
    id: "capcut-pro-account",
    image: "images/capcut-pro-account.jpg",
    page: "apps-courses",
    category: "Pro Account",
    stockBadge: "One Account Available",
    title: "CapCut Pro (30-Day Account)",
    meta: "One Account Available • Android, iPhone, Mac & PC",
    price: 0.20,
    unit: "/ 30 days",
    isAccountProduct: true,
    accountEmail: "capcutpro433@lp.edu.mail",
    accountPass: "@XYZ12345@",
    status: "live",
    gradient: "linear-gradient(135deg, #0ea5e9 0%, #6366f1 100%)",
    description: "One dedicated 30-day CapCut Pro monthly account. Claim your Email & Password instantly after payment confirmation.",
    features: ["One Account Available (30 Days)", "Works on Android, iPhone, MacBook & Windows", "Instant Email & Password Claim After Payment"]
  },
  {
    id: "capcut-smooth-reverse",
    image: "images/smooth-reverse.jpg",
    page: "apps-courses",
    category: "Video Course",
    stockBadge: "120 FPS Tutorial",
    title: "CapCut Smooth Reverse FPS 120 Tutorial",
    meta: "HD Video Course • PC & Mobile Guide",
    price: 1.30,
    unit: "lifetime",
    tutorialUrl: TUTORIAL_YOUTUBE_URL,
    status: "live",
    gradient: "linear-gradient(135deg, #f97316 0%, #ec4899 100%)",
    description: "Step-by-step 120 FPS Smooth Reverse editing tutorial. Unlock via payment or enter a valid Promo Key.",
    features: ["Smooth 120 FPS Reverse Masterclass", "Instant YouTube Tutorial Link After Payment", "Supports Promo Key Instant Unlock"]
  },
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
    redirectUrl: "https://liteapks.com/download/capcut-311",
    status: "live",
    gradient: "linear-gradient(135deg, #0284c7 0%, #4f46e5 100%)",
    description: "Premium CapCut Mod APK with all Pro templates, filters, and 4K export. Free for Pro members!",
    features: ["FREE with Pro Key / 1-Day Trial", "4-Second Verified Safe Redirect", "No Watermark & 4K Export Unlocked"]
  },
  {
    id: "tiktok-live-apk",
    image: "images/tiktok.svg",
    page: "apps-courses",
    category: "Mod App",
    title: "TikTok Live APK",
    meta: "Premium Mod • No Watermark",
    price: 1.00,
    unit: "one-time",
    proFree: true,
    redirectUrl: "https://getmodsapk.com/tiktok-premium-mod-apk/download/705596/",
    status: "live",
    gradient: "linear-gradient(135deg, #09090b 0%, #be185d 100%)",
    description: "TikTok Premium Mod APK with Live features, ad-free feed, and watermark-free downloads.",
    features: ["FREE with Pro Key / 1-Day Trial", "4-Second Verified Safe Redirect", "Watermark-Free Downloads & Live"]
  },
  {
    id: "inshot-premium-apk",
    image: "images/inshot.svg",
    page: "apps-courses",
    category: "Mod App",
    title: "InShot Premium APK",
    meta: "Pro Unlocked • All Filters",
    price: 1.00,
    unit: "one-time",
    proFree: true,
    redirectUrl: "https://webapks.com/inshot-mod/download/",
    status: "live",
    gradient: "linear-gradient(135deg, #f97316 0%, #db2777 100%)",
    description: "InShot Pro Mod APK with unlocked effects, stickers, fonts, and ultra HD export.",
    features: ["FREE with Pro Key / 1-Day Trial", "4-Second Verified Safe Redirect", "No Ads & No Watermark"]
  },
  {
    id: "gta5-mobile",
    image: "images/gta5.svg",
    page: "apps-courses",
    category: "Mobile Game",
    title: "GTA 5 For Mobile",
    meta: "Android APK • Los Santos Edition",
    price: 1.00,
    unit: "one-time",
    proFree: true,
    redirectUrl: "https://liteapks.com/download/grand-theft-auto-v-gta-5-20276",
    status: "live",
    gradient: "linear-gradient(135deg, #14532d 0%, #ca8a04 100%)",
    description: "Experience Grand Theft Auto V on mobile with optimized controls and HD graphics.",
    features: ["FREE with Pro Key / 1-Day Trial", "4-Second Verified Safe Redirect", "Optimized Mobile Controls"]
  },
  {
    id: "truecaller-premium",
    image: "images/truecaller.svg",
    page: "apps-courses",
    category: "Mod App",
    title: "Truecaller Premium",
    meta: "Gold Caller ID • Spam Blocker",
    price: 1.00,
    unit: "one-time",
    proFree: true,
    redirectUrl: "https://liteapks.com/download/truecaller-89",
    status: "live",
    gradient: "linear-gradient(135deg, #0284c7 0%, #1d4ed8 100%)",
    description: "Truecaller Premium Gold unlocked with advanced spam protection and no ads.",
    features: ["FREE with Pro Key / 1-Day Trial", "4-Second Verified Safe Redirect", "Who Viewed My Profile & Call Recording"]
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

  // Page 3: Premium VPNs
  {
    id: "speedy-quark-vpn",
    image: "images/speedyquark.svg",
    page: "vpns",
    category: "Premium VPN",
    title: "Speedy Quark VPN Premium",
    meta: "VIP Servers • Ultra Low Ping",
    price: 1.00,
    unit: "one-time",
    proFree: true,
    redirectUrl: "https://liteapks.com/download/speedy-quark-vpn-393163",
    status: "live",
    gradient: "linear-gradient(135deg, #0e7490 0%, #4338ca 100%)",
    description: "Speedy Quark VPN Premium Mod APK with VIP gaming & streaming servers unlocked.",
    features: ["FREE with Pro Key / 1-Day Trial", "4-Second Verified Safe Redirect", "Unlimited Bandwidth & VIP Nodes"]
  },
  {
    id: "proton-vpn-premium",
    image: "images/protonvpn.svg",
    page: "vpns",
    category: "Premium VPN",
    title: "Proton VPN Premium",
    meta: "Swiss Privacy • Plus Servers",
    price: 1.00,
    unit: "one-time",
    proFree: true,
    redirectUrl: "https://liteapks.com/download/proton-vpn-837621",
    status: "live",
    gradient: "linear-gradient(135deg, #4c1d95 0%, #0891b2 100%)",
    description: "Proton VPN Premium APK with Secure Core, NetShield ad-blocker, and high-speed Plus servers.",
    features: ["FREE with Pro Key / 1-Day Trial", "4-Second Verified Safe Redirect", "NetShield & Streaming Unlocked"]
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
    features: ["10 Months Full Access", "Ultra-Fast Streaming Servers", "10% OFF for Pro Members"]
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
    isLegend: false,
    description: "Unlock all Pro Mod APKs FREE, 10% OFF store-wide, and zero ads.",
    features: [
      "&#10003; Red Diamond Profile Icon",
      "&#10003; CapCut, TikTok, InShot, GTA 5 &amp; VPN APKs FREE",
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
    isLegend: false,
    description: "All Pro benefits plus priority Winterland download servers & WhatsApp support.",
    features: [
      "&#10003; Red Diamond Profile Icon",
      "&#10003; All Pro Mod Apps &amp; VPNs FREE",
      "&#10003; 10% Discount on All Courses &amp; Mods",
      "&#10003; 100% Ad-Free Store"
    ]
  },
  {
    id: "plan-lifetime-legend",
    badge: "Legend Tier",
    title: "Lifetime Legend",
    price: 24.99,
    unit: "lifetime",
    popular: false,
    isLegend: true,
    description: "Permanent Legend VIP upgrade with Red Diamond status, all Pro Mod APKs FREE forever, and lifetime discounts.",
    features: [
      "&#10003; Permanent Red Diamond Profile Badge",
      "&#10003; Every Pro Mod App &amp; VPN FREE Forever",
      "&#10003; 10% Lifetime Discount on Everything",
      "&#10003; Zero Ads &amp; Skip Intro Trailer Forever"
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
  "apps-courses": { title: "Apps, Accounts & Courses", subtitle: "Page 1 — CapCut Pro 30-Day Account, 120 FPS Tutorial, Mod Apps & Courses (USD $)" },
  boosters: { title: "Game Boosters", subtitle: "Page 2 — Boost FPS, reduce ping, and eliminate lag" },
  vpns: { title: "Premium VPNs", subtitle: "Page 3 — Speedy Quark VPN, Proton VPN, and NordVPN in USD ($)" },
  mods: { title: "Free Fire Mods", subtitle: "Page 4 — 1-Day keys and pro mod panels" },
  plans: { title: "Premium Plans & Pro Keys", subtitle: "Activate a Shop-Pro Key or upgrade to Legend" },
  profile: { title: "My Profile & Level", subtitle: "Golden Daily Level, Pro status, claimed items, and download history" }
};

// =========================================================
// 4. State, Daily Level & Trial Helpers
// =========================================================
let currentPage = "apps-courses";
let searchQuery = "";
let authMode = "email";
let paymentPopupMethod = "Google Play";
let generatedOtp = null;
let turnstileToken = null;
let downloadTimerId = null;
let doomsdayTimerId = null;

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
const keyRedeemBanner = document.querySelector(".key-redeem-banner");
const profileView = document.getElementById("profile-view");
const downloadPage = document.getElementById("download-page");
const heroBanner = document.getElementById("hero-banner");
const adBanner = document.getElementById("ad-banner");
const promoKeyBar = document.getElementById("promo-key-bar");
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

function saveUsersDB() {
  localStorage.setItem("novahub_users", JSON.stringify(usersDB));
}

function isUserPro() {
  const user = getCurrentUser();
  if (!user) return false;
  if (user.purchasedPro) return true;
  if (user.trialExpiresAt && Date.now() < user.trialExpiresAt) return true;
  return false;
}

function hasPurchasedPro() {
  const user = getCurrentUser();
  return !!(user && user.purchasedPro);
}

function getUserLevel(user) {
  if (!user) return 1;
  const startTs = user.joinedAt || Date.now();
  const daysElapsed = Math.floor((Date.now() - startTs) / 86400000);
  return Math.max(1, daysElapsed + 1);
}

function getEffectivePrice(item) {
  if (item.price === null) return null;
  const pro = isUserPro();
  if (item.proFree && pro) return 0;
  if (pro) return Number((item.price * 0.90).toFixed(2));
  return item.price;
}

function updateUIForUserState() {
  const user = getCurrentUser();
  const pro = isUserPro();

  const signInBtn = document.getElementById("open-auth-btn");
  const profileBtn = document.getElementById("open-profile-btn");
  const navAvatar = document.getElementById("nav-avatar");
  const navLabel = document.getElementById("nav-user-label");
  const navLevelBadge = document.getElementById("nav-level-badge");
  const navVipBadge = document.getElementById("nav-vip-badge");

  adBanner.classList.toggle("hidden", pro);

  if (!user) {
    signInBtn.classList.remove("hidden");
    profileBtn.classList.add("hidden");
    return;
  }

  signInBtn.classList.add("hidden");
  profileBtn.classList.remove("hidden");
  navLabel.textContent = user.label.length > 12 ? user.label.slice(0, 10) + "..." : user.label;
  navLevelBadge.innerHTML = `&#9733; Lv.${getUserLevel(user)}`;

  if (pro) {
    navAvatar.innerHTML = "&#128142;";
    navAvatar.classList.add("diamond-pro");
    navVipBadge.classList.remove("hidden");
    navVipBadge.textContent = user.purchasedPro ? "PRO" : "1D TRIAL";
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
// 5. Winterland Theme Picker Events
// =========================================================
const themeToggleBtn = document.getElementById("theme-toggle-btn");
const themeDropdown = document.getElementById("theme-dropdown");

themeToggleBtn.addEventListener("click", (e) => {
  e.stopPropagation();
  themeDropdown.classList.toggle("hidden");
});

themeDropdown.addEventListener("click", (e) => {
  const btn = e.target.closest(".theme-opt");
  if (!btn) return;
  applyWinterTheme(btn.dataset.theme);
  themeDropdown.classList.add("hidden");
  showToast(`Winterland theme switched to ${btn.textContent.trim()}`);
});

document.addEventListener("click", () => {
  themeDropdown.classList.add("hidden");
});

// =========================================================
// 6. Tutorial Promo Key Handler
// =========================================================
document.getElementById("promo-key-form").addEventListener("submit", (e) => {
  e.preventDefault();
  const input = document.getElementById("promo-key-input").value.trim().toUpperCase();
  const errorBox = document.getElementById("promo-error-box");

  if (VALID_PROMO_KEYS.includes(input)) {
    errorBox.classList.add("hidden");
    showToast("Promo Key Verified! Redirecting to CapCut 120 FPS Tutorial...");
    addUserHistory({
      title: "CapCut Smooth Reverse FPS 120 Tutorial",
      type: "Promo Key Unlocked",
      detail: `Key: ${input}`
    });
    setTimeout(() => {
      window.open(TUTORIAL_YOUTUBE_URL, "_blank", "noopener,noreferrer");
    }, 600);
  } else {
    errorBox.classList.remove("hidden");
    showToast("Invalid Promo Key! Contact WhatsApp for a valid key.");
  }
});

// =========================================================
// 7. Trailer Intro + Skip Button + 7s Doomsday Trial
// =========================================================
function initTrailerExperience() {
  const overlay = document.getElementById("winter-trailer-overlay");

  if (isUserPro()) {
    overlay.classList.add("hidden");
    return;
  }

  overlay.classList.remove("hidden");
  const canvas = document.getElementById("trailer-canvas");
  const ctx = canvas.getContext("2d");
  const video = document.getElementById("trailer-video");
  const contentEl = document.getElementById("trailer-content");
  const playBtn = document.getElementById("play-trailer-btn");
  const skipBtn = document.getElementById("skip-trailer-btn");
  const timerWrap = document.getElementById("trailer-timer-wrap");
  const countdownEl = document.getElementById("trailer-countdown");
  const progressEl = document.getElementById("trailer-progress-fill");
  const sceneTitle = document.getElementById("trailer-scene-title");
  const sceneSub = document.getElementById("trailer-scene-sub");

  let videoLoadFailed = false;
  let canvasInterval = null;
  if (video) {
    video.addEventListener("error", () => {
      videoLoadFailed = true;
    });
  }

  let animFrame;
  const shards = Array.from({ length: 70 }, () => ({
    x: Math.random() * 800,
    y: Math.random() * 450,
    vx: (Math.random() - 0.5) * 2.5,
    vy: Math.random() * 2.5 + 1,
    size: Math.random() * 5 + 2,
    color: ["#38bdf8", "#f43f5e", "#fde047", "#ffffff"][Math.floor(Math.random() * 4)]
  }));

  function renderTrailerCanvas(fastMode) {
    const w = (canvas.width = canvas.offsetWidth || 760);
    const h = (canvas.height = canvas.offsetHeight || 430);
    ctx.fillStyle = "rgba(6, 11, 25, 0.28)";
    ctx.fillRect(0, 0, w, h);

    for (const s of shards) {
      s.x += s.vx * (fastMode ? 2.6 : 1);
      s.y += s.vy * (fastMode ? 2.6 : 1);
      if (s.y > h) { s.y = -10; s.x = Math.random() * w; }
      if (s.x > w) s.x = 0;
      if (s.x < 0) s.x = w;

      ctx.beginPath();
      ctx.arc(s.x, s.y, s.size, 0, Math.PI * 2);
      ctx.fillStyle = s.color;
      ctx.fill();
    }
    animFrame = requestAnimationFrame(() => renderTrailerCanvas(fastMode));
  }
  renderTrailerCanvas(false);

  function finishTrailer() {
    if (canvasInterval) clearInterval(canvasInterval);
    cancelAnimationFrame(animFrame);
    if (video) video.pause();
    overlay.classList.add("hidden");
    startDoomsdayTrialCountdown();
  }

  skipBtn.addEventListener("click", finishTrailer);

  function startCanvasFallback() {
    playWinterChime();
    cancelAnimationFrame(animFrame);
    renderTrailerCanvas(true);
    if (video) video.classList.add("hidden");
    canvas.classList.remove("hidden");
    contentEl.classList.remove("video-playing");

    const totalMs = 10000;
    const start = Date.now();
    canvasInterval = setInterval(() => {
      const elapsed = Date.now() - start;
      const pct = Math.min(100, (elapsed / totalMs) * 100);
      const secLeft = Math.max(0, Math.ceil((totalMs - elapsed) / 1000));
      progressEl.style.width = `${pct}%`;
      countdownEl.textContent = `${secLeft}s`;

      if (elapsed < 3400) {
        sceneTitle.textContent = "Chapter 1: Frozen Bermuda";
        sceneSub.textContent = "Free Fire Winterland storm incoming — gear up!";
      } else if (elapsed < 6800) {
        sceneTitle.textContent = "Chapter 2: Frost Strike Mods";
        sceneSub.textContent = "Unlock CapCut Pro, 120 FPS Tutorial, VPNs & FF Mods.";
      } else {
        sceneTitle.textContent = "Chapter 3: Enter NovaHub";
        sceneSub.textContent = "Claim your 1-Day VIP Trial right after the trailer!";
      }

      if (elapsed >= totalMs) {
        finishTrailer();
      }
    }, 80);
  }

  playBtn.addEventListener("click", () => {
    playBtn.classList.add("hidden");
    timerWrap.classList.remove("hidden");

    if (video && !videoLoadFailed) {
      cancelAnimationFrame(animFrame);
      canvas.classList.add("hidden");
      video.classList.remove("hidden");
      contentEl.classList.add("video-playing");
      video.currentTime = 0;
      video.muted = false;
      countdownEl.textContent = "...";

      const onTimeUpdate = () => {
        if (isFinite(video.duration) && video.duration > 0) {
          const pct = Math.min(100, (video.currentTime / video.duration) * 100);
          const secLeft = Math.max(0, Math.ceil(video.duration - video.currentTime));
          progressEl.style.width = `${pct}%`;
          countdownEl.textContent = `${secLeft}s`;
        }
      };

      const onEnded = () => {
        video.removeEventListener("timeupdate", onTimeUpdate);
        video.removeEventListener("ended", onEnded);
        progressEl.style.width = "100%";
        countdownEl.textContent = "0s";
        finishTrailer();
      };

      video.addEventListener("timeupdate", onTimeUpdate);
      video.addEventListener("ended", onEnded);
      video.addEventListener("error", () => {
        video.removeEventListener("timeupdate", onTimeUpdate);
        video.removeEventListener("ended", onEnded);
        startCanvasFallback();
      }, { once: true });

      video.play().catch(() => {
        video.muted = true;
        video.play().catch(() => {
          video.removeEventListener("timeupdate", onTimeUpdate);
          video.removeEventListener("ended", onEnded);
          startCanvasFallback();
        });
      });
    } else {
      startCanvasFallback();
    }
  });
}

function startDoomsdayTrialCountdown() {
  if (isUserPro()) return;
  const box = document.getElementById("doomsday-trial-box");
  const fill = document.getElementById("doomsday-timer-fill");
  const secEl = document.getElementById("doomsday-sec");

  box.classList.remove("hidden");
  fill.style.width = "100%";

  const totalMs = 7000;
  const start = Date.now();

  if (doomsdayTimerId) clearInterval(doomsdayTimerId);
  doomsdayTimerId = setInterval(() => {
    const elapsed = Date.now() - start;
    const remaining = Math.max(0, totalMs - elapsed);
    const pct = (remaining / totalMs) * 100;
    fill.style.width = `${pct}%`;
    secEl.textContent = (remaining / 1000).toFixed(1);

    if (remaining <= 0) {
      clearInterval(doomsdayTimerId);
      doomsdayTimerId = null;
      box.classList.add("hidden");
    }
  }, 60);
}

document.getElementById("claim-trial-btn").addEventListener("click", () => {
  if (doomsdayTimerId) {
    clearInterval(doomsdayTimerId);
    doomsdayTimerId = null;
  }
  document.getElementById("doomsday-trial-box").classList.add("hidden");
  openAuthModal();
  showToast("Sign in now to activate your 1-Day Free Premium Plan!");
});

// =========================================================
// 8. Pro Key Activation + Winterland Celebration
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
    showToast("Please Sign In first to enter a Pro Key.");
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
  user.purchasedPro = true;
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
  showToast("Pro Key activated! Only Legend Plan remains & all ads removed.");
  return true;
};

// =========================================================
// 9. Cloudflare Turnstile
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
// 10. Page Switching & Next/Prev Navigation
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
  promoKeyBar.style.display = page === "apps-courses" ? "flex" : "none";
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
// 11. Catalog, 4s Download Redirect & Plans/Profile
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
      const inCart = cart.some((c) => c.id === item.id);
      const isProFree = !!(item.proFree && pro);
      const effectivePrice = getEffectivePrice(item);

      let statusBadge = `<span class="status-badge status-live">${item.stockBadge || "Available"}</span>`;
      if (isProFree) {
        statusBadge = `<span class="status-badge status-pro-free">FREE (PRO)</span>`;
      } else if (pro && !item.isAccountProduct) {
        statusBadge = `<span class="status-badge status-discount">-10% PRO</span>`;
      }

      let priceHtml = "";
      if (isProFree) {
        priceHtml = `<span class="price-old">$${item.price.toFixed(2)}</span><span class="price-free">FREE</span>`;
      } else if (pro) {
        priceHtml = `<span class="price-old">$${item.price.toFixed(2)}</span>$${effectivePrice.toFixed(2)} <span class="discount-pill">10% OFF</span>`;
      } else {
        priceHtml = `$${item.price.toFixed(2)} <small>${item.unit}</small>`;
      }

      let actionBtn = "";
      if (isProFree && item.redirectUrl) {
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

  heroBanner.style.display = "none";
  promoKeyBar.style.display = "none";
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
  const boughtPro = hasPurchasedPro();

  if (keyRedeemBanner) {
    keyRedeemBanner.classList.toggle("hidden", boughtPro);
  }

  const visiblePlans = boughtPro
    ? PREMIUM_PLANS.filter((p) => p.isLegend)
    : PREMIUM_PLANS;

  plansGrid.innerHTML = visiblePlans
    .map((plan) => {
      const isCurrent = user && user.premiumPlan && user.premiumPlan.includes("Legend") && plan.isLegend;
      return `
        <article class="plan-card ${plan.popular || plan.isLegend ? "popular" : ""}">
          <span class="plan-badge">${plan.badge}</span>
          <h3>${plan.title}</h3>
          <div class="plan-price">$${plan.price.toFixed(2)} <small>${plan.unit}</small></div>
          <p style="font-size:0.9rem;color:var(--text-soft);margin-bottom:18px;">${plan.description}</p>
          <ul class="plan-features">
            ${plan.features.map((f) => `<li>${f}</li>`).join("")}
          </ul>
          <button type="button" class="btn ${plan.popular || plan.isLegend ? "btn-glow" : "btn-glass"} btn-full" onclick="buyPlan('${plan.id}')">
            ${isCurrent ? "Current Legend Plan ✓" : `Buy ${plan.title}`}
          </button>
        </article>
      `;
    })
    .join("");
}

function renderProfile() {
  const user = getCurrentUser();
  if (!user) {
    profileView.innerHTML = `
      <div class="profile-history-card" style="text-align:center;padding:48px 24px;">
        <h3 style="margin-bottom:10px;">Sign In to Access Your Profile</h3>
        <p style="color:var(--text-muted);margin-bottom:20px;">Login with Email or US Phone Number (+1) to unlock your 1-Day Free Premium Trial and track your Golden Level.</p>
        <button type="button" class="btn btn-glow" onclick="openAuthModal()">Sign In / Create Profile</button>
      </div>
    `;
    return;
  }

  const pro = isUserPro();
  const boughtPro = hasPurchasedPro();
  const level = getUserLevel(user);

  profileView.innerHTML = `
    <div class="profile-header-card">
      <div class="profile-identity">
        <div class="profile-avatar-lg ${pro ? "diamond-pro" : ""}">
          ${pro ? "&#128142;" : user.label.charAt(0).toUpperCase()}
        </div>
        <div>
          <div style="display:flex;align-items:center;gap:10px;flex-wrap:wrap;">
            <h3 style="font-family:var(--font-display);font-size:1.45rem;">${user.label}</h3>
            <span class="golden-lv-badge">&#9733; Lv.${level}</span>
          </div>
          <p style="font-size:0.86rem;color:var(--text-muted);">Signed in with ${user.method === "phone" ? "US Phone (+1)" : "Email"} &bull; Joined ${user.joined}</p>
          <span class="status-badge ${pro ? "status-discount" : "status-soon"}" style="display:inline-block;margin-top:6px;">
            ${
              boughtPro
                ? `RED DIAMOND PRO &bull; ${user.premiumPlan}`
                : pro
                ? "1-DAY FREE TRIAL PREMIUM ACTIVE"
                : "Free Account (Ads Enabled)"
            }
          </span>
        </div>
      </div>
      <div style="display:flex;gap:10px;flex-wrap:wrap;">
        <button type="button" class="btn btn-glass btn-sm" onclick="switchPage('apps-courses')">Back to Store</button>
        <button type="button" class="btn btn-glass btn-sm" onclick="signOutUser()">Sign Out</button>
      </div>
    </div>

    ${
      boughtPro
        ? ""
        : `
        <div class="profile-key-box">
          <div>
            <span class="hero-tag" style="margin-bottom:6px;">Pro Key Option</span>
            <h3 style="font-family:var(--font-display);font-size:1.3rem;">Activate Your Shop-Pro Key</h3>
            <p style="font-size:0.86rem;color:var(--text-soft);">Unlock the glowing Red Diamond icon, FREE Mod APKs, 10% OFF everything, and Ad-Free browsing.</p>
          </div>
          <form id="profile-pro-key-form" class="key-redeem-form" onsubmit="handleProfileKeySubmit(event)">
            <input type="text" id="profile-pro-key-input" placeholder="Shop-Pro-XXXXXX" required />
            <button type="submit" class="btn btn-glow">Activate Key</button>
          </form>
        </div>
      `
    }

    <div class="profile-stats-row">
      <div class="stat-box">
        <strong>&#9733; Lv.${level}</strong>
        <span>Daily Account Level</span>
      </div>
      <div class="stat-box">
        <strong>${user.downloads || 0}</strong>
        <span>Total Downloads</span>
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
      <h3>Usage, Claimed Accounts &amp; Download History</h3>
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
            : `<p style="color:var(--text-muted);">No downloads or orders recorded yet.</p>`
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

window.openDetails = function (id) {
  const item = CATALOG.find((x) => x.id === id);
  if (!item) return;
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
        ${isProFree ? "FREE (Pro Unlocked)" : `$${priceVal.toFixed(2)} ${item.unit}`}
      </strong>
      ${
        isProFree && item.redirectUrl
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
// 12. Auth Modal (Grants 1-Day Premium Trial on Login)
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
  renderCatalog();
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

  const isNewUser = !usersDB[userId];
  if (isNewUser) {
    usersDB[userId] = {
      id: userId,
      label: label,
      method: authMode,
      joined: new Date().toLocaleDateString(),
      joinedAt: Date.now(),
      purchasedPro: false,
      isPro: true,
      trialExpiresAt: Date.now() + 86400000,
      premiumPlan: "1-Day Free Trial",
      redeemedKeys: [],
      downloads: 0,
      history: [
        {
          title: "1-Day Free Premium Plan Activated",
          type: "Login Bonus",
          detail: "24-hour full Pro Trial unlocked",
          date: new Date().toLocaleString()
        }
      ]
    };
  } else {
    if (!usersDB[userId].purchasedPro && !usersDB[userId].trialExpiresAt) {
      usersDB[userId].trialExpiresAt = Date.now() + 86400000;
      usersDB[userId].isPro = true;
      usersDB[userId].premiumPlan = "1-Day Free Trial";
    }
    if (!usersDB[userId].joinedAt) {
      usersDB[userId].joinedAt = Date.now();
    }
  }
  saveUsersDB();

  currentUserId = userId;
  localStorage.setItem("novahub_current_user", currentUserId);
  updateUIForUserState();
  closeAuthModal();
  renderCatalog();
  if (currentPage === "plans") renderPlans();
  if (currentPage === "profile") renderProfile();
  showToast(`Welcome, ${label}! 1-Day Premium Plan is active.`);
});

// =========================================================
// 13. Cart, Google Play/Pay, PayPal, Card & Claim Account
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
  if (!item) return;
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
    cart.push({ id: plan.id, title: `${plan.title} Plan`, price: plan.price, unit: plan.unit, isPlan: true, planTitle: plan.title });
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
  document.getElementById("payment-confirmed-panel").classList.add("hidden");
  document.getElementById("popup-payment-form").classList.remove("hidden");
  paymentPopup.classList.add("open");
  initRealPaymentButtonsIfConfigured();
}

function initRealPaymentButtonsIfConfigured() {
  // Mount Google Pay button if merchant ID configured
  const gpayMount = document.getElementById("gpay-button-mount");
  gpayMount.innerHTML = "";
  if (
    window.google &&
    google.payments &&
    google.payments.api &&
    PAYMENT_CONFIG.googleMerchantId !== "YOUR_GOOGLE_MERCHANT_ID"
  ) {
    try {
      const client = new google.payments.api.PaymentsClient({ environment: "PRODUCTION" });
      const btn = client.createButton({
        onClick: () => {
          const total = getCartTotal().toFixed(2);
          const req = {
            apiVersion: 2,
            apiVersionMinor: 0,
            allowedPaymentMethods: [{
              type: "CARD",
              parameters: { allowedAuthMethods: ["PAN_ONLY", "CRYPTOGRAM_3DS"], allowedCardNetworks: ["MASTERCARD", "VISA"] },
              tokenizationSpecification: {
                type: "PAYMENT_GATEWAY",
                parameters: { gateway: "stripe", "stripe:version": "2018-10-31", "stripe:publishableKey": "pk_live_YOUR_KEY" }
              }
            }],
            merchantInfo: { merchantId: PAYMENT_CONFIG.googleMerchantId, merchantName: PAYMENT_CONFIG.googleMerchantName },
            transactionInfo: { totalPriceStatus: "FINAL", totalPrice: total, currencyCode: "USD" }
          };
          client.loadPaymentData(req).then(() => handlePaymentConfirmed("Google Pay")).catch(() => {});
        }
      });
      gpayMount.appendChild(btn);
    } catch (e) {}
  }
}

window.revealAccountClaim = function (btnEl, boxId) {
  const box = document.getElementById(boxId);
  if (box) box.classList.remove("hidden");
  if (btnEl) btnEl.textContent = "Account Claimed ✓";
  showToast("CapCut Pro Account Email & Password unlocked!");
};

window.copyCredText = function (text) {
  navigator.clipboard?.writeText(text).then(() => showToast(`Copied: ${text}`)).catch(() => {});
};

function handlePaymentConfirmed(methodLabel) {
  const country = document.getElementById("billing-country").value;
  const purchasedItems = [...cart];
  const rewardsContainer = document.getElementById("confirmed-rewards-list");
  const user = getCurrentUser();

  rewardsContainer.innerHTML = purchasedItems
    .map((cartItem, idx) => {
      const fullItem = CATALOG.find((c) => c.id === cartItem.id);

      if (fullItem && fullItem.isAccountProduct) {
        return `
          <div class="reward-claim-card">
            <h4>${fullItem.title}</h4>
            <p style="font-size:0.84rem;color:var(--text-soft);margin-bottom:10px;">Click below to claim your 30-day account credentials:</p>
            <button type="button" class="btn btn-glow btn-sm" onclick="revealAccountClaim(this, 'claim-box-${idx}')">Claim Account</button>
            <div class="cred-box hidden" id="claim-box-${idx}">
              <div><strong>Email:</strong> <code>${fullItem.accountEmail}</code> <button type="button" class="btn btn-glass btn-sm" style="padding:2px 8px;font-size:0.72rem;" onclick="copyCredText('${fullItem.accountEmail}')">Copy</button></div>
              <div style="margin-top:4px;"><strong>Password:</strong> <code>${fullItem.accountPass}</code> <button type="button" class="btn btn-glass btn-sm" style="padding:2px 8px;font-size:0.72rem;" onclick="copyCredText('${fullItem.accountPass}')">Copy</button></div>
            </div>
          </div>
        `;
      }

      if (fullItem && fullItem.tutorialUrl) {
        return `
          <div class="reward-claim-card">
            <h4>${fullItem.title}</h4>
            <p style="font-size:0.84rem;color:var(--text-soft);margin-bottom:10px;">Your tutorial link is unlocked:</p>
            <a href="${fullItem.tutorialUrl}" target="_blank" rel="noopener noreferrer" class="btn btn-glow btn-sm">Watch Tutorial Now &rarr;</a>
          </div>
        `;
      }

      if (fullItem && fullItem.redirectUrl) {
        return `
          <div class="reward-claim-card">
            <h4>${fullItem.title}</h4>
            <button type="button" class="btn btn-glow btn-sm" onclick="paymentPopup.classList.remove('open');startDownloadRedirect('${fullItem.id}');">Download Now (4s)</button>
          </div>
        `;
      }

      return `
        <div class="reward-claim-card">
          <h4>${cartItem.title}</h4>
          <p style="font-size:0.84rem;color:#34d399;">Activated via ${methodLabel} (${country}).</p>
        </div>
      `;
    })
    .join("");

  if (user) {
    purchasedItems.forEach((p) => {
      if (p.isPlan) {
        user.purchasedPro = true;
        user.isPro = true;
        user.premiumPlan = p.planTitle || p.title;
      }
      addUserHistory({
        title: p.title,
        type: `${methodLabel} (${country})`,
        detail: "Payment Confirmed",
        amount: p.price
      });
    });
    saveUsersDB();
    updateUIForUserState();
  }

  cart = [];
  saveCart();
  updateCartUI();
  renderCatalog();
  if (currentPage === "plans") renderPlans();
  if (currentPage === "profile") renderProfile();

  document.getElementById("popup-payment-form").classList.add("hidden");
  document.getElementById("payment-confirmed-panel").classList.remove("hidden");
  document.getElementById("floating-vip-chat-btn").classList.remove("hidden");
  playWinterChime();
  showToast("Payment confirmed! Claim your account or chat on WhatsApp.");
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
  document.getElementById("gpay-step-fields").classList.toggle("hidden", paymentPopupMethod !== "Google Play");
  document.getElementById("paypal-step-fields").classList.toggle("hidden", paymentPopupMethod !== "PayPal");
  document.getElementById("card-step-fields").classList.toggle("hidden", paymentPopupMethod !== "Credit Card");
});

document.getElementById("popup-payment-form").addEventListener("submit", (e) => {
  e.preventDefault();

  if (paymentPopupMethod === "Google Play") {
    const gEmail = document.getElementById("gpay-email").value.trim();
    const gRef = document.getElementById("gpay-ref").value.trim();
    if (!gEmail || !gEmail.includes("@") || !gRef) {
      showToast("Enter your Google Play email and Order / Reference ID.");
      return;
    }
  } else if (paymentPopupMethod === "PayPal") {
    const email = document.getElementById("paypal-email").value.trim();
    const name = document.getElementById("paypal-note").value.trim();
    if (!email || !email.includes("@") || !name) {
      showToast("Please enter your PayPal email and billing name.");
      return;
    }
  } else {
    if (!PAYMENT_CONFIG.stripePaymentLink.includes("YOUR_REAL_PAYMENT_LINK")) {
      window.open(PAYMENT_CONFIG.stripePaymentLink, "_blank", "noopener,noreferrer");
    }
    const holder = document.getElementById("card-holder").value.trim();
    const num = document.getElementById("card-number").value.replace(/\s/g, "");
    const exp = document.getElementById("card-expiry").value.trim();
    const cvv = document.getElementById("card-cvv").value.trim();
    if (!holder || num.length < 12 || !exp || cvv.length < 3) {
      showToast("Please fill in all Credit / Debit Card fields.");
      return;
    }
  }

  handlePaymentConfirmed(paymentPopupMethod);
});

// =========================================================
// 14. Global Listeners & Init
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
initTrailerExperience();
