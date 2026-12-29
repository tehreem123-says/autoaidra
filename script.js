// AutoAidra frontend (static website, no backend required).
// Data is stored locally in this browser (localStorage) via local-api.js.

const $ = (selector, root = document) => root.querySelector(selector);
const $$ = (selector, root = document) => [...root.querySelectorAll(selector)];

const pages = $$(".page");
const sectionName = $("#currentSection");
const toastBox = $("#toast");
const authScreen = $("#authScreen");

const pageNames = {
  home: "Home", services: "Services", booking: "Book a Service", emergency: "Emergency Assistance",
  assistant: "AI Assistant", marketplace: "Buy & Sell", rentals: "Rent a Car", messages: "Messages",
  adDetail: "Ad details", mybookings: "My Bookings", myrentals: "My Rentals", orders: "My Orders", wallet: "Wallet",
  profile: "My Profile", provider: "Service Provider", seller: "Seller Dashboard",
  admin: "Admin Dashboard"
};

const translations = {
  en: {
    "page.home": "Home", "page.services": "Services", "page.booking": "Book a Service",
    "page.emergency": "Emergency Assistance", "page.assistant": "AI Assistant",
    "page.marketplace": "Buy & Sell", "page.rentals": "Rent a Car", "page.messages": "Messages", "page.adDetail": "Ad details",
    "page.mybookings": "My Bookings", "page.myrentals": "My Rentals", "page.orders": "My Orders",
    "page.wallet": "Wallet", "page.profile": "My Profile", "page.provider": "Service Provider",
    "page.seller": "Seller Dashboard", "page.admin": "Admin Dashboard",
    "home.subtitle": "Your vehicle care starts here",
    "home.title": "What does your vehicle need today?",
    "home.titleSub": "Verified workshops, mobile mechanics and roadside help — all in one place.",
    "home.emergency": "Emergency Assistance",
    "home.emergencySub": "Stuck on the road? Get help fast",
    "home.assistant": "Ask a question in Urdu or English",
    "home.mainServices": "Popular services",
    "home.vehicles": "My Vehicles",
    "home.addVehicle": "Add vehicle",
    "home.nearby": "Nearby Providers",
    "home.seeAll": "See all",
    "home.quick": "Manage your activity",
    "service.repair": "Car Repair & Maintenance",
    "service.repairSub": "Workshops, mechanics and routine care",
    "service.roadside": "Roadside Assistance",
    "service.roadsideSub": "Towing, battery, fuel and breakdown help",
    "service.roadsideEmergency": "Roadside Emergency Assistance",
    "service.market": "Buy & Sell",
    "service.marketSub": "Vehicles, parts and accessories",
    "service.rent": "Rent a Car",
    "service.rentSub": "Regular rentals and Baraat packages",
    "services.title": "Find the help your vehicle needs",
    "services.subtitle": "Search, explore and book the right service.",
    "booking.title": "Book a vehicle service",
    "market.title": "Buy & Sell",
    "market.sell": "Sell",
    "rent.regular": "Regular Car Rentals",
    "rent.baraat": "Baraat Packages",
    "nav.home": "Home", "nav.services": "Services", "nav.buySell": "Buy & Sell",
    "nav.bookings": "Bookings", "nav.messages": "Messages", "nav.profile": "Profile",
    "nav.wallet": "AutoAidra Wallet", "nav.rentals": "Rentals", "nav.orders": "Orders",
    "common.search": "Search", "common.getHelp": "Get help now →", "common.send": "Send",
    "common.save": "Save", "common.submitRequest": "Review & submit request",
    "empty.noVehicles": "No vehicles saved yet.",
    "loading.providers": "Loading provider records…",
    "providers.notConnected": "Approved providers",
    "providers.notice": "No approved providers are listed yet. New applications appear here after admin approval.",
    "providers.open": "Open provider workspace →",
    "providers.none": "No provider applications have been submitted.",
    "providers.error": "Could not load provider records.",
    "profile.extrasSaved": "Saved on this device only.",
    "notifications.saved": "Preferences are saved on this device only."
  },
  ur: {
    "page.home": "ہوم", "page.services": "خدمات", "page.booking": "سروس بک کریں",
    "page.emergency": "ہنگامی امداد", "page.assistant": "AI معاون",
    "page.marketplace": "خرید و فروخت", "page.adDetail": "اشتہار کی تفصیل", "page.rentals": "کار کرایہ", "page.messages": "پیغامات",
    "page.mybookings": "میری بکنگ", "page.myrentals": "میرے کرائے", "page.orders": "میرے آرڈرز",
    "page.wallet": "والٹ", "page.profile": "میری پروفائل", "page.provider": "سروس فراہم کنندہ",
    "page.seller": "سیلر ڈیش بورڈ", "page.admin": "ایڈمن ڈیش بورڈ",
    "home.subtitle": "آپ کی گاڑی کی دیکھ بھال یہاں سے شروع کریں",
    "home.title": "آج آپ کی گاڑی کو کیا چاہیے؟",
    "home.titleSub": "تصدیق شدہ ورکشاپس، موبائل میکینک اور سڑک کنارے مدد — سب ایک جگہ۔",
    "home.emergency": "ہنگامی امداد",
    "home.emergencySub": "سڑک پر پھنس گئے؟ فوری مدد حاصل کریں",
    "home.assistant": "اردو یا انگریزی میں سوال پوچھیں",
    "home.mainServices": "مشہور خدمات",
    "home.vehicles": "میری گاڑیاں",
    "home.addVehicle": "گاڑی شامل کریں",
    "home.nearby": "قریبی سروس فراہم کرنے والے",
    "home.seeAll": "سب دیکھیں",
    "home.quick": "اپنی سرگرمی کا انتظام کریں",
    "service.repair": "کار کی مرمت اور دیکھ بھال",
    "service.repairSub": "ورکشاپس، میکینک اور معمول کی دیکھ بھال",
    "service.roadside": "سڑک کنارے امداد",
    "service.roadsideSub": "ٹو، بیٹری، ایندھن اور خرابی کی مدد",
    "service.roadsideEmergency": "ہنگامی سڑک امداد",
    "service.market": "خرید و فروخت",
    "service.marketSub": "گاڑیاں، پرزے اور لوازمات",
    "service.rent": "کار کرایہ پر لیں",
    "service.rentSub": "عام کرایہ اور بارات پیکجز",
    "services.title": "آپ کی گاڑی کو جس مدد کی ضرورت ہے وہ تلاش کریں",
    "services.subtitle": "صحیح سروس تلاش کریں، دیکھیں اور بک کریں۔",
    "booking.title": "گاڑی کی سروس بک کریں",
    "market.title": "خرید و فروخت",
    "market.sell": "فروخت",
    "rent.regular": "عام کار کرائے",
    "rent.baraat": "بارات پیکجز",
    "nav.home": "ہوم", "nav.services": "خدمات", "nav.buySell": "خرید و فروخت",
    "nav.bookings": "بکنگ", "nav.messages": "پیغامات", "nav.profile": "پروفائل",
    "nav.wallet": "آٹو ایڈرا والٹ", "nav.rentals": "کرایہ", "nav.orders": "آرڈرز",
    "common.search": "تلاش کریں", "common.getHelp": "ابھی مدد حاصل کریں →", "common.send": "بھیجیں",
    "common.save": "محفوظ کریں", "common.submitRequest": "درخواست کا جائزہ لیں اور جمع کروائیں",
    "empty.noVehicles": "ابھی کوئی گاڑی محفوظ نہیں ہے۔",
    "loading.providers": "فراہم کنندہ ریکارڈ لوڈ ہو رہے ہیں…",
    "providers.notConnected": "تصدیق شدہ فراہم کنندگان",
    "providers.notice": "ابھی کوئی تصدیق شدہ فراہم کنندہ موجود نہیں۔ ایڈمن کی منظوری کے بعد وہ یہاں نظر آئیں گے۔",
    "providers.open": "سروس فراہم کنندہ صفحہ کھولیں →",
    "providers.none": "ابھی کوئی فراہم کنندہ درخواست جمع نہیں ہوئی۔",
    "providers.error": "فراہم کنندہ ریکارڈ لوڈ نہیں ہو سکے۔",
    "profile.extrasSaved": "صرف اس ڈیوائس پر محفوظ ہے۔",
    "notifications.saved": "ترجیحات صرف اس ڈیوائس پر محفوظ ہیں۔"
  }
};

const originalLabels = new Map();
$$("[data-i18n]").forEach((element) => {
  originalLabels.set(element.dataset.i18n, element.textContent);
});

const categoryIcons = {
  Repair: '<path d="M14.7 6.3a5 5 0 0 0-6.4 6.4L3 18l3 3 5.3-5.3a5 5 0 0 0 6.4-6.4l-3 3-3-3 3-3Z"/>',
  Maintenance: '<path d="M12 3v3M12 18v3M3 12h3M18 12h3M6 6l2 2M16 16l2 2M18 6l-2 2M8 16l-2 2"/><circle cx="12" cy="12" r="3"/>',
  Emergency: '<circle cx="12" cy="12" r="9"/><circle cx="12" cy="12" r="3.5"/><path d="m5.6 5.6 3.9 3.9M18.4 5.6l-3.9 3.9M5.6 18.4l3.9-3.9M18.4 18.4l-3.9-3.9"/>',
  Detailing: '<path d="m12 3 1.9 4.6L18.5 9.5l-4.6 1.9L12 16l-1.9-4.6-4.6-1.9 4.6-1.9L12 3Z"/><path d="M18 16v5M15.5 18.5h5"/>',
  Diagnostics: '<path d="M4 18a8 8 0 1 1 16 0"/><path d="m12 14 4-4M12 18h.01"/>',
  Customization: '<path d="M4 7h10M18 7h2M4 17h2M10 17h10"/><circle cx="16" cy="7" r="2"/><circle cx="8" cy="17" r="2"/>'
};

const serviceCatalog = [
  { key: "Repair", label: { en: "Repair", ur: "مرمت" }, items: ["Engine", "Transmission", "Brakes", "Suspension", "Steering", "Electrical", "Cooling System"] },
  { key: "Maintenance", label: { en: "Maintenance", ur: "دیکھ بھال" }, items: ["Oil Change", "Filter Replacement", "Brake Service", "Battery", "Tyres", "General Inspection"] },
  { key: "Emergency", label: { en: "Emergency & Roadside", ur: "ہنگامی اور سڑک امداد" }, items: ["Towing", "Battery Jump-Start", "Flat Tyre", "Fuel Delivery", "Breakdown Assistance", "Mobile Mechanic"] },
  { key: "Detailing", label: { en: "Detailing", ur: "صفائی اور پالش" }, items: ["Car Wash", "Interior Cleaning", "Polishing", "Ceramic Coating", "PPF", "Wrapping"] },
  { key: "Diagnostics", label: { en: "Diagnostics & Inspection", ur: "تشخیص اور معائنہ" }, items: ["Computer Diagnostics", "Engine Diagnostics", "Electrical Diagnostics", "Vehicle Inspection"] },
  { key: "Customization", label: { en: "Customisation", ur: "حسب خواہش تبدیلی" }, items: ["Accessories", "Lights", "Audio", "Interior", "Exterior Modifications"] }
];

const urduServiceItems = {
  Engine: "انجن", Transmission: "گیئر باکس", Brakes: "بریکس", Suspension: "سسپنشن", Steering: "اسٹیئرنگ",
  Electrical: "الیکٹریکل", "Cooling System": "کولنگ سسٹم", "Oil Change": "آئل چینج",
  "Filter Replacement": "فلٹر تبدیلی", "Brake Service": "بریک سروس", Battery: "بیٹری", Tyres: "ٹائر",
  "General Inspection": "عام معائنہ", Towing: "ٹو", "Battery Jump-Start": "بیٹری اسٹارٹ",
  "Flat Tyre": "پنکچر ٹائر", "Fuel Delivery": "ایندھن کی ترسیل", "Breakdown Assistance": "خرابی کی مدد",
  "Mobile Mechanic": "موبائل میکینک", "Car Wash": "کار واش", "Interior Cleaning": "اندرونی صفائی",
  Polishing: "پالش", "Ceramic Coating": "سیرامک کوٹنگ", PPF: "پی پی ایف", Wrapping: "ریپنگ",
  "Computer Diagnostics": "کمپیوٹر تشخیص", "Engine Diagnostics": "انجن تشخیص",
  "Electrical Diagnostics": "الیکٹریکل تشخیص", "Vehicle Inspection": "گاڑی کا معائنہ",
  Accessories: "لوازمات", Lights: "لائٹس", Audio: "آڈیو", Interior: "اندرونی حصہ",
  "Exterior Modifications": "بیرونی تبدیلی"
};

const state = {
  currentEmail: "",
  currentName: "",
  authMethod: "email",
  authIntent: "login",
  user: null,
  isAdmin: false,
  wallet: null,
  vehicles: [],
  providers: null,
  providersError: "",
  editingVehicleId: null,
  currentService: "",
  adminTab: "overview",
  adminRevenueRange: "month",
  adminAdFilter: "all",
  adminWalletSearch: "",
  adminWalletTxFilter: "all",
  adminSelectedWalletEmail: "",
  adminTransferDraft: null,
  myAds: [],
  publicAds: [],
  currentAd: null,
  myAdsTab: "active",
  sellerAdsTab: "active",
  rentals: { vehicles: [], packages: [], bookings: [] },
  rentalTab: "regular",
  messageThread: { withEmail: "", adId: "", adTitle: "" },
  fees: { carAdFeeFixed: 500, adRerunFeeFixed: 500, bookingFeePercent: 2 },
  language: "en",
  theme: "light"
};

function storageGet(key, fallback) {
  try {
    const value = localStorage.getItem("autoaidra:" + key);
    return value === null ? fallback : JSON.parse(value);
  } catch {
    return fallback;
  }
}

function storageSet(key, value) {
  try {
    localStorage.setItem("autoaidra:" + key, JSON.stringify(value));
    return true;
  } catch (e) {
    console.warn("storageSet failed", key, e);
    return false;
  }
}

function t(key) {
  return translations[state.language]?.[key] ?? translations.en[key] ?? originalLabels.get(key) ?? key;
}

function escapeHtml(value) {
  return String(value ?? "").replace(/[&<>"']/g, (character) => ({
    "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;"
  })[character]);
}

function showToast(message) {
  if (!toastBox) return;
  toastBox.textContent = message;
  toastBox.classList.add("show");
  clearTimeout(showToast.timer);
  showToast.timer = setTimeout(() => toastBox.classList.remove("show"), 3800);
}

function setBusy(button, busy, busyLabel = "Working…") {
  if (!button) return;
  if (busy) {
    button.dataset.originalText = button.textContent;
    button.disabled = true;
    button.textContent = busyLabel;
  } else {
    button.disabled = false;
    button.textContent = button.dataset.originalText || button.textContent;
  }
}

function errorMessage(error, fallback = "Request failed.") {
  if (error instanceof Error) return error.message || fallback;
  if (typeof error === "string") return error;
  return fallback;
}

function extractApiError(data, status) {
  const error = data?.error;
  if (typeof error === "string") return error;
  if (error?.message) return error.message;
  if (data?.message) return data.message;
  return status ? `Request failed (${status}).` : "Request failed.";
}

async function api(path, { method = "GET", body, busyButton, busyLabel } = {}) {
  try {
    setBusy(busyButton, true, busyLabel);
    if (!window.AutoAidraLocalApi || typeof window.AutoAidraLocalApi.request !== "function") {
      throw new Error("Local demo data is not available. Please reload the page.");
    }
    const data = await window.AutoAidraLocalApi.request(path, { method, body });
    if (data && data.error) throw new Error(extractApiError(data, 400));
    return data?.data !== undefined ? data.data : data;
  } finally {
    if (busyButton) setBusy(busyButton, false);
  }
}

async function authApi(path, body, busyButton, busyLabel) {
  const result = await api(path, { method: "POST", body, busyButton, busyLabel });
  if (result?.error) throw new Error(extractApiError(result, 400));
  return result;
}

const serviceCategoryLabelsUr = {
  all: "تمام کیٹیگریز", Repair: "مرمت", Maintenance: "دیکھ بھال", Emergency: "ہنگامی اور سڑک امداد",
  Detailing: "صفائی اور پالش", Diagnostics: "تشخیص اور معائنہ", Customization: "حسب خواہش تبدیلی"
};

function formatMoney(value) {
  return Number(value || 0).toLocaleString("en-PK", { minimumFractionDigits: 2, maximumFractionDigits: 2 });
}

let currentPage = "home";
let currentAuthStepName = "Intro";
const pageTrail = [];

function safePushState(stateObj) {
  try { history.pushState(stateObj, ""); } catch (e) {}
}
function safeReplaceState(stateObj) {
  try { history.replaceState(stateObj, ""); } catch (e) {}
}
function closeMobileMenu() {
  $("#headerActions")?.classList.remove("open");
  $("#mobileMenuBtn")?.setAttribute("aria-expanded", "false");
}

function renderPageUI(name) {
  if (name === "admin" && !state.isAdmin) name = "home";
  const target = $("#page-" + name);
  if (!target) return "home";
  pages.forEach((page) => page.classList.remove("active"));
  target.classList.add("active");
  currentPage = name;
  closeMobileMenu();
  $$(".bottom-nav-item").forEach((button) => {
    button.classList.toggle("active", button.dataset.page === name || (name === "adDetail" && button.dataset.page === "marketplace"));
  });
  if (sectionName) sectionName.textContent = t("page." + name) || pageNames[name] || name;
  window.scrollTo({ top: 0, behavior: "smooth" });
  if (name === "admin") {
    const tab = state.adminTab || "overview";
    $$(".admin-tab").forEach((b) => b.classList.toggle("active", b.dataset.adminTab === tab));
    if ($("#adminMobileTabSelect")) $("#adminMobileTabSelect").value = tab;
    $$(".admin-panel").forEach((p) => p.classList.toggle("active", p.id === "adminView-" + tab));
    loadAdminTab(tab);
  }
  if (name === "orders") loadOrders();
  if (name === "rentals") loadRentals();
  if (name === "messages") renderMessages();
  if (name === "home" || name === "services") loadProviders();
  if (name === "marketplace") { loadMyAds(); loadPublicListings(); }
  if (name === "adDetail" && state.currentAd?.id) loadAdDetail(state.currentAd.id);
  if (name === "seller") loadMyAds();
  if (name === "booking") { loadMechanics(); loadBookings(); }
  if (name === "provider") { renderAccountIdentity(); loadBookings(); prefillProviderForm(); if (state.isAdmin) loadAdminApplications(); }
  if (name === "wallet") loadWallet();
  return name;
}

function showPage(name, opts = {}) {
  const prev = currentPage;
  const shown = renderPageUI(name);
  if (!opts.fromHistory) {
    if (shown !== prev) {
      pageTrail.push(prev);
      if (pageTrail.length > 40) pageTrail.shift();
    }
    safePushState({ aaPage: shown });
  }
}

function goBackPage() {
  if (closeAllModalsSafe()) {
    return;
  }
  while (pageTrail.length) {
    const candidate = pageTrail.pop();
    if (candidate && candidate !== currentPage) {
      if (candidate === "admin" && !state.isAdmin) continue;
      renderPageUI(candidate);
      safeReplaceState({ aaPage: candidate });
      return;
    }
  }
  if (currentPage !== "home") {
    renderPageUI("home");
    safeReplaceState({ aaPage: "home" });
  }
}

// Direct one-click open for Admin Dashboard and Mechanic Workspace (100% local, no login/signup form)
async function openAdminDirect(btn) {
  try {
    if (!state.isAdmin || state.user?.email !== "tehreemramzan14@gmail.com") {
      const res = await api("/api/auth/quick-admin", { method: "POST", body: {}, busyButton: btn, busyLabel: "Opening…" });
      if (res?.user) state.user = res.user;
      await refreshMe();
      await Promise.all([loadWallet(), loadVehicles(), loadProviders(), loadMechanics(), loadBookings(), loadMyAds()]);
      if (state.isAdmin) await loadAdminApplications();
    } else {
      await refreshMe();
    }
    hideAuth();
    closeAllModals();
    showPage("admin");
  } catch (error) {
    showToast(errorMessage(error, "Could not open Admin Dashboard."));
    setAuthMessage(errorMessage(error, "Could not open Admin Dashboard."), "error");
  }
}

async function openMechanicDirect(btn) {
  try {
    if (!state.user) {
      const res = await api("/api/auth/quick-mechanic", { method: "POST", body: {}, busyButton: btn, busyLabel: "Opening…" });
      if (res?.user) state.user = res.user;
      await refreshMe();
      hideAuth();
      await Promise.all([loadWallet(), loadVehicles(), loadProviders(), loadMechanics(), loadBookings(), loadMyAds()]);
    } else {
      await refreshMe();
    }
    hideAuth();
    closeAllModals();
    showPage("provider");
    if (!state.user?.providerStatus) {
      showToast("Mechanic workspace opened. Add workshop details or view bookings.");
    }
  } catch (error) {
    showToast(errorMessage(error, "Could not open Mechanic Workspace."));
    setAuthMessage(errorMessage(error, "Could not open Mechanic Workspace."), "error");
  }
}

document.addEventListener("click", (event) => {
  const quickBtn = event.target.closest("[data-quick-open]");
  if (quickBtn) {
    event.preventDefault();
    if (quickBtn.dataset.quickOpen === "admin") openAdminDirect(quickBtn);
    else if (quickBtn.dataset.quickOpen === "mechanic") openMechanicDirect(quickBtn);
    return;
  }
  const authBack = event.target.closest("[data-auth-back]");
  if (authBack) {
    event.preventDefault();
    if (state.user) signOutToAuth("Intro");
    else authStep("Intro");
    return;
  }
  const backBtn = event.target.closest("[data-back-page]");
  if (backBtn) {
    event.preventDefault();
    goBackPage();
    return;
  }
  const pageButton = event.target.closest("[data-page]");
  if (!pageButton) return;
  event.preventDefault();
  const targetPage = pageButton.dataset.page;
  if (targetPage === "admin") { openAdminDirect(pageButton); return; }
  if (targetPage === "booking" && pageButton.dataset.service) state.currentService = pageButton.dataset.service;
  showPage(targetPage);
});

let suppressModalPop = 0;

function openModal(modal) {
  if (!modal) return;
  const wasHidden = modal.classList.contains("hidden");
  modal.classList.remove("hidden");
  modal.setAttribute("aria-hidden", "false");
  if (wasHidden) {
    try {
      const cur = history.state || {};
      if (cur.aaModal !== modal.id) {
        const { aaModal, ...rest } = cur;
        history.pushState({ ...rest, aaModal: modal.id }, "");
      }
    } catch (e) {}
  }
}

function closeModal(modal, opts = {}) {
  if (!modal) return;
  const wasOpen = !modal.classList.contains("hidden");
  modal.classList.add("hidden");
  modal.setAttribute("aria-hidden", "true");
  if (!wasOpen || opts.fromHistory) return;
  try {
    const cur = history.state || {};
    if (cur.aaModal === modal.id) {
      suppressModalPop++;
      history.back();
    }
  } catch (e) {}
}

function closeAllModals(opts = {}) {
  $$(".modal").forEach((m) => {
    m.classList.add("hidden");
    m.setAttribute("aria-hidden", "true");
  });
  if (!opts.fromHistory) {
    try {
      if (history.state && history.state.aaModal) {
        const { aaModal, ...rest } = history.state;
        safeReplaceState({ ...rest });
      }
    } catch (e) {}
  }
}

function closeModalByType(modal, fromHistory = false) {
  if (!modal) return false;
  if (modal.id === "paymentConfirmModal" && typeof closePaymentConfirm === "function") { closePaymentConfirm(false, fromHistory); return true; }
  closeModal(modal, { fromHistory });
  return true;
}
function closeAllModalsSafe() {
  const open = $$(".modal").filter((m) => !m.classList.contains("hidden"));
  if (!open.length) return false;
  closeModalByType(open[open.length - 1]);
  return true;
}

// Universal modal close: X buttons, "Close" buttons, outside/backdrop tap, and Escape key work on EVERY modal
document.addEventListener("click", (event) => {
  const closeTrigger = event.target.closest("[data-close]");
  if (closeTrigger) {
    const modal = closeTrigger.closest(".modal") || $$(".modal").find((m) => !m.classList.contains("hidden"));
    if (modal) { closeModalByType(modal); event.preventDefault(); }
    return;
  }
  if (event.target && event.target.classList && event.target.classList.contains("modal") && !event.target.classList.contains("hidden")) {
    closeModalByType(event.target);
  }
});
document.addEventListener("keydown", (event) => {
  if (event.key !== "Escape") return;
  const openModals = $$(".modal").filter((m) => !m.classList.contains("hidden"));
  if (openModals.length) {
    closeModalByType(openModals[openModals.length - 1]);
    event.preventDefault();
  }
});

function authStep(name, opts = {}) {
  if (!authScreen) return;
  authScreen.hidden = false;
  $$(".auth-step", authScreen).forEach((step) => { step.hidden = true; });
  const target = $("#auth" + name + "Step");
  if (target) target.hidden = false;
  currentAuthStepName = name;
  setAuthMessage("");
  if (!opts.fromHistory) {
    // replace the very first auth entry, otherwise push
    const hasState = !!(history.state && history.state.aaAuthStep);
    if (!hasState && pageTrail.length === 0) safeReplaceState({ aaAuthStep: name });
    else safePushState({ aaAuthStep: name });
  }
}

// Browser / Android phone Back button support (closes modals first, then steps/pages backwards)
window.addEventListener("popstate", (event) => {
  if (suppressModalPop > 0) { suppressModalPop--; return; }
  const openModals = $$(".modal").filter((m) => !m.classList.contains("hidden"));
  if (openModals.length) {
    closeModalByType(openModals[openModals.length - 1], true);
    if (history.state && history.state.aaModal) {
      const stillOpen = openModals.some(m => m.id === history.state.aaModal);
      if (!stillOpen) { const { aaModal, ...rest } = history.state; safeReplaceState({ ...rest }); }
    }
    return;
  }
  const st = event.state || {};
  if (authScreen && !authScreen.hidden) {
    if (st.aaAuthStep) {
      authStep(st.aaAuthStep, { fromHistory: true });
    } else if (st.aaPage && state.user) {
      hideAuth();
      showPage(st.aaPage, { fromHistory: true });
    } else {
      // At auth root: keep user on Intro without looping history forward.
      authStep("Intro", { fromHistory: true });
      safeReplaceState({ aaAuthStep: "Intro" });
    }
    return;
  }
  if (!state.user && st.aaPage) {
    authStep("Intro", { fromHistory: true });
    safeReplaceState({ aaAuthStep: "Intro" });
    return;
  }
  if (st.aaPage && !(st.aaPage === "admin" && !state.isAdmin)) {
    showPage(st.aaPage, { fromHistory: true });
  } else {
    if (currentPage !== "home") {
      showPage("home", { fromHistory: true });
    }
    safeReplaceState({ aaPage: "home" });
  }
});

// Header hamburger menu toggle (was missing a click handler)
$("#mobileMenuBtn")?.addEventListener("click", (event) => {
  event.stopPropagation();
  const menu = $("#headerActions");
  if (!menu) return;
  const isOpen = menu.classList.toggle("open");
  $("#mobileMenuBtn").setAttribute("aria-expanded", isOpen ? "true" : "false");
});
document.addEventListener("click", (event) => {
  const menu = $("#headerActions");
  if (!menu || !menu.classList.contains("open")) return;
  if (!event.target.closest("#headerActions") && !event.target.closest("#mobileMenuBtn")) closeMobileMenu();
});

function startAuth(intent) {
  state.authIntent = intent === "signup" ? "signup" : "login";
  if (state.authIntent === "signup") {
    $("#authSignupPassword") && ($("#authSignupPassword").value = "");
    $("#authSignupConfirm") && ($("#authSignupConfirm").value = "");
    authStep("Signup");
    $("#authSignupName")?.focus();
  } else {
    $("#authPassword") && ($("#authPassword").value = "");
    authStep("Email");
    $("#authEmail")?.focus();
  }
}

function hideAuth() {
  if (authScreen) authScreen.hidden = true;
}

function setAuthMessage(text, type = "") {
  const box = $("#authMessage");
  if (!box) return;
  box.textContent = text;
  box.className = "auth-message" + (type ? " " + type : "");
}

function userDisplayName() {
  return state.user?.name || "AutoAidra member";
}

function greetingFor(name) {
  const hour = new Date().getHours();
  if (state.language === "ur") {
    const part = hour < 12 ? "صبح بخیر" : hour < 17 ? "دن بخیر" : "شام بخیر";
    return `${part}، ${name} 👋`;
  }
  const part = hour < 12 ? "Good morning" : hour < 17 ? "Good afternoon" : "Good evening";
  return `${part}, ${name} 👋`;
}

function updateGreeting() {
  const name = userDisplayName().split(/\s+/)[0] || "there";
  const greeting = $("#greetingText");
  if (greeting) greeting.textContent = greetingFor(name);
}

function applyTheme(theme) {
  state.theme = theme === "dark" ? "dark" : "light";
  document.documentElement.dataset.theme = state.theme;
  document.body.dataset.theme = state.theme;
  const meta = $('meta[name="theme-color"]');
  if (meta) meta.content = state.theme === "dark" ? "#020C26" : "#07215A";
  const select = $("#themeSelect");
  if (select) select.value = state.theme;
  const toggle = $("#themeToggle");
  if (toggle) toggle.title = state.theme === "dark" ? "Switch to light mode" : "Switch to dark mode";
  storageSet("theme", state.theme);
}

function renderServiceCatalog() {
  const container = $("#allServices");
  if (!container) return;
  container.innerHTML = serviceCatalog.map((category) => {
    const label = category.label[state.language] || category.label.en;
    const items = category.items.map((item) => {
      const text = state.language === "ur" ? (urduServiceItems[item] || item) : item;
      const desc = state.language === "ur" ? `${label} کے تحت ${text} — تصدیق شدہ میکینک بک کریں` : `${label}: book a verified mechanic for ${item} service`;
      return `<button class="catalog-item" type="button" data-service="${escapeHtml(item)}" data-category="${escapeHtml(category.key)}" data-search="${escapeHtml((item + " " + text + " " + category.key + " " + label).toLowerCase())}" data-description="${escapeHtml(desc)}">${escapeHtml(text)}</button>`;
    }).join("");
    return `<article class="catalog-category" data-category="${escapeHtml(category.key)}">
      <header><span class="service-icon"><svg class="icon${category.key === "Repair" ? " icon-white" : ""}" viewBox="0 0 24 24">${categoryIcons[category.key] || ""}</svg></span><h3>${escapeHtml(label)}</h3></header>
      <div class="catalog-items">${items}</div>
    </article>`;
  }).join("");
  filterServices();
}

function filterServices() {
  const query = ($("#serviceSearch")?.value || "").trim().toLowerCase();
  const category = $("#serviceCategory")?.value || "all";
  $$("#allServices .catalog-item").forEach((card) => {
    const text = `${card.dataset.search || ""} ${card.dataset.description || ""} ${card.textContent || ""}`.toLowerCase();
    const matches = (!query || text.includes(query)) && (category === "all" || card.dataset.category === category);
    card.style.display = matches ? "" : "none";
  });
  $$("#allServices .catalog-category").forEach((section) => {
    const visible = $$(".catalog-item", section).some((card) => card.style.display !== "none");
    section.style.display = visible ? "" : "none";
  });
}

function applyLanguage(language) {
  state.language = language === "ur" ? "ur" : "en";
  document.documentElement.lang = state.language;
  document.documentElement.dir = state.language === "ur" ? "rtl" : "ltr";
  $$("[data-i18n]").forEach((element) => {
    const text = t(element.dataset.i18n);
    if (text) element.textContent = text;
  });
  const languageToggle = $("#languageToggle");
  if (languageToggle) languageToggle.textContent = state.language === "en" ? "اردو" : "English";
  const heroLang = $("#heroLangToggle");
  if (heroLang) heroLang.textContent = state.language === "en" ? "اردو" : "English";
  const select = $("#languageSelect");
  if (select) select.value = state.language;
  const sInput = $("#serviceSearch");
  if (sInput) sInput.placeholder = state.language === "ur" ? "خدمات تلاش کریں…" : "Search services...";
  $$("#serviceCategory option").forEach((opt) => {
    opt.textContent = state.language === "ur" ? (serviceCategoryLabelsUr[opt.value] || opt.value) : ({
      all: "All categories", Repair: "Repair", Maintenance: "Maintenance", Emergency: "Emergency & Roadside",
      Detailing: "Detailing", Diagnostics: "Diagnostics & Inspection", Customization: "Customisation"
    }[opt.value] || opt.value);
  });
  renderServiceCatalog();
  renderVehicles();
  renderProviders();
  updateGreeting();
  if (sectionName) {
    const activePage = $(".page.active")?.id.replace("page-", "");
    if (activePage) sectionName.textContent = t("page." + activePage) || pageNames[activePage] || activePage;
  }
  storageSet("language", state.language);
}

function loadLocalProfile() {
  const extras = storageGet("profileExtras", {});
  const fields = {
    profileCity: "city", profilePicture: "picture", profileAddressType: "addressType",
    profileAddress: "address", profileEmergencyName: "emergencyName", profileEmergencyPhone: "emergencyPhone"
  };
  Object.entries(fields).forEach(([id, key]) => {
    const element = $("#" + id);
    if (element && extras[key]) element.value = extras[key];
  });
  if (extras.picture) {
    const avatar = $("#profileAvatarImg");
    if (avatar) avatar.src = extras.picture;
  }
  const notify = storageGet("notifications", { push: true, email: true, sms: false, payments: true, bookings: true });
  const notifyFields = {
    notifyPush: "push", notifyEmail: "email", notifySms: "sms",
    notifyPayments: "payments", notifyBookings: "bookings"
  };
  Object.entries(notifyFields).forEach(([id, key]) => {
    const element = $("#" + id);
    if (element && typeof notify[key] === "boolean") element.checked = notify[key];
  });
}

function providerStatusLabel(status) {
  const labels = {
    draft: "Application not submitted", pending: "Under review", submitted: "Under review",
    approved: "Approved", rejected: "Not approved"
  };
  return labels[status] || "Not submitted";
}

function renderAccountIdentity() {
  const name = userDisplayName();
  const email = state.user?.email || "";
  const role = state.isAdmin ? "Admin" : state.user?.accountType === "provider" ? "Service provider" : state.user?.accountType === "seller" ? "Seller" : "Customer";

  $("#profileName") && ($("#profileName").textContent = name);
  $("#profileRole") && ($("#profileRole").textContent = role + " account");
  $("#profileFullName") && ($("#profileFullName").value = name);
  $("#profileEmail") && ($("#profileEmail").value = email);
  $("#providerFullName") && (!$("#providerFullName").value ? ($("#providerFullName").value = name) : null);
  $("#providerEmail") && ($("#providerEmail").value = email);

  const status = $("#profileStatus");
  if (status) {
    status.textContent = state.user?.accountType ? "Account active" : "Setup incomplete";
    status.className = "status " + (state.user?.accountType ? "success" : "pending");
  }
  const providerStatus = $("#providerStatus");
  if (providerStatus) {
    const providerState = state.user?.providerStatus;
    providerStatus.textContent = providerStatusLabel(providerState);
    providerStatus.className = "status " + (
      providerState === "approved" ? "success" : providerState === "rejected" ? "cancelled" : "pending"
    );
  }
  $("#adminCapability")?.classList.remove("hidden");
  $("#headerSignOutBtn")?.classList.toggle("hidden", !state.user);
  $("#headerSignInBtn")?.classList.toggle("hidden", !!state.user);
  updateGreeting();
}

function createVehicleRow(vehicle) {
  const row = document.createElement("div");
  row.className = "vehicle-row";

  const icon = document.createElement("span");
  icon.innerHTML = '<svg class="icon" viewBox="0 0 24 24" aria-hidden="true"><path d="M5 16v2M19 16v2M3 16h18v-3l-2-5H5L3 13v3Z"/><path d="M7 13h.01M17 13h.01"/></svg>';

  const info = document.createElement("div");
  const title = document.createElement("b");
  title.textContent = `${vehicle.make || ""} ${vehicle.model || ""}`.trim() || "Vehicle";
  const meta = document.createElement("small");
  meta.textContent = [vehicle.type, vehicle.year].filter(Boolean).join(" · ") || "AutoAidra vehicle";
  info.append(title, meta);

  const actions = document.createElement("div");
  actions.className = "vehicle-actions";

  const edit = document.createElement("button");
  edit.type = "button";
  edit.textContent = "Edit";
  edit.addEventListener("click", () => {
    state.editingVehicleId = vehicle.id || vehicle._id;
    $("#profileVehicleType").value = vehicle.type || "car";
    $("#profileVehicleMake").value = vehicle.make || "";
    $("#profileVehicleModel").value = vehicle.model || "";
    $("#profileVehicleYear").value = vehicle.year || "";
    showPage("profile");
    const form = $("#profileVehicleForm");
    form.classList.remove("hidden");
    $("#profileVehicleMake").focus();
  });

  const remove = document.createElement("button");
  remove.type = "button";
  remove.className = "danger";
  remove.textContent = "Delete";
  remove.addEventListener("click", async () => {
    const id = vehicle.id || vehicle._id;
    if (!id) return;
  const confirmed = await openPaymentConfirm({
    eyebrow: "MY VEHICLES",
    title: "Remove vehicle",
    body: "Delete this vehicle from your AutoAidra account?",
    label: "Action",
    amount: 0,
    meta: "This cannot be undone.",
    okLabel: "Delete vehicle",
    cancelLabel: "Cancel"
  });
  if (!confirmed) return;
    try {
      await api(`/api/vehicles/${encodeURIComponent(id)}`, { method: "DELETE" });
      await loadVehicles();
      showToast("Vehicle removed.");
    } catch (error) {
      showToast(errorMessage(error, "Could not remove vehicle."));
    }
  });

  actions.append(edit, remove);
  row.append(icon, info, actions);
  return row;
}

function renderVehicles() {
  ["homeVehicleList", "vehicleList"].forEach((id) => {
    const list = $("#" + id);
    if (!list) return;
    list.innerHTML = "";
    if (!state.vehicles.length) {
      const empty = document.createElement("div");
      empty.className = "empty-state compact";
      empty.textContent = t("empty.noVehicles");
      list.appendChild(empty);
      return;
    }
    state.vehicles.forEach((vehicle) => list.appendChild(createVehicleRow(vehicle)));
  });
}

function fillVehicleSelect(select, placeholder) {
  if (!select) return;
  const fragment = document.createDocumentFragment();
  const first = document.createElement("option");
  first.value = "";
  first.textContent = placeholder;
  fragment.appendChild(first);
  state.vehicles.forEach((vehicle) => {
    const option = document.createElement("option");
    option.value = vehicle.id || vehicle._id || "";
    option.textContent = `${vehicle.make || ""} ${vehicle.model || ""} ${vehicle.year || ""}`.replace(/\s+/g, " ").trim() || "Vehicle";
    fragment.appendChild(option);
  });
  select.replaceChildren(fragment);
}

function populateVehicleSelects() {
  fillVehicleSelect($("#bookingVehicle"), "Select a saved vehicle");
}

async function loadVehicles() {
  try {
    const vehicles = await api("/api/vehicles");
    state.vehicles = Array.isArray(vehicles) ? vehicles : [];
  } catch {
    state.vehicles = [];
  }
  renderVehicles();
  populateVehicleSelects();
}

function syncTopupMethodUI() {
  const method = $("#topupMethod")?.value || "bank";
  $("#topupBankFields")?.classList.toggle("hidden", method !== "bank");
  $("#topupWalletFields")?.classList.toggle("hidden", !(method === "easypaisa" || method === "jazzcash"));
  $("#topupCardFields")?.classList.toggle("hidden", method !== "card");
  const mobile = $("#topupMobileNumber");
  if (mobile) mobile.placeholder = method === "jazzcash" ? "03XXXXXXXXX (JazzCash)" : "03XXXXXXXXX (EasyPaisa)";
  const recv = $("#topupReceivingBank");
  if (recv) recv.textContent = "Bank: HBL (example) · Account title: AutoAidra · Account/IBAN: PK00HABB0000000000000000 · After transfer, enter your reference below (demo record).";
  const wRecv = $("#topupWalletReceiving");
  if (wRecv) {
    wRecv.innerHTML = method === "jazzcash"
      ? "<b>AutoAidra JazzCash receiving account (demo)</b><p>JazzCash number: 0300-7654321 · Account title: AutoAidra · Neeche apna JazzCash mobile number enter karein (demo record — real payment charge nahi hota).</p>"
      : "<b>AutoAidra EasyPaisa receiving account (demo)</b><p>EasyPaisa number: 0345-1234567 · Account title: AutoAidra · Neeche apna EasyPaisa mobile number enter karein (demo record — real payment charge nahi hota).</p>";
  }
}

function renderWallet() {
  const balanceText = state.wallet ? `Rs. ${formatMoney(state.wallet.balance)}` : "Rs. —";
  const balance = $("#walletBalance");
  if (balance) balance.textContent = state.wallet ? `Rs. ${formatMoney(state.wallet.balance)}` : "—";
  $("#fixedWalletBalance") && ($("#fixedWalletBalance").textContent = balanceText);
  $$(".listing-balance").forEach((element) => {
    element.textContent = state.wallet ? `Rs. ${formatMoney(state.wallet.balance)}` : "—";
  });

  const transactions = Array.isArray(state.wallet?.transactions) ? state.wallet.transactions : [];
  const count = $("#walletTxCount");
  if (count) count.textContent = `${transactions.length} record${transactions.length === 1 ? "" : "s"}`;

  const list = $("#walletTransactions");
  if (!list) return;
  list.innerHTML = "";
  if (!transactions.length) {
    list.innerHTML = '<div class="empty-state compact"><h3>No transactions yet</h3><p>Top-ups, ad fee deductions, and booking fee payments will appear here.</p></div>';
    return;
  }
  transactions.forEach((item) => {
    const row = document.createElement("div");
    row.className = "transaction-row";
    const symbol = document.createElement("span");
    symbol.className = "transaction-symbol";
    symbol.textContent = "↕";
    const info = document.createElement("div");
    const title = document.createElement("strong");
    title.textContent = item.description || item.note || "Wallet transaction";
    const meta = document.createElement("small");
    const date = item.createdAt ? new Date(Number(item.createdAt) * 1000).toLocaleDateString("en-PK", { year: "numeric", month: "short", day: "numeric" }) : "Date unavailable";
    const method = item.method ? ` · ${String(item.method).toUpperCase()}` : "";
    const ref = item.reference ? ` · Ref: ${item.reference}` : "";
    const pmeta = item.paymentMeta ? ` · ${item.paymentMeta}` : "";
    meta.textContent = `${date} · ${item.status || "recorded"}${method}${ref}${pmeta}`;
    info.append(title, meta);
    const amount = document.createElement("strong");
    const positive = ["deposit", "refund", "topup", "credit"].includes(String(item.kind || item.type || "").toLowerCase());
    if (positive) amount.className = "amount-positive";
    amount.textContent = `${positive ? "+" : "−"} Rs. ${formatMoney(item.amount)}`;
    row.append(symbol, info, amount);
    list.appendChild(row);
  });
}

async function loadWallet() {
  try {
    state.wallet = await api("/api/wallet");
    if (state.wallet?.fees) {
      state.fees = { ...state.fees, ...state.wallet.fees };
    }
  } catch {
    state.wallet = null;
  }
  renderWallet();
  updateListingFeePreview();
}

async function getProviderApplications() {
  if (state.providers) return state.providers;
  const applications = await api("/api/admin/providers");
  state.providers = Array.isArray(applications) ? applications : [];
  state.providersError = "";
  return state.providers;
}

async function prefillProviderForm() {
  if (!state.user || state.isAdmin) return;
  try {
    const res = await api("/api/provider-applications");
    const apps = Array.isArray(res) ? res : (res?.applications || []);
    const app = apps[0];
    if (!app) return;
    const setIf = (id, val) => { const el = $("#" + id); if (el && val !== undefined && val !== null) el.value = val; };
    setIf("providerFullName", app.fullName);
    setIf("providerBusinessName", app.businessName);
    setIf("providerContactNumber", app.contactNumber);
    setIf("providerCity", app.city);
    setIf("providerArea", app.area);
    setIf("providerLocation", app.location);
    setIf("providerTagline", app.tagline);
    setIf("providerWorkingHours", app.workingHours);
    setIf("providerAvailability", app.availability || "Available");
    if (Array.isArray(app.serviceCategories) && app.serviceCategories.length) setIf("providerServiceCategories", app.serviceCategories.join(", "));
    if (Array.isArray(app.vehicleCategories) && app.vehicleCategories.length) setIf("providerVehicleCategories", app.vehicleCategories.join(", "));
    setIf("providerDescription", app.description);
    setIf("providerServiceCharges", app.serviceCharges ?? 0);
    setIf("providerCheckingCharges", app.checkingCharges ?? 0);
    setIf("providerTravelCharges", app.travelCharges ?? 0);
    if (app.logo && !state.providerLogoData) {
      $("#providerLogoPreview")?.remove();
      const preview = document.createElement("div");
      preview.id = "providerLogoPreview";
      preview.style.marginTop = "8px";
      preview.innerHTML = `<img src="${escapeHtml(app.logo)}" alt="Shop logo" style="width:64px;height:64px;border-radius:12px;object-fit:cover;background:#fff;border:1px solid rgba(127,127,127,.3)">`;
      $("#providerLogo")?.insertAdjacentElement("afterend", preview);
    }
  } catch (e) {}
}

function renderProviders() {
  const containers = [$("#nearbyProviders"), $("#servicesProviders")].filter(Boolean);
  if (!containers.length) return;
  let html;

  if (!state.isAdmin) {
    const list = Array.isArray(state.publicMechanics) ? state.publicMechanics : [];
    if (!list.length) {
      html = `<div class="notice"><b>${escapeHtml(t("providers.notConnected"))}</b><p>${escapeHtml(t("providers.notice"))}</p><button class="text-link" data-page="services" type="button">${escapeHtml(t("providers.open"))}</button></div>`;
    } else {
      html = list.map((m) => {
        const cats = Array.isArray(m.categories) ? m.categories.join(", ") : "";
        return `<div class="admin-item">
          <div class="admin-item-head"><div style="display:flex;align-items:center;gap:10px">${m.logo ? `<img src="${escapeHtml(m.logo)}" alt="" style="width:40px;height:40px;border-radius:10px;object-fit:cover;background:#fff">` : ""}<div><b>${escapeHtml(m.name || "Mechanic")}</b><small class="muted" style="display:block">${escapeHtml([m.city, cats].filter(Boolean).join(" · "))}</small></div></div><span class="status good">Approved</span></div>
          ${m.tagline ? `<div class="small" style="margin-top:4px;font-weight:600">${escapeHtml(m.tagline)}</div>` : ""}
          ${m.description ? `<div class="muted small" style="margin-top:4px">${escapeHtml(m.description)}</div>` : ""}
          <div class="admin-item-meta">${m.area ? `<span>Area: ${escapeHtml(m.area)}</span>` : ""}${m.workingHours ? `<span>Hours: ${escapeHtml(m.workingHours)}</span>` : ""}<span>${escapeHtml(m.availability || "Available")}</span></div>
          <div class="admin-item-meta"><span>Service: ${moneyRs(m.serviceCharges || 0)}</span><span>Checking: ${moneyRs(m.checkingCharges || 0)}</span><span>Travel: ${moneyRs(m.travelCharges || 0)}</span></div>
          <div class="button-row" style="margin-top:8px"><button class="btn btn-primary" type="button" data-book-mechanic="${escapeHtml(m.id)}">Book this mechanic</button></div>
        </div>`;
      }).join("");
    }
  } else if (state.providersError) {
    html = `<div class="notice">${escapeHtml(state.providersError || t("providers.error"))}</div>`;
  } else if (!state.providers) {
    html = `<div class="notice">${escapeHtml(t("loading.providers"))}</div>`;
  } else if (!state.providers.length) {
    html = `<div class="empty-state compact"><h3>${escapeHtml(t("providers.none"))}</h3></div>`;
  } else {
    html = state.providers.map((item) => {
      const id = item.id || item._id || "";
      const name = item.businessName || item.fullName || "Provider";
      const categories = Array.isArray(item.serviceCategories) ? item.serviceCategories.join(", ") : item.serviceCategories || "";
      const meta = [item.fullName, item.city, categories].filter(Boolean).join(" · ");
      const status = item.status || "pending";
      const statusClass = status === "approved" ? "success" : status === "rejected" ? "cancelled" : "pending";
      return `<div class="admin-row" data-provider-id="${escapeHtml(id)}">
        <div><strong>${escapeHtml(name)}</strong><small>${escapeHtml(meta || "AutoAidra provider")}</small></div>
        <span class="status ${statusClass}">${escapeHtml(status)}</span>
      </div>`;
    }).join("");
  }

  containers.forEach((container) => { container.innerHTML = html; });
}

async function loadPublicMechanics() {
  try {
    const items = await api("/api/mechanics");
    state.publicMechanics = Array.isArray(items) ? items : [];
  } catch {
    state.publicMechanics = [];
  }
}

async function loadProviders() {
  if (!state.isAdmin) {
    state.providers = null;
    await loadPublicMechanics();
    renderProviders();
    return;
  }
  try {
    await getProviderApplications();
  } catch (error) {
    state.providers = [];
    state.providersError = errorMessage(error, t("providers.error"));
  }
  renderProviders();
}

async function loadAdminApplications() {
  const panel = $("#adminPanel");
  if (!panel || !state.isAdmin) return;
  panel.classList.remove("hidden");
  const container = $("#adminApplications");
  container.textContent = "Loading…";
  try {
    const applications = await getProviderApplications();
    container.innerHTML = "";
    if (!applications.length) {
      container.innerHTML = `<div class="empty-state compact">${escapeHtml(t("providers.none"))}</div>`;
      return;
    }
    applications.forEach((item) => {
      const id = item.id || item._id;
      const row = document.createElement("div");
      row.className = "admin-row";
      const info = document.createElement("div");
      const title = document.createElement("strong");
      title.textContent = item.businessName || item.fullName || "Provider application";
      const meta = document.createElement("small");
      meta.textContent = [item.fullName, item.city, item.status || "pending"].filter(Boolean).join(" · ");
      info.append(title, meta);
      row.appendChild(info);

      if (id) {
        const actions = document.createElement("div");
        actions.className = "vehicle-actions";
        ["approve", "reject"].forEach((action) => {
          const button = document.createElement("button");
          button.type = "button";
          button.textContent = action === "approve" ? "Approve" : "Reject";
          if (action === "reject") button.className = "danger";
          button.addEventListener("click", async () => {
            try {
              await api(`/api/admin/providers/${encodeURIComponent(id)}/review`, {
                method: "POST", body: { action }, busyButton: button, busyLabel: "Saving…"
              });
              state.providers = null;
              await loadProviders();
              await loadAdminApplications();
              showToast(action === "approve" ? "Application approved." : "Application rejected.");
            } catch (error) {
              showToast(errorMessage(error, "Could not update application."));
            }
          });
          actions.appendChild(button);
        });
        row.appendChild(actions);
      }
      container.appendChild(row);
    });
  } catch (error) {
    container.textContent = errorMessage(error, "Could not load provider applications.");
  }
}

async function refreshMe() {
  const me = await api("/api/me");
  state.user = me?.user || (me?.email ? me : null);
  state.isAdmin = Boolean(me?.isAdmin);
  renderAccountIdentity();
  return state.user;
}

async function enterWorkspace(defaultPage = "home") {
  hideAuth();
  safeReplaceState({ aaPage: defaultPage });
  pageTrail.length = 0;
  showPage(defaultPage, { fromHistory: true });
  await Promise.all([loadWallet(), loadVehicles(), loadProviders(), loadMechanics(), loadBookings(), loadMyAds(), loadPublicListings(), loadRentals()]);
  if (state.isAdmin) await loadAdminApplications();
}

async function handleMeAfterAuth() {
  const user = await refreshMe();
  if (!user) {
    authStep("Intro");
    return;
  }
  if (state.isAdmin) {
    try {
      const savedTab = sessionStorage.getItem("aa_admin_tab");
      if (savedTab && document.getElementById("adminView-" + savedTab)) state.adminTab = savedTab;
    } catch (e) {}
    await enterWorkspace("admin");
    return;
  }
  if (!user.accountType) {
    authStep("AccountType");
    return;
  }
  const target = (user.accountType === "provider" || user.accountType === "mechanic") ? "provider" : (user.accountType === "seller" ? "seller" : "home");
  await enterWorkspace(target);
}

async function initSession() {
  safeReplaceState({ aaPage: "home" });
  try {
    const session = await api("/api/auth/get-session");
    if (!session?.user && !session?.session) {
      state.user = null;
      state.isAdmin = false;
      authStep("Intro", { fromHistory: true });
      safeReplaceState({ aaAuthStep: "Intro" });
      return;
    }
    await handleMeAfterAuth();
  } catch (error) {
    const message = errorMessage(error, "Sign in required.");
    authStep("Intro", { fromHistory: true });
    safeReplaceState({ aaAuthStep: "Intro" });
    if (/sign in|unauthor|401/i.test(message)) {
      setAuthMessage("");
    } else {
      setAuthMessage(message, "error");
    }
  }
}

const GMAIL_RE = /^[a-z0-9._%+-]+@gmail\.com$/i;

$("#authGetStarted")?.addEventListener("click", () => startAuth("signup"));
$("#authExisting")?.addEventListener("click", () => startAuth("login"));
$("#authSwitchMode")?.addEventListener("click", () => startAuth("signup"));
$("#authSignupLogin")?.addEventListener("click", () => startAuth("login"));

$("#authEmailForm")?.addEventListener("submit", async (event) => {
  event.preventDefault();
  const email = $("#authEmail").value.trim().toLowerCase();
  const password = $("#authPassword")?.value || "";
  const button = event.currentTarget.querySelector('button[type="submit"]');
  if (!GMAIL_RE.test(email)) { setAuthMessage("Enter a valid Gmail address (name@gmail.com).", "error"); return; }
  if (!password) { setAuthMessage("Enter your password.", "error"); return; }
  setAuthMessage("");
  try {
    const result = await api("/api/auth/login", {
      method: "POST", body: { email, password },
      busyButton: button, busyLabel: "Logging in…"
    });
    if (result?.user) state.user = result.user;
    await handleMeAfterAuth();
  } catch (error) {
    setAuthMessage(errorMessage(error, "Could not sign in."), "error");
  }
});

$("#authSignupForm")?.addEventListener("submit", async (event) => {
  event.preventDefault();
  const form = event.currentTarget;
  const name = $("#authSignupName").value.trim();
  const email = $("#authSignupEmail").value.trim().toLowerCase();
  const password = $("#authSignupPassword").value;
  const confirmPassword = $("#authSignupConfirm").value;
  if (!name) { setAuthMessage("Enter your full name.", "error"); return; }
  if (!GMAIL_RE.test(email)) { setAuthMessage("Enter a valid Gmail address (name@gmail.com).", "error"); return; }
  if (password.length < 6) { setAuthMessage("Password must be at least 6 characters.", "error"); return; }
  if (password !== confirmPassword) { setAuthMessage("Passwords do not match.", "error"); return; }
  setAuthMessage("");
  try {
    await api("/api/auth/register", {
      method: "POST", body: { name, email, password, confirmPassword },
      busyButton: form.querySelector('button[type="submit"]'), busyLabel: "Creating account…"
    });
    form.reset();
    startAuth("login");
    $("#authEmail").value = email;
    setAuthMessage("Account created. Log in with your Gmail and password.", "success");
  } catch (error) {
    const message = errorMessage(error, "Could not create your account.");
    if (/already exists/i.test(message)) {
      startAuth("login");
      $("#authEmail").value = email;
    }
    setAuthMessage(message, "error");
  }
});

$$("[data-account-type]").forEach((button) => {
  button.addEventListener("click", async () => {
    const accountType = button.dataset.accountType;
    try {
      await api("/api/onboarding/account-type", {
        method: "POST", body: { accountType }, busyButton: button, busyLabel: "Saving…"
      });
      await api("/api/onboarding/complete", { method: "POST" });
      const user = await refreshMe();
      const target = (accountType === "provider" || user?.accountType === "provider" || user?.accountType === "mechanic") ? "provider" : (accountType === "seller" || user?.accountType === "seller" ? "seller" : "home");
      await enterWorkspace(target);
      if (target === "provider") showToast("Provider workspace ready. Submit your business for review.");
      else if (target === "seller") showToast("Seller workspace ready. List your car or car parts.");
      else showToast("Welcome to AutoAidra.");
    } catch (error) {
      setAuthMessage(errorMessage(error, "Could not save account type."), "error");
    }
  });
});

async function saveVehicle(source, busyButton) {
  const body = {
    type: $(source.type)?.value || "car",
    make: $(source.make).value.trim(),
    model: $(source.model).value.trim(),
    year: $(source.year).value.trim()
  };
  if (!body.make || !body.model) {
    showToast("Add a make and model.");
    return;
  }
  try {
    await api("/api/vehicles", { method: "POST", body, busyButton, busyLabel: "Saving…" });
    await loadVehicles();
    showToast("Vehicle saved.");
  } catch (error) {
    showToast(errorMessage(error, "Could not add your vehicle."));
  }
}

$("#addHomeVehicle")?.addEventListener("click", () => openModal($("#vehicleModal")));

$("#homeVehicleForm")?.addEventListener("submit", async (event) => {
  event.preventDefault();
  const form = event.currentTarget;
  await saveVehicle({
    type: "#homeVehicleType", make: "#homeVehicleMake", model: "#homeVehicleModel", year: "#homeVehicleYear"
  }, $('[type="submit"]', form));
  closeModal($("#vehicleModal"));
  form.reset();
});

$("#addVehicle")?.addEventListener("click", () => {
  state.editingVehicleId = null;
  const form = $("#profileVehicleForm");
  form.classList.toggle("hidden");
  if (!form.classList.contains("hidden")) $("#profileVehicleMake").focus();
});

$("#cancelVehicle")?.addEventListener("click", () => {
  state.editingVehicleId = null;
  $("#profileVehicleForm").classList.add("hidden");
});

$("#profileVehicleForm")?.addEventListener("submit", async (event) => {
  event.preventDefault();
  const form = event.currentTarget;
  const body = {
    type: $("#profileVehicleType").value,
    make: $("#profileVehicleMake").value.trim(),
    model: $("#profileVehicleModel").value.trim(),
    year: $("#profileVehicleYear").value.trim()
  };
  if (!body.make || !body.model) return;
  const id = state.editingVehicleId;
  try {
    await api(id ? `/api/vehicles/${encodeURIComponent(id)}` : "/api/vehicles", {
      method: id ? "PUT" : "POST", body,
      busyButton: $('[type="submit"]', form), busyLabel: "Saving…"
    });
    state.editingVehicleId = null;
    form.classList.add("hidden");
    form.reset();
    await loadVehicles();
    showToast(id ? "Vehicle updated." : "Vehicle saved.");
  } catch (error) {
    showToast(errorMessage(error, "Could not save vehicle."));
  }
});

document.addEventListener("click", (event) => {
  const itemBtn = event.target.closest(".catalog-item");
  if (!itemBtn) return;
  state.currentService = itemBtn.dataset.service || itemBtn.textContent.trim();
  const titleEl = $("#serviceModalTitle");
  const descEl = $("#serviceModalDescription");
  if (titleEl) titleEl.textContent = state.currentService;
  if (descEl) descEl.textContent = itemBtn.dataset.description || state.currentService;
  openModal($("#serviceModal"));
});
document.addEventListener("click", (event) => {
  const bookBtn = event.target.closest("[data-book-mechanic]");
  if (!bookBtn) return;
  const mechanicId = bookBtn.dataset.bookMechanic;
  showPage("booking");
  loadMechanics(mechanicId);
});

$("#serviceModalBook")?.addEventListener("click", () => {
  closeModal($("#serviceModal"));
  showPage("booking");
  const problem = $("#bookingProblem");
  if (problem && state.currentService && !problem.value.trim()) {
    problem.value = "Service needed: " + state.currentService;
  }
});

// Listing form opens only through openListingModal (Sell buttons).

$("#searchServices")?.addEventListener("click", filterServices);
$("#serviceSearch")?.addEventListener("input", filterServices);
$("#serviceCategory")?.addEventListener("change", filterServices);

function renderEmergencyRequests() {
  const box = $("#emergencyRequestsList");
  if (!box) return;
  const list = storageGet("emergencyRequests", []);
  box.innerHTML = list.length ? list.slice(0, 10).map(r => `<div class="admin-item"><div class="admin-item-head"><strong>${escapeHtml(r.issue)}</strong><small>${escapeHtml(new Date(r.createdAt).toLocaleString())}</small></div><small>${escapeHtml(r.location)} · ${escapeHtml(r.phone)}</small></div>`).join("") : '<p class="muted small">No roadside requests saved yet.</p>';
}
$("#emergencyForm")?.addEventListener("submit", (event) => {
  event.preventDefault();
  const form = event.currentTarget;
  const fields = form.querySelectorAll("select,input,textarea");
  const issue = fields[0]?.value || "";
  const phone = (fields[1]?.value || "").trim();
  const loc = (fields[2]?.value || "").trim();
  const msgEl = $("#emergencyMessage");
  if (!issue || !phone || !loc) {
    if (msgEl) { msgEl.textContent = "Please fill issue, phone number and location."; msgEl.className = "auth-message error"; }
    showToast("Please fill issue, phone number and location.");
    return;
  }
  const list = storageGet("emergencyRequests", []);
  list.unshift({ id: Date.now(), issue, phone, location: loc, details: (fields[3]?.value || "").trim(), createdAt: new Date().toISOString() });
  storageSet("emergencyRequests", list);
  form.reset();
  if (msgEl) { msgEl.textContent = "Assistance request saved on this device (frontend demo — no dispatch is performed). Call local emergency services if in immediate danger."; msgEl.className = "auth-message success"; }
  showToast("Assistance request saved (demo).");
  renderEmergencyRequests();
});
renderEmergencyRequests();

async function loadAdDetail(adId) {
  const body = $("#adDetailBody");
  if (!body) return;
  body.innerHTML = '<div class="empty-state compact">Loading ad details…</div>';
  try {
    const ad = await api(`/api/marketplace/ads/${encodeURIComponent(adId)}`);
    state.currentAd = ad;
    $("#adDetailTitle") && ($("#adDetailTitle").textContent = ad.title || "Ad details");
    const mine = String(ad.ownerEmail||"").toLowerCase() === String(state.user?.email||"").toLowerCase();
    const imgs = Array.isArray(ad.images) ? ad.images : [];
    const gallery = imgs.length ? `<div class="ad-gallery">${imgs.map((src,i)=>`<img src="${escapeHtml(src)}" alt="Ad image ${i+1}" class="ad-gallery-img" loading="lazy">`).join("")}</div>` : `<div class="ad-gallery ad-gallery-empty"><div class="empty-state compact">No photos uploaded for this listing.</div></div>`;
    body.innerHTML = `
      ${gallery}
      <div class="ad-detail-main">
        <div class="admin-item-head"><h2 style="margin:0;font-size:22px">${escapeHtml(ad.title||"Listing")}</h2><b style="font-size:20px">${moneyRs(ad.listedPrice)}</b></div>
        <div class="muted small" style="margin-top:6px">${adCategoryLabel(ad.category)} · ${escapeHtml(ad.status||"active")} · Seller: ${escapeHtml(ad.ownerName || ad.ownerEmail || "seller")}</div>
        ${ad.description ? `<div class="notice" style="margin-top:12px;white-space:pre-line"><b>Description / details</b><p>${escapeHtml(ad.description)}</p></div>` : ""}
        <div class="button-row" style="margin-top:14px">
          ${!mine && ad.ownerEmail ? `<button class="btn btn-primary" type="button" id="adDetailMessageBtn">Message Seller</button>` : ""}
          ${ad.ownerEmail ? `<a class="btn btn-soft" href="mailto:${encodeURIComponent(ad.ownerEmail)}?subject=${encodeURIComponent('AutoAidra listing: ' + (ad.title||''))}">Email Seller</a>` : ""}
          <button class="btn btn-soft" type="button" data-page="marketplace">Back to listings</button>
        </div>
        <p class="muted small" style="margin-top:10px">Safety tip: meet in a safe public place and verify documents before payment.</p>
      </div>`;
    $("#adDetailMessageBtn")?.addEventListener("click", () => openMessageThread(ad.ownerEmail, ad.id, ad.title));
  } catch (e) {
    body.innerHTML = `<div class="empty-state compact"><h3>Could not open ad</h3><p>${escapeHtml(errorMessage(e, "This listing is not available."))}</p></div>`;
  }
}

function openMessageThread(withEmail, adId = "", adTitle = "") {
  if (!state.user) { showToast("Please sign in first."); startAuth("login"); return; }
  const me = String(state.user.email || "").toLowerCase();
  const other = String(withEmail || "").toLowerCase();
  if (!other) { showToast("Seller not found for this listing."); return; }
  if (other === me) { showToast("This is your own listing."); return; }
  state.messageThread = { withEmail: other, adId: String(adId || ""), adTitle: String(adTitle || "") };
  showPage("messages");
  renderMessages();
}

async function renderMessages() {
  const threadList = $("#messageThreadList");
  const list = $("#messageList");
  const header = $("#messageThreadHeader");
  if (!list) return;
  if (!state.user) {
    if (threadList) threadList.innerHTML = '<div class="empty-state compact">Sign in to view messages.</div>';
    list.innerHTML = '<div class="empty-state compact">Sign in to send and receive messages.</div>';
    return;
  }
  let threads = [];
  try { threads = await api("/api/messages/threads"); } catch (e) { threads = []; }
  // include current draft thread
  if (state.messageThread.withEmail && !threads.find(t => t.otherEmail === state.messageThread.withEmail && String(t.adId||"") === String(state.messageThread.adId||""))) {
    threads.unshift({ otherEmail: state.messageThread.withEmail, otherName: state.messageThread.withEmail, adId: state.messageThread.adId, adTitle: state.messageThread.adTitle, lastMessage: "New conversation", lastAt: Math.floor(Date.now()/1000), unread: 0 });
  }
  if (threadList) {
    threadList.innerHTML = threads.length ? threads.map(t => {
      const active = t.otherEmail === state.messageThread.withEmail && String(t.adId||"") === String(state.messageThread.adId||"");
      return `<button type="button" class="admin-item message-thread-item ${active ? "active" : ""}" data-open-thread="${escapeHtml(t.otherEmail)}" data-thread-ad-id="${escapeHtml(t.adId||"")}" data-thread-ad-title="${escapeHtml(t.adTitle||"")}">
        <div class="admin-item-head"><strong>${escapeHtml(t.otherName || t.otherEmail)}</strong><small>${t.unread ? `<span class="status pending">${t.unread} new</span>` : ""}</small></div>
        <small>${escapeHtml(t.otherEmail)}${t.adTitle ? " · " + escapeHtml("Listing: " + t.adTitle) : ""}</small>
        <small style="opacity:.85">${escapeHtml(String(t.lastMessage||"").slice(0,70))}</small>
      </button>`;
    }).join("") : '<div class="empty-state compact">No conversations yet. Open a listing and tap “Message Seller”.</div>';
  }
  const other = state.messageThread.withEmail;
  if (!other) {
    if (header) header.innerHTML = '<b>No conversation selected</b><p>Buy &amp; Sell listing khol kar “Message Seller” dabayein, ya upar conversation select karein.</p>';
    list.innerHTML = '<div class="empty-state compact">No conversation selected.</div>';
    return;
  }
  if (header) header.innerHTML = `<b>Chat with ${escapeHtml(other)}</b><p>${state.messageThread.adTitle ? `Listing: ${escapeHtml(state.messageThread.adTitle)} · ` : ""}Messages isi device par saved hain. Seller isi device par apne account se login karke reply de sakta hai.</p>`;
  let data = { messages: [] };
  try { data = await api(`/api/messages/thread?with=${encodeURIComponent(other)}&adId=${encodeURIComponent(state.messageThread.adId||"")}`); } catch (e) { data = { messages: [] }; }
  const msgs = Array.isArray(data.messages) ? data.messages : [];
  if (!msgs.length) { list.innerHTML = '<div class="empty-state compact">No messages yet. Send the first message below.</div>'; return; }
  list.innerHTML = msgs.map(m => `<div class="msg-bubble ${m.mine ? "mine" : "theirs"}">
      <div class="msg-meta"><strong>${escapeHtml(m.mine ? "You" : (m.fromName || m.fromEmail || "User"))}</strong><small>${escapeHtml(m.createdAt ? new Date(m.createdAt * 1000).toLocaleString() : "")}</small></div>
      ${m.text ? `<div class="msg-text">${escapeHtml(m.text)}</div>` : ""}
      ${m.audio ? `<div style="margin-top:8px"><audio controls preload="metadata" src="${m.audio}" style="width:100%;max-width:320px;height:38px"></audio></div>` : ""}
    </div>`).join("");
  list.scrollTop = list.scrollHeight;
}

let voiceRecorder = null, voiceChunks = [], voiceStream = null, voiceTimer = null;
function stopVoiceRecording() {
  if (voiceTimer) { clearInterval(voiceTimer); voiceTimer = null; }
  if (voiceRecorder && voiceRecorder.state !== "inactive") {
    try { voiceRecorder.stop(); } catch (e) {}
  }
  const btn = $("#voiceMessageButton");
  if (btn) {
    btn.classList.remove("btn-danger"); btn.classList.add("btn-soft");
    btn.innerHTML = '<svg class="icon" viewBox="0 0 24 24"><rect x="9" y="3" width="6" height="11" rx="3"/><path d="M5 11a7 7 0 0 0 14 0M12 18v3"/></svg> Record voice message';
  }
}
$("#messageForm")?.addEventListener("submit", async (event) => {
  event.preventDefault();
  const input = $("#messageInput");
  const text = (input?.value || "").trim();
  const toEmail = state.messageThread.withEmail;
  if (!toEmail) { showToast("Pehle listing se seller select karein ya conversation kholen."); return; }
  if (!text) { showToast("Please type a message first."); input?.focus(); return; }
  try {
    await api("/api/messages", { method:"POST", body:{ toEmail, text, adId: state.messageThread.adId || "", adTitle: state.messageThread.adTitle || "" }, busyButton: event.currentTarget.querySelector('[type="submit"]'), busyLabel:"Sending…" });
    input.value = "";
    await renderMessages();
    showToast("Message sent.");
  } catch (e) {
    showToast(errorMessage(e, "Could not send message."));
  }
});
$("#voiceMessageButton")?.addEventListener("click", async () => {
  if (voiceRecorder && voiceRecorder.state === "recording") {
    stopVoiceRecording();
    return;
  }
  const toEmail = state.messageThread.withEmail;
  if (!toEmail) { showToast("Pehle seller/conversation select karein, phir voice message record karein."); return; }
  if (!navigator.mediaDevices || !navigator.mediaDevices.getUserMedia || typeof MediaRecorder === "undefined") {
    showToast("Voice recording is not supported here. Use HTTPS/localhost Chrome and allow microphone, or type a message.");
    return;
  }
  try {
    voiceStream = await navigator.mediaDevices.getUserMedia({ audio: true });
    voiceChunks = [];
    let mime = "";
    const candidates = ["audio/webm;codecs=opus","audio/webm","audio/ogg;codecs=opus","audio/mp4"]; 
    for (const c of candidates) { if (window.MediaRecorder && MediaRecorder.isTypeSupported && MediaRecorder.isTypeSupported(c)) { mime = c; break; } }
    voiceRecorder = mime ? new MediaRecorder(voiceStream, { mimeType: mime }) : new MediaRecorder(voiceStream);
    const startedAt = Date.now();
    voiceRecorder.ondataavailable = (e) => { if (e.data && e.data.size) voiceChunks.push(e.data); };
    voiceRecorder.onerror = () => { stopVoiceRecording(); showToast("Voice recording failed. Please try again."); };
    voiceRecorder.onstop = async () => {
      if (voiceStream) { voiceStream.getTracks().forEach(t => t.stop()); voiceStream = null; }
      if (Date.now() - startedAt < 350 || !voiceChunks.length) { showToast("Recording too short — nothing saved."); return; }
      const blob = new Blob(voiceChunks, { type: voiceRecorder.mimeType || "audio/webm" });
      const reader = new FileReader();
      reader.onload = async () => {
        try {
          await api("/api/messages", { method:"POST", body:{ toEmail, text: "🎤 Voice message", audio: String(reader.result), adId: state.messageThread.adId || "", adTitle: state.messageThread.adTitle || "" } });
          await renderMessages();
          showToast("Voice message sent.");
        } catch (e) { showToast(errorMessage(e, "Could not save voice message. Storage may be full.")); }
      };
      reader.onerror = () => showToast("Could not read recorded audio.");
      reader.readAsDataURL(blob);
    };
    voiceRecorder.start(250);
    const btn = $("#voiceMessageButton");
    if (btn) { btn.classList.remove("btn-soft"); btn.classList.add("btn-danger"); btn.textContent = "⏹ Stop recording (0s)"; }
    voiceTimer = setInterval(() => {
      const sec = Math.floor((Date.now() - startedAt) / 1000);
      if (btn && voiceRecorder && voiceRecorder.state === "recording") btn.textContent = `⏹ Stop recording (${sec}s)`;
      if (sec >= 60) stopVoiceRecording();
    }, 400);
  } catch (e) {
    stopVoiceRecording();
    const name = e && e.name ? e.name : "";
    if (name === "NotAllowedError" || name === "PermissionDeniedError") showToast("Microphone permission denied. Browser settings mein mic allow karein.");
    else if (name === "NotFoundError") showToast("No microphone found.");
    else showToast("Microphone access failed. HTTPS/localhost par try karein.");
  }
});
$("#refreshMessagesBtn")?.addEventListener("click", renderMessages);

document.addEventListener("click", async (event) => {
  const msgSeller = event.target.closest("[data-message-seller]");
  if (msgSeller) {
    event.preventDefault();
    event.stopPropagation();
    openMessageThread(msgSeller.dataset.messageSeller, msgSeller.dataset.adId || "", msgSeller.dataset.adTitle || "");
    return;
  }
  const openAd = event.target.closest("[data-open-ad]");
  if (openAd) {
    event.preventDefault();
    if (!state.user) { showToast("Please sign in to view ads."); startAuth("login"); return; }
    state.currentAd = { id: openAd.dataset.openAd };
    showPage("adDetail");
    return;
  }
  const threadBtn = event.target.closest("[data-open-thread]");
  if (threadBtn) {
    event.preventDefault();
    state.messageThread = { withEmail: threadBtn.dataset.openThread || "", adId: threadBtn.dataset.threadAdId || "", adTitle: threadBtn.dataset.threadAdTitle || "" };
    renderMessages();
    return;
  }
  const delCar = event.target.closest("[data-delete-rental-car]");
  if (delCar) {
    event.preventDefault();
    try { await api(`/api/rentals/vehicles/${encodeURIComponent(delCar.dataset.deleteRentalCar)}`, { method:"DELETE" }); showToast("Rental car removed."); await loadRentals(); }
    catch (e) { showToast(errorMessage(e, "Could not remove rental car.")); }
    return;
  }
  const delPkg = event.target.closest("[data-delete-rental-package]");
  if (delPkg) {
    event.preventDefault();
    try { await api(`/api/rentals/packages/${encodeURIComponent(delPkg.dataset.deleteRentalPackage)}`, { method:"DELETE" }); showToast("Package removed."); await loadRentals(); }
    catch (e) { showToast(errorMessage(e, "Could not remove package.")); }
    return;
  }
});
document.addEventListener("keydown", (event) => {
  if (event.key !== "Enter") return;
  const card = event.target && event.target.classList && event.target.classList.contains("listing-card") ? event.target : null;
  if (card && event.target === card) card.click();
});

function detectQuestionLang(text) {
  if (/[\u0600-\u06FF]/.test(text)) return "ur";
  const romanTokens = new Set([
    "meri","mera","mere","mujhe","mujhy","gari","gaari","gadi","gaadi","masla","masla","kyun","kyu","kyon","kya","kaise","kesay","kaisay",
    "hai","hain","hoon","hon","hu","nahi","nahin","nhi","kr","krna","karun","karoon","karo","karein","karna","karta","karti",
    "rahi","raha","rahe","rha","rhi","bhi","mein","chahiye","batao","bataiye","bata","hota","hoti","hy","theek","thik","acha",
    "awaz","aawaz","garam","paani","pani","tel","teel","kharab","bhai","sahab","salam","salaam","assalam","aur","sakta","sakti","sakte"
  ]);
  const words = String(text || "").toLowerCase().match(/[a-z]+/g) || [];
  let hits = 0;
  for (const w of words) { if (romanTokens.has(w)) hits++; }
  return hits >= 1 ? "roman" : "en";
}

function answerQuestion(text, lang) {
  const p = String(text || "").toLowerCase();
  const L = {
    en: {
      greet: "Hello! Ask me anything about your car or bike in English, Urdu or Roman Urdu — I will answer in the same language.",
      topics: {
        start: ["Battery / starting issue", "Check battery terminals for looseness or white corrosion. If you hear a clicking sound but the engine doesn't crank, the battery is likely weak — try a jump-start and get the alternator charging checked. If it cranks strongly but won't start, check fuel supply and spark plugs."],
        heat: ["Engine overheating", "Pull over somewhere safe and switch off the engine immediately. Do NOT open the radiator cap while hot (risk of steam burns). Once completely cool, check coolant level and look for hose/radiator leaks. Check if the cooling fan turns on when the temperature gauge rises."],
        brake: ["Brake issue", "Brake squealing or grinding usually means worn brake pads or scored discs. If the brake pedal feels soft/spongy or goes down too far, check brake fluid level and possible air in lines. Avoid driving fast until a mechanic inspects the brakes."],
        ac: ["AC not cooling", "Check that the cabin (AC) filter isn't clogged with dust. Listen/look whether the AC compressor engages when you turn AC on. If it blows warm air or cycles on/off quickly, refrigerant (gas) is often low due to a leak — needs pressure leak testing before refilling."],
        oil: ["Oil / smoke / leak", "Park on level ground, let the engine cool, and check oil level with the dipstick (keep between MIN and MAX). Blue exhaust smoke usually indicates burning engine oil; white thick smoke can be coolant; black smoke points to excess fuel. Look under the parked vehicle for fresh drip marks."],
        tyre: ["Tyre / vibration / steering", "Check all four tyre pressures (including spare) against the door-jamb sticker. Vibration at higher speeds usually comes from wheel balancing or alignment, or uneven tyre wear. If steering shakes during braking, have brake discs checked for warping."],
        light: ["Warning light on dashboard", "Don't ignore a red warning light (oil pressure or battery/temperature) — stop safely and switch off the engine. For an amber check-engine light, if the car drives normally you can drive gently to a workshop to read the OBD fault code; if it flashes or power drops, stop driving."],
        fuel: ["Fuel average / mileage", "Low fuel average often comes from under-inflated tyres, a dirty air filter, worn spark plugs, or city stop-and-go driving. Check tyre pressure weekly, service air filter every 5,000 km, and avoid excessive idling."],
        clutch: ["Clutch / gear issue", "If the engine RPM rises without the vehicle speeding up (clutch slipping), or shifting gears feels hard/grinding, the clutch plate or release bearing may be worn. Check clutch fluid (for hydraulic clutches) and get a workshop inspection soon."],
        bike: ["Bike chain / plug / tuning", "For bikes: clean and lubricate the chain every 500–800 km and keep slack around 20–30 mm. Hard starting or rough idle can come from a fouled spark plug or carburetor tuning. Check engine oil level and tyre pressure regularly."]
      },
      fallbackTitle: "Guidance",
      fallback: "I understand you asked: “" + text + "”. For an accurate answer, mention the symptom briefly (for example: battery, starting, overheating, brakes, AC cooling, oil/smoke, tyre vibration, fuel average, clutch, or bike chain).",
      safety: "General guidance only — not a substitute for a physical inspection by a qualified mechanic.",
      bookBtn: "Find / book mechanic",
      emergencyBtn: "Emergency help",
      langTag: "English"
    },
    roman: {
      greet: "Assalam o Alaikum! Apni gari ya bike ke bare mein koi bhi sawaal Urdu ya English mein poochein — main usi zubaan mein jawab dunga.",
      topics: {
        start: ["Battery / start na hone ka masla", "Battery ke dono terminals check karein ke dhile to nahi ya safed jama (corrosion) to nahi. Agar click ki awaz aaye lekin gari start na ho to battery kamzor hai — jump-start try karein aur alternator (charging) check karwayein. Agar self ghoomta hai par start nahi hoti to fuel aur spark plug check karein."],
        heat: ["Engine garam (overheat) hona", "Foran gari ko mehfooz jagah par rok kar engine band karein. Garam engine ki radiator cap kabhi na kholein (bhaap se chot lag sakti hai). Thanda hone par coolant/paani ka level aur hose ya radiator mein leak check karein. Temperature barhne par cooling fan chalta hai ya nahi bhi dekhein."],
        brake: ["Brake ka masla", "Brake se cheekh ya grinding ki awaz aana aam tor par gise brake pads ya discs ka ishara hai. Agar brake pedal naram (spongy) ho ya zyada neeche jaye to brake fluid level check karein aur line mein hawa (air) ka shak karein. Brake check karwane tak tez raftari na karein."],
        ac: ["AC thanda na karna", "Cabin/AC filter dust se bhara to nahi dekhein. AC on karne par compressor engage hota hai ya nahi suniye/dekhein. Agar hawa garam aaye ya AC bar bar on-off ho to aksar refrigerant (gas) leak ki wajah se kam hota hai — gas dalne se pehle leak pressure test zaroor karwayein."],
        oil: ["Engine oil / dhuwan / leak", "Gari ko sapat zameen par khada kar ke thanda hone par dipstick se oil level check karein (MIN aur MAX ke darmiyan). Blue dhuwan engine oil jalne ka, mota white dhuwan coolant leak ka, aur black dhuwan zyada fuel jallne ka ishara hai. Park ki hui gari ke neeche taza oil ya paani ke nishan dekhein."],
        tyre: ["Tyre / harkat / steering", "Chaaroi tyres (aur spare tyre) ka pressure door sticker ke mutabiq check karein. Tez speed par vibration aam tor par wheel balancing, alignment ya tyre wear ki wajah se hoti hai. Brake lagane par steering hilay to brake discs check karwayein."],
        light: ["Dashboard warning light", "Red warning light (oil pressure ya battery/temperature) aaye to mehfooz jagah ruk kar foran engine band karein. Amber check-engine light ho aur gari normal chale to aahista workshop le ja kar OBD fault code scan karwayein; agar light blink kare ya power gire to chalana band karein."],
        fuel: ["Fuel average / mileage kam hona", "Fuel average kam aane ki wajah tyres mein kam hawa, ganda air filter, gise spark plugs ya city traffic mein bar bar rukna ho sakti hai. Har hafte tyre pressure check karein, 5,000 km par air filter service karein aur extra idling se bachein."],
        clutch: ["Clutch / gear masla", "Agar RPM barhta hai par gari speed nahi pakarta (clutch slip), ya gear dalna mushkil/khataw hai to clutch plate ya release bearing gis sakta hai. Hydraulic clutch ka fluid check karein aur jald workshop check karwayein."],
        bike: ["Bike chain / plug / tuning", "Bike ke liye har 500–800 km par chain saaf kar ke lubricate karein aur chain slack taqreeban 20–30 mm rakhein. Start mein masla ya rough idle spark plug ya carburetor tuning se ho sakta hai. Engine oil aur tyre pressure waqt par check karein."]
      },
      fallbackTitle: "Rahnumai",
      fallback: "Aap ne poocha: “" + text + "”. Behtar jawab ke liye masla mukhtasir likhein — jaise battery, start nahi hona, engine overheat, brakes, AC thanda na karna, oil/dhuwan, tyre vibration, fuel average, clutch ya bike chain.",
      safety: "Yeh sirf general rehnumai hai — kisi qualified mechanic ke physical check ka badal nahi.",
      bookBtn: "Mechanic dhoondhein",
      emergencyBtn: "Emergency madad",
      langTag: "Roman Urdu"
    },
    ur: {
      greet: "السلام علیکم! اپنی گاڑی یا بائیک کے بارے میں کوئی بھی سوال اردو یا انگریزی میں پوچھیں — میں اسی زبان میں جواب دوں گا۔",
      topics: {
        start: ["بیٹری / گاڑی سٹارٹ نہ ہونے کا مسئلہ", "بیٹری کے ٹرمینل ڈھیلے تو نہیں یا سفید زنگ تو نہیں — یہ ضرور چیک کریں۔ اگر کلک کی آواز آئے مگر انجن نہ چلے تو بیٹری کمزور ہے: جپ سٹارٹ (Jump-start) کریں اور الٹرنیٹر کی چارجنگ چیک کروائیں۔ اگر سٹارٹر چلتا ہے مگر گاڑی آن نہ ہو تو فیول اور سپارک پلگ چیک کریں۔"],
        heat: ["انجن گرم (اوور ہیٹ) ہونا", "گاڑی فوراً محفوظ جگہ پر روک کر انجن بند کریں۔ گرم انجن کا ریڈی ایٹر کولرز کبھی نہ کھولیں (بھاپ سے جلنے کا خطرہ)۔ ٹھنڈا ہونے پر کولنٹ کا لیول اور پائپس یا ریڈی ایٹر میں لیک چیک کریں۔ دیکھیں کہ ٹمپریچر بڑھنے پر کولنگ فین چل رہا ہے یا نہیں۔"],
        brake: ["بریک کا مسئلہ", "بریک سے چیخ یا رگڑنے کی آواز عموماً گھسے بریک پیڈز یا ڈسکس کی نشانی ہے۔ اگر بریک پیڈل نرم لگے یا بہت نیچے جائے تو بریک فلویڈ کا لیول چیک کریں۔ مکینک سے بریک چیک کروانے تک تیز رفتاری سے گریز کریں۔"],
        ac: ["اے سی ٹھنڈا نہ کرنا", "سب سے پہلے کیبن (اے سی) فلٹر غبار سے بھارت تو نہیں دیکھیں۔ اے سی آن کرنے پر کمپریسر چلتا ہے یا نہیں چیک کریں۔ اگر ہوا گرم آئے یا اے سی بار بار بند و باز ہو تو عموماً ریفریجریٹ (گیس) لیک کی وجہ سے کم ہوتی ہے — گیس ڈالنے سے پہلے لیک ٹیسٹ ضرور کروائیں۔"],
        oil: ["انجن آئل / دھواں / لیک", "گاڑی برابر زمین پر کھڑا کر کے ٹھنڈے انجن پر ڈپ اسٹک سے آئل لیول چیک کریں (MIN اور MAX کے درمیان رہنا چاہیے)۔ نیلے رنگ کا دھواں انجن آئل جلنے کا، بھاری سفید دھواں کولنٹ کے، اور کالا دھواں زیادہ فیول کے اشارے ہیں۔ پارک کی گئی گاڑی کے نیچے آئل یا پانی کے قطرے دیکھیں۔"],
        tyre: ["ٹائر / لرزش / سٹیئرنگ", "تمام چار ٹائرز (اور اسپیئر) کا ائیر پریشر سٹی کر کی اسٹیکر کے مطابق چیک کریں۔ تیز رفتاری پر لرزش عموماً ویل بیلنسنگ، الائمنٹ یا ٹائر پہننے کی وجہ سے ہوتی ہے۔ بریک لگانے پر سٹیئرنگ ہلے تو بریک ڈسک چیک کروائیں۔"],
        light: ["ڈیش بورڈ وارننگ لائٹ", "سرخ وارننگ لائٹ (آئل پریشر، بیٹری یا ٹمپریچر) جلنے پر محفوظ جگہ رک کر فوراً انجن بند کریں۔ زرد چیک انجن لائٹ جلے اور گاڑی معمول کے مطابق چلے تو آہستہ ورکشاپ لے جا کر کمپیوٹر اسکین (OBD) کروائیں؛ اگر لائٹ جھلملانے یا طاقت کم ہونے لگے تو گاڑی چلانا بند کر دیں۔"],
        fuel: ["فیول ایوریج کم آنا", "فیول ایوریج کم ہونے کی وجہ ٹائرز میں کم ہوا، گندا ایئر فلٹر، گھسے سپارک پلگ یا ٹریفک میں بار بار رکنا ہو سکتی ہے۔ ہفتے میں ایک بار ٹائر پریشر چیک کریں، 5,000 کلومیٹر پر ایئر فلٹر سروس کروائیں اور گاڑی بیکار نہیں چلائیں۔"],
        clutch: ["کلچ / گیئر کا مسئلہ", "اگر RPM بڑھے مگر گاڑی کی رفتار نہ بڑھے (کلچ سلپ) یا گیئر ڈالنا مشکل ہو تو کلچ پلیٹ یا ریلیز بیئرنگ گھس سکتا ہے۔ ہائیڈرولک کلچ کا فلویڈ چیک کریں اور جلد از جلد مکینک سے معائنے کروائیں۔"],
        bike: ["بائیک چین / پلگ / ٹیوننگ", "بائیک کے لیے ہر 500 سے 800 کلومیٹر پر چین صاف کر کے چکنا (لوبریکٹ) کریں اور اس کا کھنکاو 20 سے 30 ملی میٹر رکھیں۔ سٹارٹ میں دقت یا انجن کا لرزنا سپارک پلگ یا کیربوریٹر ٹیوننگ سے ہو سکتا ہے۔ انجن آئل اور ٹائر پریشر باقاعدگی سے چیک کریں۔"]
      },
      fallbackTitle: "رہنمائی",
      fallback: "آپ نے پوچھا: «" + text + "»۔ مکمل جواب کے لیے علامت مختصر لکھیں — مثلاً بیٹری، سٹارٹ نہ ہونا، انجن گرم ہونا، بریک، اے سی ٹھنڈا نہ کرنا، آئل یا دھواں، ٹائر لرزش، فیول ایوریج، کلچ یا بائیک چین۔",
      safety: "یہ صرف عمومی رہنمائی ہے — تجربہ کار مکینک کے ذاتی معائنے کا متبادل نہیں۔",
      bookBtn: "مکینک تلاش کریں",
      emergencyBtn: "ایمرجنسی مدد",
      langTag: "اردو"
    }
  };
  const dict = L[lang] || L.en;
  if (/salam|salaam|assalam|السلام|سلام/.test(p) || (/^(hi|hello|hey|aoa)\b/i.test(text.trim()) && text.trim().length < 25)) {
    return { title: dict.langTag, text: dict.greet, list: [], safety: dict.safety };
  }
  const rules = [
    { key: "start", re: /start|battery|batteri|crank|ignition|self\b|بیٹری|سٹارٹ|اسٹارٹ/ },
    { key: "heat", re: /overheat|\bheat\b|hot\b|temperature|temp\b|steam|coolant|radiator|garam|اوور ہیٹ|گرم|ٹمپریچر|کولنٹ/ },
    { key: "brake", re: /brake|brak\b|squeal|stopping|بریک/ },
    { key: "ac", re: /\bac\b|air ?cond|aircon|cooling|blowing cold|refrigerant|gas refill|اے سی|کولنگ/ },
    { key: "oil", re: /oil|smoke|leak|dipstick|\btel\b|teel|dhuwan|ٹیل|تیل|دھواں|لیک/ },
    { key: "tyre", re: /vibrat|shake|steering|balance|align|\btyre|\btire|hila|ہل|لرز|ٹائر|سٹیئرنگ/ },
    { key: "light", re: /warning light|check engine|engine light|dashboard light|ورننگ|وارننگ|چیک انجن/ },
    { key: "fuel", re: /mileage|average|avg\b|fuel|petrol|economy|ایوریج|فیول|پٹرول/ },
    { key: "clutch", re: /clutch|gear|transmission|کلچ|گیئر/ },
    { key: "bike", re: /chain|tuning|spark plug|\bplug\b|چین|پلگ|ٹیوننگ/ }
  ];
  const matched = [];
  for (const r of rules) {
    if (r.re.test(p) && !matched.includes(r.key)) matched.push(r.key);
  }
  if (matched.length) {
    const first = dict.topics[matched[0]];
    const extra = matched.slice(1, 3).map((k) => dict.topics[k][1]);
    return { title: first[0], text: first[1], list: extra, safety: dict.safety };
  }
  return { title: dict.fallbackTitle, text: dict.fallback, list: [], safety: dict.safety };
}

const L_LANG_LABELS = { en: "English", roman: "Roman Urdu", ur: "اردو" };

function appendAiExchange(question) {
  const log = $("#aiChatLog");
  if (!log) return;
  const lang = detectQuestionLang(question);
  const ans = answerQuestion(question, lang);
  const copy = L_LANG_LABELS[lang] || "English";
  const qDiv = document.createElement("div");
  qDiv.className = "ai-bubble ai-bubble-user";
  qDiv.textContent = question;
  const aDiv = document.createElement("div");
  aDiv.className = "ai-bubble ai-bubble-bot" + (lang === "ur" ? " ai-rtl" : "");
  const listHtml = ans.list && ans.list.length
    ? `<ul style="margin:8px 0 0 16px;padding:0">${ans.list.map((t) => `<li style="margin-bottom:6px">${escapeHtml(t)}</li>`).join("")}</ul>` : "";
  aDiv.innerHTML = `<small class="ai-lang-tag">${copy}</small><b>${escapeHtml(ans.title)}</b>
    <p style="margin:6px 0 0">${escapeHtml(ans.text)}</p>${listHtml}
    <small class="muted" style="display:block;margin-top:8px">${escapeHtml(ans.safety || "")}</small>
    <div class="button-row" style="margin-top:10px"><button class="btn btn-primary btn-sm" type="button" data-ai-book="1">${lang === "ur" ? "مکینک بک کریں" : lang === "roman" ? "Mechanic book karein" : "Book a mechanic"}</button><button class="btn btn-danger btn-sm" type="button" data-page="emergency">${lang === "ur" ? "ایمرجنسی مدد" : lang === "roman" ? "Emergency madad" : "Emergency help"}</button></div>`;
  log.appendChild(qDiv);
  log.appendChild(aDiv);
  log.scrollTop = log.scrollHeight;
  aDiv.scrollIntoView({ behavior: "smooth", block: "nearest" });
}

$("#aiForm")?.addEventListener("submit", (event) => {
  event.preventDefault();
  const input = $("#aiProblem");
  const q = (input?.value || "").trim();
  if (!q) { showToast("Sawaal likhein / Type your question first."); input?.focus(); return; }
  appendAiExchange(q);
  if (input) { input.value = ""; input.focus(); }
});
$("#aiProblem")?.addEventListener("keydown", (event) => {
  if (event.key === "Enter" && !event.shiftKey) {
    event.preventDefault();
    $("#aiForm")?.requestSubmit ? $("#aiForm").requestSubmit() : $("#aiForm")?.dispatchEvent(new Event("submit", { cancelable: true }));
  }
});
document.addEventListener("click", (event) => {
  const chip = event.target.closest("[data-ai-q]");
  if (chip) {
    const input = $("#aiProblem");
    if (input) input.value = chip.dataset.aiQ || "";
    $("#aiForm")?.requestSubmit ? $("#aiForm")?.requestSubmit() : $("#aiForm")?.dispatchEvent(new Event("submit", { cancelable: true }));
    return;
  }
  if (event.target.closest("[data-ai-book]") || event.target.closest("#aiToBookingBtn")) {
    const lastUserQ = $("#aiChatLog .ai-bubble-user:last-of-type")?.textContent || "";
    showPage("booking");
    if (lastUserQ && $("#bookingProblem")) $("#bookingProblem").value = lastUserQ;
  }
});

$("#profileForm")?.addEventListener("submit", async (event) => {
  event.preventDefault();
  const name = $("#profileFullName").value.trim();
  if (!name) return;
  try {
    await authApi("/api/auth/update-user", { name }, $('[type="submit"]', event.currentTarget), "Saving…");
    await refreshMe();
    showToast("Profile updated.");
  } catch (error) {
    showToast(errorMessage(error, "Could not update profile."));
  }
});

$("#profileExtrasForm")?.addEventListener("submit", (event) => {
  event.preventDefault();
  const extras = {
    city: $("#profileCity").value.trim(),
    picture: $("#profilePicture").value.trim(),
    addressType: $("#profileAddressType").value,
    address: $("#profileAddress").value.trim(),
    emergencyName: $("#profileEmergencyName").value.trim(),
    emergencyPhone: $("#profileEmergencyPhone").value.trim()
  };
  const okSave = storageSet("profileExtras", extras);
  if (extras.picture) $("#profileAvatarImg").src = extras.picture;
  const notice = $("#profileExtrasNotice");
  if (notice) notice.textContent = okSave ? t("profile.extrasSaved") : "Storage full — could not save details.";
  showToast(okSave ? "Details saved on this device." : "Storage full — details were not saved.");
});

$("#notificationForm")?.addEventListener("change", () => {
  storageSet("notifications", {
    push: $("#notifyPush").checked,
    email: $("#notifyEmail").checked,
    sms: $("#notifySms").checked,
    payments: $("#notifyPayments").checked,
    bookings: $("#notifyBookings").checked
  });
  const notice = $("#notificationNotice");
  if (notice) notice.textContent = t("notifications.saved");
});

$("#themeToggle")?.addEventListener("click", () => applyTheme(state.theme === "dark" ? "light" : "dark"));
$("#themeSelect")?.addEventListener("change", (event) => applyTheme(event.target.value));
$("#languageToggle")?.addEventListener("click", () => applyLanguage(state.language === "en" ? "ur" : "en"));
$("#heroLangToggle")?.addEventListener("click", () => applyLanguage(state.language === "en" ? "ur" : "en"));
$("#languageSelect")?.addEventListener("change", (event) => applyLanguage(event.target.value));
$("#notificationsButton")?.addEventListener("click", () => { showPage("profile"); setTimeout(() => $("#notificationForm")?.scrollIntoView({ behavior: "smooth", block: "center" }), 200); showToast("Notification preferences are in Profile → Notifications (saved on this device)."); });

$("#topupMethod")?.addEventListener("change", syncTopupMethodUI);
syncTopupMethodUI();

$("#walletTopupForm")?.addEventListener("submit", async (event) => {
  event.preventDefault();
  const form = event.currentTarget;
  const input = $("#topupAmount");
  const amount = Number(input.value);
  const method = $("#topupMethod")?.value || "bank";
  const message = $("#walletPaymentMessage");
  const body = { amount, method };
  if (message) { message.textContent = ""; message.className = "auth-message"; }
  if (!Number.isFinite(amount) || amount <= 0) {
    if (message) { message.textContent = "Enter an amount greater than zero."; message.className = "auth-message error"; }
    showToast("Enter a valid amount."); return;
  }
  let detailSummary = "Method: " + method.toUpperCase();
  if (method === "card") {
    body.cardName = $("#topupCardName")?.value.trim() || "";
    body.cardNumber = ($("#topupCardNumber")?.value || "").replace(/\s+/g, "");
    body.cardExpiry = $("#topupCardExpiry")?.value.trim() || "";
    body.cardCvv = ($("#topupCardCvv")?.value || "").trim();
    const last4 = body.cardNumber.slice(-4);
    if (body.cardName.length < 2 || !/^\d{12,19}$/.test(body.cardNumber) || !/^(0[1-9]|1[0-2])\/?([0-9]{2})$/.test(body.cardExpiry) || !/^\d{3,4}$/.test(body.cardCvv)) {
      const msg = "Enter valid card details (name, card number, MM/YY, CVV).";
      if (message) { message.textContent = msg; message.className = "auth-message error"; }
      showToast(msg); return;
    }
    detailSummary = `Card **** **** **** ${last4} (${body.cardName})`;
  } else if (method === "easypaisa" || method === "jazzcash") {
    body.mobileNumber = ($("#topupMobileNumber")?.value || "").trim();
    body.accountName = ($("#topupMobileAccountName")?.value || "").trim();
    const digits = body.mobileNumber.replace(/\D+/g, "");
    if (digits.length < 10) {
      const msg = `Enter a valid ${method === "easypaisa" ? "EasyPaisa" : "JazzCash"} mobile/account number.`;
      if (message) { message.textContent = msg; message.className = "auth-message error"; }
      showToast(msg); return;
    }
    detailSummary = `${method === "easypaisa" ? "EasyPaisa" : "JazzCash"}: ${digits}${body.accountName ? " (" + escapeHtml(body.accountName) + ")" : ""}`;
  } else if (method === "bank") {
    body.bankName = ($("#topupBankName")?.value || "").trim();
    body.accountName = ($("#topupBankAccountName")?.value || "").trim();
    body.accountNumber = ($("#topupBankAccountNumber")?.value || "").trim();
    body.referenceNo = ($("#topupBankReference")?.value || "").trim();
    if (body.accountName.length < 2 || body.bankName.length < 2 || body.accountNumber.length < 6) {
      const msg = "Enter bank name, account holder name, and account/IBAN number.";
      if (message) { message.textContent = msg; message.className = "auth-message error"; }
      showToast(msg); return;
    }
    detailSummary = `Bank: ${escapeHtml(body.bankName)} · ${escapeHtml(body.accountName)} · ${escapeHtml(body.accountNumber)}${body.referenceNo ? " · Ref " + escapeHtml(body.referenceNo) : ""}`;
  }
  const confirmed = await openPaymentConfirm({
    eyebrow: "AUTOAIDRA WALLET",
    title: "Confirm Add Money",
    body: "Confirm this top-up. Frontend demo mode: amount wallet balance mein add ho jayega (real bank/card deduction nahi hoti).",
    label: "Top-up amount",
    amount,
    meta: `${detailSummary}<br>Current balance: ${moneyRs(state.wallet?.balance || 0)}<br>New balance after top-up: ${moneyRs(Number(state.wallet?.balance || 0) + amount)}`,
    okLabel: "Confirm and add money",
    cancelLabel: "Cancel"
  });
  if (!confirmed) {
    if (message) { message.textContent = "Payment cancelled. No money was added."; message.className = "auth-message error"; }
    showToast("Payment cancelled."); return;
  }
  try {
    const result = await api("/api/wallet/deposits", {
      method: "POST", body,
      busyButton: $('[type="submit"]', form), busyLabel: "Processing…"
    });
    await loadWallet();
    const ok = result?.status === "completed" || result?.success;
    if (message) { message.textContent = ok ? (result.message || "Money added to your wallet.") : (result?.message || "Payment failed."); message.className = "auth-message " + (ok ? "success" : "error"); }
    showToast(ok ? "Money added to wallet." : "Payment failed.");
    if (ok) {
      input.value = "";
      ["#topupBankName","#topupBankAccountName","#topupBankAccountNumber","#topupBankReference","#topupMobileNumber","#topupMobileAccountName","#topupCardName","#topupCardNumber","#topupCardExpiry","#topupCardCvv"].forEach(id => { const el=$(id); if(el) el.value=""; });
    }
  } catch (error) {
    const msg = errorMessage(error, "Payment failed. Please try again.");
    if (message) { message.textContent = msg; message.className = "auth-message error"; }
    showToast("Payment failed.");
  }
});

$("#openAddMoneyBtn")?.addEventListener("click", () => { showPage("wallet"); setTimeout(() => $("#topupAmount")?.focus(), 150); });

$("#providerForm")?.addEventListener("submit", async (event) => {
  event.preventDefault();
  const pval = (id) => ($("#" + id)?.value || "").trim();
  const body = {
    logo: state.providerLogoData || "",
    fullName: pval("providerFullName"),
    businessName: pval("providerBusinessName"),
    contactNumber: pval("providerContactNumber"),
    location: pval("providerLocation"),
    area: pval("providerArea"),
    city: pval("providerCity"),
    tagline: pval("providerTagline"),
    workingHours: pval("providerWorkingHours"),
    availability: pval("providerAvailability") || "Available",
    serviceCategories: pval("providerServiceCategories").split(",").map((item) => item.trim()).filter(Boolean),
    vehicleCategories: pval("providerVehicleCategories").split(",").map((item) => item.trim()).filter(Boolean),
    description: pval("providerDescription"),
    serviceCharges: Number(pval("providerServiceCharges") || 0),
    checkingCharges: Number(pval("providerCheckingCharges") || 0),
    travelCharges: Number(pval("providerTravelCharges") || 0)
  };
  const message = $("#providerMessage");
  message.textContent = "Submitting…";
  try {
    if (state.user?.accountType !== "provider") {
      await api("/api/onboarding/account-type", { method: "POST", body: { accountType: "provider" } });
      await refreshMe();
    }
    await api("/api/provider-applications", { method: "POST", body });
    await refreshMe();
    message.textContent = "Application saved for review. Aap isay Admin dashboard se approve kar sakte hain.";
    message.className = "notice success";
    state.providerLogoData = "";
    $("#providerLogoPreview")?.remove();
  } catch (error) {
    message.textContent = errorMessage(error, "Could not submit your application.");
  }
});

function compressImageFile(file, maxDim = 240, quality = 0.8) {
  return new Promise((resolve) => {
    if (!file || !String(file.type || "").startsWith("image/")) { resolve(""); return; }
    const reader = new FileReader();
    reader.onerror = () => resolve("");
    reader.onload = () => {
      const img = new Image();
      img.onerror = () => resolve(String(reader.result || "").slice(0, 400000));
      img.onload = () => {
        try {
          const scale = Math.min(1, maxDim / Math.max(img.width, img.height));
          const canvas = document.createElement("canvas");
          canvas.width = Math.max(1, Math.round(img.width * scale));
          canvas.height = Math.max(1, Math.round(img.height * scale));
          canvas.getContext("2d").drawImage(img, 0, 0, canvas.width, canvas.height);
          resolve(canvas.toDataURL("image/jpeg", quality));
        } catch (e) { resolve(String(reader.result || "")); }
      };
      img.src = String(reader.result || "");
    };
    reader.readAsDataURL(file);
  });
}

$("#providerLogo")?.addEventListener("change", async () => {
  const file = $("#providerLogo").files?.[0];
  state.providerLogoData = "";
  $("#providerLogoPreview")?.remove();
  if (!file) return;
  const dataUrl = await compressImageFile(file, 240, 0.8);
  if (!dataUrl) { showToast("Could not read logo image. Please choose another image."); return; }
  state.providerLogoData = dataUrl;
  const preview = document.createElement("img");
  preview.id = "providerLogoPreview";
  preview.src = dataUrl;
  preview.alt = "Selected business logo preview";
  $("#providerLogo")?.insertAdjacentElement("afterend", preview);
  showToast("Logo ready — Submit for review dabane par save hoga.");
});

function clearClientAuthState() {
  state.user = null;
  state.isAdmin = false;
  state.wallet = null;
  state.vehicles = [];
  state.providers = null;
  state.publicAds = [];
  state.myAds = [];
  state.currentAd = null;
  state.messageThread = { withEmail: "", adId: "", adTitle: "" };
  renderVehicles();
  renderWallet();
  renderProviders();
  renderAccountIdentity();
  renderMessages();
  closeAllModals();
  pageTrail.length = 0;
  try { sessionStorage.removeItem("aa_admin_tab"); } catch (e) {}
}

async function signOutToAuth(step = "Intro", btn = null) {
  try { await authApi("/api/auth/sign-out", {}, btn, "Signing out…"); }
  catch (e) { try { await api("/api/auth/sign-out", { method: "POST" }); } catch (e2) {} }
  clearClientAuthState();
  safeReplaceState({ aaAuthStep: step });
  authStep(step, { fromHistory: true });
  showToast("Signed out.");
}

$("#logoutDemo")?.addEventListener("click", (event) => { signOutToAuth("Intro", event.currentTarget); });
$("#headerSignOutBtn")?.addEventListener("click", (event) => { signOutToAuth("Intro", event.currentTarget); });
$("#headerSignInBtn")?.addEventListener("click", async (event) => {
  if (state.user) await signOutToAuth("Email", event.currentTarget);
  else { authScreen.hidden = false; startAuth("login"); }
});

// Broken image protection (never show broken image icon for user-pasted URLs or failed uploads)
document.addEventListener("error", (e) => {
  const img = e.target;
  if (!img || img.tagName !== "IMG") return;
  if (img.id === "profileAvatarImg") {
    if (!String(img.src).endsWith("assets/logo-user.png")) img.src = "assets/logo-user.png";
    return;
  }
  if (img.classList.contains("ad-gallery-img") || img.closest(".listing-card")) {
    img.style.display = "none";
  }
}, true);

function setMinimumDate() {
  const input = $('input[type="date"]');
  if (!input) return;
  const now = new Date();
  now.setMinutes(now.getMinutes() - now.getTimezoneOffset());
  input.min = now.toISOString().slice(0, 10);
}

/* ==================== ADMIN DASHBOARD ==================== */

const ADMIN_UNAVAILABLE = "Admin data is not available.";

function adminMoney(value) {
  return "Rs. " + formatMoney(value || 0);
}

function adminDate(ts) {
  if (!ts) return "—";
  const date = new Date(Number(ts) * 1000);
  return Number.isNaN(date.getTime()) ? "—" : date.toLocaleDateString("en-PK", { year: "numeric", month: "short", day: "numeric" });
}

function adminStatus(value) {
  const text = String(value || "pending");
  const cls = ["approved", "successful", "paid", "accepted", "completed", "active", "finance access", "automatic", "owner / admin", "sample"]
    .includes(text.toLowerCase()) ? "success"
    : ["rejected", "failed", "declined", "refunded"].includes(text.toLowerCase()) ? "cancelled"
    : "pending";
  return `<span class="admin-status ${cls}">${escapeHtml(text.replaceAll("_", " "))}</span>`;
}

function adminKpi(label, value, sub = "") {
  return `<div class="admin-kpi"><small>${escapeHtml(label)}</small><b>${escapeHtml(value)}</b>${sub ? `<span>${escapeHtml(sub)}</span>` : ""}</div>`;
}

function adminUnavailable(container, message = ADMIN_UNAVAILABLE) {
  if (!container) return;
  container.innerHTML = `<div class="notice"><b>${escapeHtml(message)}</b><p>No data to show yet.</p></div>`;
}

function adminEmpty(container, message) {
  if (!container) return;
  container.innerHTML = `<div class="empty-state compact"><h3>${escapeHtml(message)}</h3></div>`;
}

async function adminApi(path, options = {}) {
  try {
    return await api(path, options);
  } catch (error) {
    throw new Error(error?.message || ADMIN_UNAVAILABLE);
  }
}

function setAdminTab(tab) {
  if (!document.getElementById("adminView-" + tab)) tab = "overview";
  $$(".admin-tab").forEach((button) => button.classList.toggle("active", button.dataset.adminTab === tab));
  $$(".admin-panel").forEach((panel) => panel.classList.toggle("active", panel.id === "adminView-" + tab));
  if ($("#adminMobileTabSelect")) $("#adminMobileTabSelect").value = tab;
  state.adminTab = tab;
  try { sessionStorage.setItem("aa_admin_tab", tab); } catch (e) {}
  loadAdminTab(tab);
}
$("#adminMobileTabSelect")?.addEventListener("change", (e) => setAdminTab(e.target.value));

async function loadAdminTab(tab) {
  if (!state.isAdmin) {
    try { await refreshMe(); } catch (e) {}
  }
  if (!state.isAdmin) {
    showToast("Admin Dashboard open karne ke liye Admin button dabayein.");
    renderPageUI("home");
    return;
  }
  if (!document.getElementById("adminView-" + tab)) tab = "overview";
  const loaders = {
    overview: loadAdminOverview, wallet: loadAdminWallet, revenue: loadAdminRevenue,
    transfers: loadAdminTransfers, marketplace: loadAdminMarketplace, bookings: loadAdminBookings,
    providers: loadAdminProviders, staff: loadAdminStaff, settings: loadAdminSettings
  };
  const loader = loaders[tab];
  if (loader) await loader();
}

async function loadAdminOverview() {
  const target = $("#adminOverviewStats");
  target.innerHTML = `<div class="notice">Loading…</div>`;
  try {
    const data = await adminApi("/api/admin/overview");
    target.innerHTML = [
      adminKpi("Total users", data.totalUsers ?? 0, "Accounts on this device"),
      adminKpi("Approved mechanics", data.mechanics ?? 0, "Real registered mechanics only"),
      adminKpi("Sellers with live ads", data.sellers ?? 0, "Non-sample listings"),
      adminKpi("Active marketplace ads", data.activeAds ?? 0, `${data.pendingAds ?? 0} pending review · Real listings only`),
      adminKpi("Active mechanic bookings", data.activeBookings ?? 0, `${data.pendingBookings ?? 0} pending requests`),
      adminKpi("Total AutoAidra revenue", adminMoney(data.totalRevenue), "Real collected fees only"),
      adminKpi("Pending payments", adminMoney(data.pendingPayments), "Unpaid fees awaiting collection"),
      adminKpi("Pending bank settlements", adminMoney(data.pendingSettlements), `${data.pendingTransfers ?? 0} transfers in progress`)
    ].join("");
  } catch (error) {
    adminUnavailable(target, errorMessage(error, ADMIN_UNAVAILABLE));
  }
}

function adminWalletKindLabel(kind) {
  const k = String(kind || "").toLowerCase();
  if (["deposit", "topup"].includes(k)) return "Top-up";
  if (["deduction", "debit", "fee"].includes(k)) return "Deduction";
  if (k === "refund") return "Refund";
  if (["credit", "adjustment"].includes(k)) return "Adjustment";
  return kind || "Transaction";
}

function adminWalletKindMatches(kind, filter) {
  const k = String(kind || "").toLowerCase();
  if (filter === "topup") return ["deposit", "topup"].includes(k);
  if (filter === "deduction") return ["deduction", "debit", "fee"].includes(k);
  if (filter === "refund") return k === "refund";
  return true;
}

async function loadAdminWallet() {
  const usersEl = $("#adminWalletUsers");
  const detailEl = $("#adminWalletDetail");
  const adjustmentsEl = $("#adminAdjustmentsList");
  $$("#adminWalletTxFilters .admin-chip").forEach((chip) => chip.classList.toggle("active", chip.dataset.walletTxFilter === state.adminWalletTxFilter));
  usersEl.textContent = "Loading…";
  try {
    const params = new URLSearchParams();
    if (state.adminWalletSearch) params.set("search", state.adminWalletSearch);
    if (state.adminSelectedWalletEmail) params.set("email", state.adminSelectedWalletEmail);
    const data = await adminApi("/api/admin/wallet?" + params.toString());
    if (!data.users?.length) adminEmpty(usersEl, "No users found.");
    else {
      usersEl.innerHTML = data.users.map((item) => `
        <button class="admin-user-row ${item.email === state.adminSelectedWalletEmail ? "selected" : ""}" type="button" data-admin-wallet-email="${escapeHtml(item.email)}">
          <span><strong>${escapeHtml(item.name || item.email)}</strong><small>${escapeHtml(item.email)} · ${escapeHtml(item.accountType || "customer")}</small></span>
          <b>${escapeHtml(adminMoney(item.balance))}</b>
        </button>`).join("");
    }
    const selected = data.users.find((item) => item.email === data.selectedEmail);
    if (!selected) {
      $("#adminWalletDetailTitle").textContent = "Transaction details";
      detailEl.innerHTML = `<p class="muted">Select a user to view their balance, top-ups, deductions, refunds and related ads or bookings.</p>`;
    } else {
      $("#adminWalletDetailTitle").textContent = selected.name || selected.email;
      const transactions = (data.transactions || []).filter((tx) => adminWalletKindMatches(tx.kind, state.adminWalletTxFilter));
      if (!transactions.length) adminEmpty(detailEl, "No wallet transactions in this category.");
      else {
        detailEl.innerHTML = `<div class="admin-table-wrap"><table class="admin-table"><thead><tr><th>Date</th><th>Type</th><th>Details</th><th>Related</th><th>Status</th><th>Amount</th></tr></thead><tbody>
          ${transactions.map((tx) => {
            const positive = ["deposit", "refund", "topup", "credit"].includes(String(tx.kind || "").toLowerCase());
            return `<tr><td>${escapeHtml(adminDate(tx.createdAt))}</td><td>${escapeHtml(adminWalletKindLabel(tx.kind))}</td><td>${escapeHtml(tx.description || "")}</td><td>${escapeHtml(tx.related || "—")}</td><td>${adminStatus(tx.status)}</td><td>${positive ? "+" : "−"} ${escapeHtml(adminMoney(tx.amount))}</td></tr>`;
          }).join("")}
        </tbody></table></div>`;
      }
    }
    if (!data.adjustments?.length) adjustmentsEl.innerHTML = `<p class="muted">No adjustment requests yet.</p>`;
    else {
      adjustmentsEl.innerHTML = data.adjustments.map((item) => `
        <div class="admin-item">
          <div class="admin-item-head"><strong>${escapeHtml(adminMoney(item.amount))} · ${escapeHtml(item.targetEmail)}</strong>${adminStatus(item.status)}</div>
          <small>${escapeHtml(item.reason)} · Requested by ${escapeHtml(item.requestedBy)} · ${escapeHtml(adminDate(item.createdAt))}</small>
          ${item.reviewedBy ? `<small>Approved / reviewed by ${escapeHtml(item.reviewedBy)}</small>` : ""}
          ${item.status === "pending" ? `<div class="admin-actions">
            <button type="button" data-admin-adjust-id="${escapeHtml(item.id)}" data-admin-adjust-action="approve">Approve</button>
            <button type="button" class="danger" data-admin-adjust-id="${escapeHtml(item.id)}" data-admin-adjust-action="reject">Reject</button>
          </div>` : ""}
        </div>`).join("");
    }
  } catch (error) {
    adminUnavailable(usersEl, errorMessage(error, ADMIN_UNAVAILABLE));
    adminUnavailable(detailEl);
    adminUnavailable(adjustmentsEl);
  }
}

async function loadAdminRevenue() {
  const statsEl = $("#adminRevenueStats");
  const periodsEl = $("#adminRevenuePeriods");
  const listEl = $("#adminRevenueList");
  $$("#adminRevenueRanges .admin-chip").forEach((chip) => chip.classList.toggle("active", chip.dataset.revenueRange === state.adminRevenueRange));
  statsEl.innerHTML = `<div class="notice">Loading…</div>`;
  try {
    const data = await adminApi("/api/admin/revenue?range=" + encodeURIComponent(state.adminRevenueRange));
    const sources = data.sources || {};
    const totals = data.totals || {};
    const rangeTotal = (sources.carAds || 0) + (sources.bikeAds || 0) + (sources.partsAds || 0) + (sources.mechanicBookings || 0);
    statsEl.innerHTML = [
      adminKpi("Car ads", adminMoney(sources.carAds), data.fees?.carAdFeeLabel || "Rs. 500 fixed"),
      adminKpi("Bike ads", adminMoney(sources.bikeAds), data.fees?.carAdFeeLabel || "Rs. 500 fixed"),
      adminKpi("Parts ads", adminMoney(sources.partsAds), data.fees?.carAdFeeLabel || "Rs. 500 fixed"),
      adminKpi("Mechanic bookings", adminMoney(sources.mechanicBookings), `${data.fees?.bookingFeePercent ?? 2}% booking fee`),
      adminKpi("Total for selection", adminMoney(rangeTotal))
    ].join("");
    periodsEl.innerHTML = [
      adminKpi("Today's earnings", adminMoney(totals.today)),
      adminKpi("Weekly earnings", adminMoney(totals.week)),
      adminKpi("Monthly earnings", adminMoney(totals.month))
    ].join("");
    if (!data.transactions?.length) adminEmpty(listEl, "No fee transactions in this period.");
    else {
      listEl.innerHTML = `<div class="admin-table-wrap"><table class="admin-table"><thead><tr><th>Date</th><th>Source</th><th>Item</th><th>Gross</th><th>Fee rate</th><th>Fee collected</th></tr></thead><tbody>
        ${data.transactions.map((tx) => `<tr><td>${escapeHtml(adminDate(tx.date))}</td><td>${escapeHtml(tx.source.replaceAll("Ads", " ads").replaceAll("Bookings", " bookings"))}</td><td>${escapeHtml(tx.title)}</td><td>${escapeHtml(adminMoney(tx.gross))}</td><td>${escapeHtml(tx.rate)}</td><td>${escapeHtml(adminMoney(tx.fee))}</td></tr>`).join("")}
      </tbody></table></div>`;
    }
  } catch (error) {
    adminUnavailable(statsEl, errorMessage(error, ADMIN_UNAVAILABLE));
    adminUnavailable(periodsEl);
    adminUnavailable(listEl);
  }
}

async function loadAdminTransfers() {
  const statsEl = $("#adminTransferStats");
  const accountEl = $("#adminTransferAccountCard");
  const actionEl = $("#adminTransferActionCard");
  const historyEl = $("#adminTransferHistory");
  statsEl.innerHTML = `<div class="notice">Loading…</div>`;
  try {
    const data = await adminApi("/api/admin/transfers");
    state.adminTransferData = data;
    statsEl.innerHTML = [
      adminKpi("Total earned revenue", adminMoney(data.totalEarned)),
      adminKpi("Available for transfer", adminMoney(data.availableForTransfer)),
      adminKpi("Pending settlement", adminMoney(data.pendingSettlement)),
      adminKpi("Linked business bank account", data.linkedAccount || "Not configured yet")
    ].join("");
    accountEl.innerHTML = `<h3>Linked AutoAidra bank account</h3>
      <div class="admin-list">
        <div class="admin-item"><div class="admin-item-head"><strong>${escapeHtml(data.linkedAccount || "Not configured yet")}</strong>${adminStatus(data.settlementMode === "automatic" ? "automatic" : "manual")}</div>
        <small>${escapeHtml(data.providerStatus || "Payment provider status is not available yet.")}</small></div>
      </div>`;
    if (!data.manualSupported) {
      actionEl.innerHTML = `<h3>Settlement schedule</h3>
        <p class="muted">${escapeHtml(data.schedule || "Automatic settlement schedule is not available yet.")}</p>
        <p class="notice">This provider uses automatic settlements. Manual Transfer to Bank requests are not used.</p>`;
    } else {
      const isFinanceStaff = data.canRequestTransfer !== false;
      const canOpenModal = isFinanceStaff;
      actionEl.innerHTML = `<h3>Manual settlement request</h3>
        <p class="muted">Request a transfer from the available AutoAidra revenue to the linked business bank account.</p>
        ${!isFinanceStaff ? `<p class="notice">Transfer to Bank is available to authorized finance staff only.</p>` : Number(data.availableForTransfer) > 0 ? "" : `<p class="notice">${data.linkedAccount ? "Available revenue for transfer is Rs. 0 right now (no paid fees collected yet). Button will still open so you can check details." : "No bank account linked yet — open Settings below to link one."}</p>`}
        <div class="admin-quick-row">
          <button class="btn btn-primary" id="adminTransferOpenBtn" type="button" ${canOpenModal ? "" : "disabled"}>Transfer to Bank</button>
          <button class="btn btn-soft" data-admin-tab="settings" type="button">Bank Account Settings</button>
          <button class="btn btn-soft" data-admin-tab="revenue" type="button">View Revenue</button>
        </div>
        <p class="muted" style="margin-top:8px">Transfer requests and their status (Pending, Processing, Successful, Failed) are recorded here. (Frontend demo — no real bank transfer happens.)</p>`;
    }
    if (!data.history?.length) adminEmpty(historyEl, "No bank transfers yet.");
    else {
      historyEl.innerHTML = `<div class="admin-table-wrap"><table class="admin-table"><thead><tr><th>Date</th><th>Amount</th><th>Status</th><th>Requested by</th><th>Approved by</th><th>Bank account</th><th>Update</th></tr></thead><tbody>
        ${data.history.map((tr) => `<tr><td>${escapeHtml(adminDate(tr.createdAt))}</td><td>${escapeHtml(adminMoney(tr.amount))}</td><td>${adminStatus(tr.status)}</td><td>${escapeHtml(tr.requestedBy)}</td><td>${escapeHtml(tr.approvedBy || "—")}</td><td>${escapeHtml(tr.bankAccount)}</td><td>${data.manualSupported && data.canRequestTransfer !== false && ["pending", "processing"].includes(tr.status) ? `<div class="admin-actions">
          <button type="button" data-admin-transfer-id="${escapeHtml(tr.id)}" data-admin-transfer-status="processing">Processing</button>
          <button type="button" data-admin-transfer-id="${escapeHtml(tr.id)}" data-admin-transfer-status="successful">Successful</button>
          <button type="button" class="danger" data-admin-transfer-id="${escapeHtml(tr.id)}" data-admin-transfer-status="failed">Failed</button>
        </div>` : "—"}</td></tr>`).join("")}
      </tbody></table></div>`;
    }
  } catch (error) {
    adminUnavailable(statsEl, errorMessage(error, ADMIN_UNAVAILABLE));
    adminUnavailable(accountEl);
    adminUnavailable(actionEl);
    adminUnavailable(historyEl);
  }
}

async function loadAdminMarketplace() {
  const target = $("#adminAdList");
  $$("#adminAdFilters .admin-chip").forEach((chip) => chip.classList.toggle("active", chip.dataset.adFilter === state.adminAdFilter));
  target.innerHTML = `<div class="notice">Loading ads…</div>`;
  try {
    const data = await adminApi("/api/admin/marketplace/ads");
    const ads = (data.ads || []).filter((ad) => state.adminAdFilter === "all" || ad.category === state.adminAdFilter);
    if (!ads.length) { adminEmpty(target, "No ads in this category."); return; }
    target.innerHTML = ads.map((ad) => {
      const rerun = ad.rerunPaid ? `<small>Paid rerun${ad.rerunOf ? " of " + escapeHtml(ad.rerunOf) : ""}</small>` : "<small>Initial listing</small>";
      const statusBadges = ad.isSample ? `${adminStatus("sample")}` : adminStatus(ad.paymentStatus);
      const feeLine = ad.isSample
        ? `<small>Listed price ${escapeHtml(adminMoney(ad.listedPrice))} · Sample browse item (Rs. 0 fee counted in revenue)</small>`
        : `<small>Listed price ${escapeHtml(adminMoney(ad.listedPrice))} · Fee ${escapeHtml(adminMoney(ad.fee))} (${escapeHtml(ad.feeLabel)})</small>`;
      return `<div class="admin-item">
        <div class="admin-item-head"><strong>${escapeHtml(ad.title)}</strong><span>${escapeHtml(ad.category === "bike" ? "Bike ad" : ad.category === "part" ? "Part ad" : "Car ad")} ${statusBadges}</span></div>
        ${feeLine}
        <small>Owner ${escapeHtml(ad.ownerEmail)} · Expires ${escapeHtml(ad.expiresAt ? adminDate(ad.expiresAt) + (ad.expired ? " (expired)" : "") : "Not set")}</small>
        ${rerun}
        <div class="admin-item-head"><span>Review: ${adminStatus(ad.reviewStatus)}</span>
          ${ad.reviewStatus === "pending" ? `<div class="admin-actions">
            <button type="button" data-admin-ad-id="${escapeHtml(ad.id)}" data-admin-ad-action="approve">Approve</button>
            <button type="button" class="danger" data-admin-ad-id="${escapeHtml(ad.id)}" data-admin-ad-action="reject">Reject</button>
          </div>` : ""}
        </div>
      </div>`;
    }).join("");
  } catch (error) {
    adminUnavailable(target, errorMessage(error, ADMIN_UNAVAILABLE));
  }
}

let adminProviderFilter = "all";
async function loadAdminProviders() {
  const target = $("#adminProvidersList");
  if (!target) return;
  $$("#adminProviderFilters .admin-chip").forEach((chip) => chip.classList.toggle("active", chip.dataset.providerFilter === adminProviderFilter));
  target.innerHTML = `<div class="notice">Loading providers…</div>`;
  try {
    const apps = await getProviderApplications();
    const list = (Array.isArray(apps) ? apps : []).filter(a => adminProviderFilter === "all" || (a.status || "pending") === adminProviderFilter)
      .sort((a, b) => ((a.status === "pending" ? 0 : 1) - (b.status === "pending" ? 0 : 1)));
    if (!list.length) { target.innerHTML = `<div class="empty-state compact"><h3>No provider applications here</h3><p>Jab koi mechanic/provider apni shop details submit karega to yahan review ke liye aayegi.</p></div>`; return; }
    target.innerHTML = list.map((item) => {
      const st = item.status || "pending";
      const cls = st === "approved" ? "good" : (st === "rejected" ? "bad" : "warn");
      const cats = Array.isArray(item.serviceCategories) ? item.serviceCategories.join(", ") : (item.serviceCategories || "");
      return `<div class="admin-item">
        <div class="admin-item-head">
          <div style="display:flex;align-items:center;gap:10px;min-width:0">
            ${item.logo ? `<img src="${escapeHtml(item.logo)}" alt="" style="width:44px;height:44px;border-radius:10px;object-fit:cover;background:#fff;flex-shrink:0">` : ""}
            <div><strong>${escapeHtml(item.businessName || item.fullName || "Provider")}</strong><div class="muted small">${escapeHtml([item.fullName, item.city, cats].filter(Boolean).join(" · "))}</div></div>
          </div>
          <span class="status ${cls}">${escapeHtml(st)}</span>
        </div>
        <div class="admin-item-meta"><span>Owner Gmail: ${escapeHtml(item.email || "—")}</span><span>Contact: ${escapeHtml(item.contactNumber || "—")}</span></div>
        ${item.tagline ? `<div class="small" style="margin-top:4px;font-weight:600">${escapeHtml(item.tagline)}</div>` : ""}
        ${item.description ? `<div class="muted small" style="margin-top:4px">${escapeHtml(item.description)}</div>` : ""}
        <div class="admin-item-meta">${item.area ? `<span>Area: ${escapeHtml(item.area)}</span>` : ""}${item.workingHours ? `<span>Hours: ${escapeHtml(item.workingHours)}</span>` : ""}</div>
        <div class="admin-item-meta"><span>Service: ${moneyRs(item.serviceCharges || 0)}</span><span>Checking: ${moneyRs(item.checkingCharges || 0)}</span><span>Travel: ${moneyRs(item.travelCharges || 0)}</span></div>
        ${st !== "approved" ? `<div class="button-row" style="margin-top:10px"><button class="btn btn-primary btn-sm" type="button" data-admin-provider-id="${escapeHtml(item.id)}" data-admin-provider-action="approve">Approve mechanic</button><button class="btn btn-soft btn-sm danger" type="button" data-admin-provider-id="${escapeHtml(item.id)}" data-admin-provider-action="reject">Reject</button></div>` : `<div class="button-row" style="margin-top:10px"><span class="muted small">Live in Nearby Providers &amp; booking dropdown.</span><button class="btn btn-soft btn-sm danger" type="button" data-admin-provider-id="${escapeHtml(item.id)}" data-admin-provider-action="reject">Remove / Reject</button></div>`}
      </div>`;
    }).join("");
  } catch (e) {
    target.innerHTML = `<div class="notice">${escapeHtml(errorMessage(e, "Could not load provider applications."))}</div>`;
  }
}
document.addEventListener("click", async (event) => {
  const pf = event.target.closest("[data-provider-filter]");
  if (pf) { adminProviderFilter = pf.dataset.providerFilter; loadAdminProviders(); return; }
  const pa = event.target.closest("[data-admin-provider-action]");
  if (pa) {
    try {
      await api(`/api/admin/providers/${encodeURIComponent(pa.dataset.adminProviderId)}/review`, { method: "POST", body: { action: pa.dataset.adminProviderAction }, busyButton: pa, busyLabel: "Saving…" });
      state.providers = null;
      showToast(pa.dataset.adminProviderAction === "approve" ? "Mechanic approved and now visible publicly." : "Provider status updated.");
      await loadAdminProviders();
    } catch (e) { showToast(errorMessage(e, "Could not update provider.")); }
    return;
  }
});

async function loadAdminBookings() {
  const target = $("#adminBookingList");
  target.innerHTML = `<div class="notice">Loading bookings…</div>`;
  try {
    const data = await adminApi("/api/admin/bookings");
    const bookings = data.bookingFeePercent ?? 2;
    if (!data.bookings?.length) { adminEmpty(target, "No mechanic bookings yet."); return; }
    target.innerHTML = data.bookings.map((bk) => `<div class="admin-item">
      <div class="admin-item-head"><strong>${escapeHtml(bk.service)}</strong><span>${adminStatus(bk.acceptanceStatus)}</span></div>
      <small>Booking amount ${escapeHtml(adminMoney(bk.amount))} · AutoAidra fee ${escapeHtml(adminMoney(bk.bookingFee))} (${bookings}%)</small>
      <small>Customer ${escapeHtml(bk.customerEmail)} · Mechanic ${escapeHtml(bk.providerEmail)} · ${escapeHtml(adminDate(bk.createdAt))}</small>
      <div class="admin-item-head"><span>Payment: ${adminStatus(bk.paymentStatus)} · Refund: ${adminStatus(bk.refundStatus)}</span>
        <div class="admin-actions">
          ${bk.acceptanceStatus === "pending" ? `<button type="button" data-admin-booking-id="${escapeHtml(bk.id)}" data-admin-booking-key="acceptanceStatus" data-admin-booking-value="accepted">Accept</button>` : ""}
          ${bk.acceptanceStatus === "accepted" ? `<button type="button" data-admin-booking-id="${escapeHtml(bk.id)}" data-admin-booking-key="acceptanceStatus" data-admin-booking-value="completed">Complete</button>` : ""}
          ${bk.paymentStatus === "pending" ? `<button type="button" data-admin-booking-id="${escapeHtml(bk.id)}" data-admin-booking-key="paymentStatus" data-admin-booking-value="paid">Mark paid</button>` : ""}
          ${bk.paymentStatus === "paid" ? `<button type="button" class="danger" data-admin-booking-id="${escapeHtml(bk.id)}" data-admin-booking-key="refundStatus" data-admin-booking-value="refunded">Refund</button>` : ""}
        </div>
      </div>
    </div>`).join("");
  } catch (error) {
    adminUnavailable(target, errorMessage(error, ADMIN_UNAVAILABLE));
  }
}

async function loadAdminStaff() {
  const rolesEl = $("#adminStaffRoles");
  const activityEl = $("#adminStaffActivity");
  try {
    const data = await adminApi("/api/admin/staff");
    if (!data.roles?.length) adminEmpty(rolesEl, "No staff roles recorded.");
    else {
      rolesEl.innerHTML = data.roles.map((item) => `<div class="admin-item">
        <div class="admin-item-head"><strong>${escapeHtml(item.name || item.email)}</strong><span>${adminStatus(item.role || "staff")}${item.canFinance ? " " + adminStatus("finance access") : ""}</span></div>
        <small>${escapeHtml(item.email)}</small>
        ${!item.isOwner ? `<div class="admin-actions"><button type="button" class="danger" data-admin-staff-remove="${escapeHtml(item.email)}">Remove access</button></div>` : `<small>Owner — full access (protected)</small>`}
      </div>`).join("");
    }
    if (!data.activity?.length) adminEmpty(activityEl, "No staff activity yet.");
    else {
      activityEl.innerHTML = data.activity.map((item) => `<div class="admin-item">
        <div class="admin-item-head"><strong>${escapeHtml(item.action.replaceAll("_", " "))}</strong><small>${escapeHtml(adminDate(item.createdAt))}</small></div>
        <small>${escapeHtml(item.actorEmail)} · ${escapeHtml(item.detail)}</small>
      </div>`).join("");
    }
  } catch (error) {
    adminUnavailable(rolesEl, errorMessage(error, ADMIN_UNAVAILABLE));
    adminUnavailable(activityEl);
  }
}

async function loadAdminSettings() {
  const feesEl = $("#adminFeeSettings");
  const durationsEl = $("#adminDurationSettings");
  const statusEl = $("#adminProviderStatus");
  try {
    const data = await adminApi("/api/admin/settings");
    const fees = data.fees || {};
    feesEl.innerHTML = [
      adminKpi("Car / Bike ad fee", fees.carAdFeeLabel || "Rs. 500 fixed", "Fixed fee per car or bike listing"),
      adminKpi("Car part ad fee", fees.carAdFeeLabel || "Rs. 500 fixed", "Flat Rs. 500 for every part listing"),
      adminKpi("Ad rerun fee", fees.rerunFeeLabel || "Rs. 500 fixed", "Flat fee to rerun an expired ad"),
      adminKpi("Mechanic booking fee", `${fees.bookingFeePercent ?? 2}%`, "Of the booking amount")
    ].join("");
    durationsEl.innerHTML = [
      adminKpi("Standard ad duration", `${data.adDurationDays ?? 30} days`),
      adminKpi("Paid rerun duration", `${data.rerunDurationDays ?? 30} days`)
    ].join("");
    statusEl.innerHTML = `<div class="admin-item">
      <div class="admin-item-head"><strong>${escapeHtml(data.linkedAccount || "No linked bank account")}</strong>${adminStatus(data.settlementMode === "automatic" ? "automatic" : "manual")}</div>
      <small>Mode: ${escapeHtml(data.mode || "Frontend demo")} · Provider: ${escapeHtml(data.providerStatus || "Demo mode")}</small>
      ${data.schedule ? `<small>Settlement schedule: ${escapeHtml(data.schedule)}</small>` : ""}
    </div>`;
    $("#adminBankAccount").value = data.linkedAccount || "";
    $("#adminSettlementMode").value = data.settlementMode === "automatic" ? "automatic" : "manual";
    $("#adminSettlementSchedule").value = data.schedule || "";
    $("#adminProviderStatusInput").value = data.providerStatus || "";
    if ($("#adminCarAdFeeFixed")) $("#adminCarAdFeeFixed").value = fees.carAdFeeFixed ?? 500;
    if ($("#adminRerunFeeFixed")) $("#adminRerunFeeFixed").value = fees.adRerunFeeFixed ?? 500;
    if ($("#adminBookingFeePercent")) $("#adminBookingFeePercent").value = fees.bookingFeePercent ?? 2;
  } catch (error) {
    adminUnavailable(feesEl, errorMessage(error, ADMIN_UNAVAILABLE));
    adminUnavailable(durationsEl);
    adminUnavailable(statusEl);
  }
}

function setAdminTransferStep(step) {
  $("#adminTransferStep1").hidden = step !== 1;
  $("#adminTransferStep2").hidden = step !== 2;
  $("#adminTransferStep3").hidden = step !== 3;
  $("#adminTransferModalTitle").textContent = step === 2 ? "Confirm bank transfer" : step === 3 ? "Result" : "Transfer to Bank";
}

function adminParseMoney(text) {
  const matches = String(text || "").replace(/,/g, "").match(/\d+(?:\.\d+)?/g);
  return matches ? Number(matches[matches.length - 1]) || 0 : 0;
}

function openAdminTransferModal() {
  const info = state.adminTransferData || {};
  const available = Number.isFinite(Number(info.availableForTransfer)) ? Number(info.availableForTransfer) : adminParseMoney($("#adminTransferStats .admin-kpi:nth-child(2) b")?.textContent);
  const account = info.linkedAccount || $("#adminTransferStats .admin-kpi:nth-child(4) b")?.textContent || "Not configured yet";
  $("#adminTransferAvailable").textContent = adminMoney(available);
  $("#adminTransferAccount").textContent = account;
  $("#adminTransferAmount").value = "";
  $("#adminTransferNote").value = "";
  $("#adminTransferMessage").textContent = "";
  state.adminTransferDraft = { available, account };
  setAdminTransferStep(1);
  openModal($("#adminTransferModal"));
}

document.addEventListener("click", (event) => {
  const tab = event.target.closest("[data-admin-tab]");
  if (tab) { setAdminTab(tab.dataset.adminTab); return; }

  const walletUser = event.target.closest("[data-admin-wallet-email]");
  if (walletUser) {
    state.adminSelectedWalletEmail = walletUser.dataset.adminWalletEmail;
    $("#adminAdjustEmail").value = state.adminSelectedWalletEmail;
    loadAdminWallet();
    return;
  }

  const adjust = event.target.closest("[data-admin-adjust-id]");
  if (adjust) {
    adminApi(`/api/admin/wallet/adjustments/${encodeURIComponent(adjust.dataset.adminAdjustId)}/review`, {
      method: "POST", body: { action: adjust.dataset.adminAdjustAction },
      busyButton: adjust, busyLabel: "Saving…"
    }).then(() => { showToast("Adjustment updated."); loadAdminWallet(); })
      .catch((error) => showToast(errorMessage(error, ADMIN_UNAVAILABLE)));
    return;
  }

  const transferStatus = event.target.closest("[data-admin-transfer-id]");
  if (transferStatus) {
    adminApi(`/api/admin/transfers/${encodeURIComponent(transferStatus.dataset.adminTransferId)}/status`, {
      method: "POST", body: { status: transferStatus.dataset.adminTransferStatus },
      busyButton: transferStatus, busyLabel: "Saving…"
    }).then(() => { showToast("Transfer status updated."); loadAdminTransfers(); loadAdminOverview(); })
      .catch((error) => showToast(errorMessage(error, ADMIN_UNAVAILABLE)));
    return;
  }

  const adAction = event.target.closest("[data-admin-ad-id]");
  if (adAction) {
    adminApi(`/api/admin/marketplace/ads/${encodeURIComponent(adAction.dataset.adminAdId)}/review`, {
      method: "POST", body: { action: adAction.dataset.adminAdAction },
      busyButton: adAction, busyLabel: "Saving…"
    }).then(() => { showToast("Ad review saved."); loadAdminMarketplace(); })
      .catch((error) => showToast(errorMessage(error, ADMIN_UNAVAILABLE)));
    return;
  }

  const bookingAction = event.target.closest("[data-admin-booking-id]");
  if (bookingAction) {
    adminApi(`/api/admin/bookings/${encodeURIComponent(bookingAction.dataset.adminBookingId)}/status`, {
      method: "POST", body: { [bookingAction.dataset.adminBookingKey]: bookingAction.dataset.adminBookingValue },
      busyButton: bookingAction, busyLabel: "Saving…"
    }).then(() => { showToast("Booking updated."); loadAdminBookings(); loadAdminOverview(); })
      .catch((error) => showToast(errorMessage(error, ADMIN_UNAVAILABLE)));
    return;
  }

  const removeStaffBtn = event.target.closest("[data-admin-staff-remove]");
  if (removeStaffBtn) {
    adminApi("/api/admin/staff/remove", {
      method: "POST", body: { email: removeStaffBtn.dataset.adminStaffRemove },
      busyButton: removeStaffBtn, busyLabel: "Removing…"
    }).then(() => { showToast("Staff access removed."); loadAdminStaff(); })
      .catch((error) => showToast(errorMessage(error, ADMIN_UNAVAILABLE)));
    return;
  }
  if (event.target.closest("#adminTransferOpenBtn")) { openAdminTransferModal(); return; }
  if (event.target.closest("#adminTransferBackBtn")) { setAdminTransferStep(1); return; }
  if (event.target.closest("#adminTransferConfirmBtn")) {
    const draft = state.adminTransferDraft || {};
    const button = $("#adminTransferConfirmBtn");
    adminApi("/api/admin/transfers", {
      method: "POST", body: { amount: draft.amount, note: draft.note || "" },
      busyButton: button, busyLabel: "Submitting…"
    }).then((result) => {
      $("#adminTransferResult").innerHTML = `<div class="notice"><b>Request ${escapeHtml(String(result.status || "pending"))}</b><p>${escapeHtml(adminMoney(result.amount))} · ${escapeHtml(result.bankAccount || draft.account || "")} · Available after request: ${escapeHtml(adminMoney(result.availableForTransfer))}</p></div>`;
      setAdminTransferStep(3);
      showToast("Transfer request recorded.");
      loadAdminTransfers();
      loadAdminOverview();
    }).catch((error) => {
      $("#adminTransferMessage").textContent = errorMessage(error, ADMIN_UNAVAILABLE);
    });
    return;
  }
});

$$("#adminRevenueRanges .admin-chip").forEach((chip) => chip.addEventListener("click", () => {
  state.adminRevenueRange = chip.dataset.revenueRange;
  loadAdminRevenue();
}));

$$("#adminWalletTxFilters .admin-chip").forEach((chip) => chip.addEventListener("click", () => {
  state.adminWalletTxFilter = chip.dataset.walletTxFilter;
  loadAdminWallet();
}));

$$("#adminAdFilters .admin-chip").forEach((chip) => chip.addEventListener("click", () => {
  state.adminAdFilter = chip.dataset.adFilter;
  loadAdminMarketplace();
}));

$("#adminRefreshBtn")?.addEventListener("click", async (event) => {
  const btn = event.currentTarget;
  const oldText = btn.textContent;
  btn.disabled = true; btn.textContent = "Refreshing…";
  try {
    await refreshMe();
    if (!state.isAdmin) { showPage("home"); return; }
    await loadAdminTab(state.adminTab || "overview");
    showToast("Dashboard refreshed.");
  } catch (e) {
    showToast("Refresh failed: " + (e?.message || "try again"));
  } finally {
    btn.disabled = false; btn.textContent = oldText || "Refresh";
  }
});

$("#adminStaffRole")?.addEventListener("change", (e) => {
  const role = e.target.value;
  const cb = $("#adminStaffCanFinance");
  if (cb) cb.checked = role === "Finance staff" || role === "Admin";
});

$("#adminStaffForm")?.addEventListener("submit", async (event) => {
  event.preventDefault();
  const btn = event.currentTarget.querySelector('button[type="submit"]');
  const msgEl = $("#adminStaffMessage");
  try {
    const res = await adminApi("/api/admin/staff", {
      method: "POST",
      body: {
        name: $("#adminStaffName").value.trim(),
        email: $("#adminStaffEmail").value.trim(),
        role: $("#adminStaffRole").value,
        canFinance: $("#adminStaffCanFinance").checked
      },
      busyButton: btn, busyLabel: "Saving…"
    });
    setMsg("#adminStaffMessage", (res.message || "Saved.") + " They can now open Admin with their own Gmail.", true);
    showToast("Team member saved.");
    $("#adminStaffEmail").value = ""; $("#adminStaffName").value = "";
    loadAdminStaff();
  } catch (error) {
    const m = errorMessage(error, ADMIN_UNAVAILABLE);
    if (msgEl) { msgEl.textContent = m; msgEl.className = "auth-message error"; }
    showToast(m);
  }
});
$("#adminWalletSearch")?.addEventListener("input", (event) => {
  state.adminWalletSearch = event.target.value.trim();
  clearTimeout(window.__adminWalletTimer);
  window.__adminWalletTimer = setTimeout(loadAdminWallet, 250);
});

$("#adminAdjustmentForm")?.addEventListener("submit", (event) => {
  event.preventDefault();
  const button = event.currentTarget.querySelector('button[type="submit"]');
  adminApi("/api/admin/wallet/adjustments", {
    method: "POST",
    body: {
      email: $("#adminAdjustEmail").value.trim(),
      amount: Number($("#adminAdjustAmount").value),
      reason: $("#adminAdjustReason").value.trim()
    },
    busyButton: button, busyLabel: "Submitting…"
  }).then(() => {
    $("#adminAdjustAmount").value = "";
    $("#adminAdjustReason").value = "";
    showToast("Adjustment request submitted.");
    loadAdminWallet();
  }).catch((error) => showToast(errorMessage(error, ADMIN_UNAVAILABLE)));
});

$("#adminSettingsForm")?.addEventListener("submit", (event) => {
  event.preventDefault();
  const button = event.currentTarget.querySelector('button[type="submit"]');
  adminApi("/api/admin/settings", {
    method: "PUT",
    body: {
      bankAccount: $("#adminBankAccount").value.trim(),
      settlementMode: $("#adminSettlementMode").value,
      schedule: $("#adminSettlementSchedule").value.trim(),
      providerStatus: $("#adminProviderStatusInput").value.trim(),
      carAdFeeFixed: Number($("#adminCarAdFeeFixed").value),
      adRerunFeeFixed: Number($("#adminRerunFeeFixed").value),
      bookingFeePercent: Number($("#adminBookingFeePercent").value)
    },
    busyButton: button, busyLabel: "Saving…"
  }).then(() => { showToast("Settings saved."); loadAdminSettings(); loadAdminTransfers(); loadWallet(); })
    .catch((error) => showToast(errorMessage(error, ADMIN_UNAVAILABLE)));
});

$("#adminTransferForm")?.addEventListener("submit", (event) => {
  event.preventDefault();
  const draft = state.adminTransferDraft || {};
  const amount = Number($("#adminTransferAmount").value);
  if (!Number.isFinite(amount) || amount <= 0) { $("#adminTransferMessage").textContent = "Enter an amount greater than zero."; return; }
  if (amount > Number(draft.available || 0)) { $("#adminTransferMessage").textContent = "Amount exceeds the available balance for transfer."; return; }
  state.adminTransferDraft = { ...draft, amount, note: $("#adminTransferNote").value.trim() };
  $("#adminConfirmAmount").textContent = adminMoney(amount);
  $("#adminConfirmAccount").textContent = draft.account || "Not configured";
  $("#adminConfirmRemaining").textContent = adminMoney(Number(draft.available || 0) - amount);
  $("#adminTransferMessage").textContent = "";
  setAdminTransferStep(2);
});

// ---- Booking / marketplace / seller workflows ----
function moneyRs(n){ const v = Number(n||0); return "Rs. " + (Number.isFinite(v) ? v.toLocaleString(undefined,{maximumFractionDigits:2}) : "0"); }
function setMsg(id, text, ok){ const el=$(id); if(!el) return; el.textContent=text||""; el.className="auth-message " + (ok===true?"success":ok===false?"error":""); }
function listingFeeFor(_category, _price, fees = state.fees){
  return Math.round(Number(fees?.carAdFeeFixed ?? 500) * 100) / 100;
}
function rerunFeeFor(_price, fees = state.fees){
  return Math.round(Number(fees?.adRerunFeeFixed ?? fees?.rerunFeeFixed ?? 500) * 100) / 100;
}
function bookingFeeFor(amount, fees = state.fees){
  const pct = Number(fees?.bookingFeePercent ?? 2);
  return Math.round((Number(amount||0) * pct) / 100 * 100) / 100;
}
function listingFeeLabel(_category, _fees = state.fees){
  return "flat fixed fee";
}
function adCategoryLabel(category){
  return category === "bike" ? "Bike" : category === "part" ? "Car part" : "Car";
}

function readFilesAsDataUrls(input){
  const files = Array.from(input?.files || []).slice(0, 4);
  return Promise.all(files.map(file => new Promise((resolve) => {
    if (!file || !file.type.startsWith("image/")) { resolve(null); return; }
    const reader = new FileReader();
    reader.onload = () => {
      const dataUrl = String(reader.result || "");
      const img = new Image();
      img.onload = () => {
        try {
          const maxDim = 900;
          const scale = Math.min(1, maxDim / Math.max(img.width, img.height));
          const canvas = document.createElement("canvas");
          canvas.width = Math.max(1, Math.round(img.width * scale));
          canvas.height = Math.max(1, Math.round(img.height * scale));
          const ctx = canvas.getContext("2d");
          ctx.drawImage(img, 0, 0, canvas.width, canvas.height);
          resolve(canvas.toDataURL("image/jpeg", 0.78));
        } catch { resolve(dataUrl.length < 1200000 ? dataUrl : null); }
      };
      img.onerror = () => resolve(dataUrl.length < 1200000 ? dataUrl : null);
      img.src = dataUrl;
    };
    reader.onerror = () => resolve(null);
    reader.readAsDataURL(file);
  }))).then(list => list.filter(Boolean));
}

let paymentConfirmResolver = null;
function openPaymentConfirm({ eyebrow="PAYMENT CONFIRMATION", title="Confirm payment", body="", label="Amount", amount=0, meta="", okLabel="Confirm payment", cancelLabel="Cancel" }){
  $("#paymentConfirmEyebrow").textContent = eyebrow;
  $("#paymentConfirmTitle").textContent = title;
  $("#paymentConfirmBody").textContent = body;
  $("#paymentConfirmLabel").textContent = label;
  $("#paymentConfirmAmount").textContent = moneyRs(amount);
  $("#paymentConfirmMeta").innerHTML = meta;
  $("#paymentConfirmOk").textContent = okLabel;
  $("#paymentConfirmCancel").textContent = cancelLabel;
  setMsg("#paymentConfirmMessage", "", null);
  openModal($("#paymentConfirmModal"));
  return new Promise((resolve) => { paymentConfirmResolver = resolve; });
}
function closePaymentConfirm(result, fromHistory){
  closeModal($("#paymentConfirmModal"), { fromHistory: !!fromHistory });
  const fn = paymentConfirmResolver; paymentConfirmResolver = null; if (fn) fn(result);
}
$("#paymentConfirmCancel")?.addEventListener("click", () => closePaymentConfirm(false));
$("#paymentConfirmOk")?.addEventListener("click", () => closePaymentConfirm(true));
function updateListingTypeFields(){
  const category = $("#listingType")?.value || "car";
  const isVehicle = category === "car" || category === "bike";
  $("#listingCarFields")?.classList.toggle("hidden", !isVehicle);
  $("#listingPartFields")?.classList.toggle("hidden", isVehicle);
  const titleInput = $("#listingTitle");
  if (titleInput) titleInput.placeholder = category === "bike" ? "e.g. Honda CG 125 2022" : category === "part" ? "e.g. Brake pads" : "e.g. Honda Civic 2018";
  const modelInput = $("#listingModel");
  if (modelInput) modelInput.placeholder = category === "bike" ? "e.g. CG 125 / CD 70" : "e.g. Civic";
}
function updateListingFeePreview(){
  const category = $("#listingType")?.value || "car";
  const price = Number($("#listingPrice")?.value || 0);
  const fee = listingFeeFor(category, price);
  const label = listingFeeLabel(category);
  const out = $("#listingFeePreview");
  if(out) out.value = `${moneyRs(fee)} (${label})`;
  const notice = $("#listingFeeNotice");
  const rerunFee = Number(state.fees?.adRerunFeeFixed ?? 500);
  if(notice) notice.textContent = `Ad posting fee: ${moneyRs(fee)} flat for Car, Bike and Part. Rerun fee is also ${moneyRs(rerunFee)}. Confirm se pehle aapko payment summary dikhegi.`;
  const summary = $("#listingPaymentSummary");
  if (summary) summary.innerHTML = `<div><b>Listing fee:</b> ${moneyRs(fee)} (flat)</div><div><b>Wallet balance:</b> ${moneyRs(state.wallet?.balance || 0)}</div><div><b>After deduction (if paid from wallet):</b> ${moneyRs(Math.max(0, Number(state.wallet?.balance || 0) - fee))}</div><div class="muted small" style="margin-top:6px">Ad will be <b>Pending Review</b> after payment. Admin approval ke baad hi Browse listings mein public hogi.</div>`;
  updateListingTypeFields();
}
function listingDetailsText(){
  const labels = {
    listingMake:"Make", listingModel:"Model", listingYear:"Year", listingCondition:"Condition",
    listingPlate:"Registration / plate", listingProvince:"Registration province", listingArea:"Registration area",
    listingDefects:"Defects or faults", listingPartCondition:"Condition", listingPartCity:"City",
    listingCompatibility:"Compatibility"
  };
  return Object.entries(labels).map(([id, label]) => {
    const value = ($("#" + id)?.value || "").trim();
    return value ? `${label}: ${value}` : "";
  }).filter(Boolean).join("\n");
}
function updateBookingFeePreview(){
  const amount = Number($("#bookingAmount")?.value || 0);
  const fee = amount > 0 ? bookingFeeFor(amount) : 0;
  const out = $("#bookingFeePreview"); if(out) out.value = amount>0 ? moneyRs(fee) : "";
}
let mechanicsLoadSeq = 0;
async function loadMechanics(preferredId){
  const sel = $("#bookingMechanic"); if(!sel) return;
  const seq = ++mechanicsLoadSeq;
  const prev = preferredId || sel.value || "";
  try {
    const items = await api("/api/mechanics");
    if (seq !== mechanicsLoadSeq) return;
    const list = Array.isArray(items) ? items : [];
    sel.innerHTML = '<option value="">Select a mechanic</option>' + (list.map(m => `<option value="${escapeHtml(m.id)}" data-methods="${escapeHtml((m.paymentMethods||["Cash","JazzCash","Easypaisa","Bank Transfer"]).join(", "))}">${escapeHtml(m.name||"Mechanic")}${m.city?` (${escapeHtml(m.city)})`:""}</option>`).join('') || '<option value="">No approved mechanics available yet</option>');
    if (prev && list.some(m => String(m.id) === String(prev))) {
      sel.value = String(prev);
      sel.dispatchEvent(new Event("change"));
    }
  } catch (e) {
    if (seq !== mechanicsLoadSeq) return;
    sel.innerHTML = '<option value="">Mechanics not available yet</option>';
  }
}
async function loadBookings(){
  const targets = [$("#bookingList"), $("#myBookingsList"), $("#providerBookingList")].filter(Boolean);
  if(!targets.length) return;
  try {
    const items = await api("/api/bookings");
    const list = Array.isArray(items) ? items : [];
    const html = list.length ? list.map(b => {
      const mine = b.customerEmail === (state.user?.email||"");
      const isProvider = b.providerEmail === (state.user?.email||"");
      const status = b.paymentStatus === "paid" ? "confirmed" : (b.acceptanceStatus || "pending");
      const canAccept = isProvider && b.acceptanceStatus === "pending";
      const canReject = isProvider && b.acceptanceStatus === "pending";
      const canPay = mine && b.acceptanceStatus === "accepted" && b.paymentStatus !== "paid";
      const statusClass = b.paymentStatus==="paid"?"good":(b.paymentStatus==="failed"||b.acceptanceStatus==="rejected"?"bad":"warn");
      return `<div class="admin-item">
        <div class="admin-item-head"><div><b>${escapeHtml(b.service||"Service request")}</b><div class="muted small">${escapeHtml(b.customerEmail||"")} → ${escapeHtml(b.providerEmail||"")}</div></div><span class="status ${statusClass}">${escapeHtml(b.paymentStatus === "paid" ? "confirmed / paid" : (b.acceptanceStatus === "accepted" ? "accepted — payment pending" : b.acceptanceStatus || "pending"))}</span></div>
        <div class="admin-item-meta"><span>Repair amount: ${moneyRs(b.amount)}</span><span>AutoAidra fee: ${moneyRs(b.bookingFee)}</span><span>Payment: ${escapeHtml(b.paymentStatus||"pending")}</span></div>
        <div class="notice" style="margin-top:8px">Mechanic repair payment methods: Cash, JazzCash, Easypaisa, Bank Transfer.</div>
        <div class="button-row" style="margin-top:10px">
          ${canAccept?`<button class="btn btn-primary" type="button" data-accept-booking="${escapeHtml(b.id)}">Accept request</button>`:""}${canReject?`<button class="btn btn-soft" type="button" data-reject-booking="${escapeHtml(b.id)}">Reject request</button>`:""}
          ${canPay?`<button class="btn btn-primary" type="button" data-pay-booking="${escapeHtml(b.id)}" data-fee="${escapeHtml(String(b.bookingFee||0))}" data-amount="${escapeHtml(String(b.amount||0))}">Pay fee (${moneyRs(b.bookingFee)})</button>`:""}
          ${mine && b.acceptanceStatus!=="accepted" && b.paymentStatus!=="paid" ? `<span class="muted small">Waiting for mechanic acceptance before fee payment.</span>`:""}
        </div>
      </div>`;
    }).join("") : '<div class="empty-state compact">No bookings yet.</div>';
    targets.forEach(t => t.innerHTML = html);
  } catch (e) {
    targets.forEach(t => t.innerHTML = '<div class="empty-state compact">Bookings are not available yet.</div>');
  }
}
function adStatusInfo(ad){
  const now = Date.now()/1000;
  const expired = !!(ad.expiresAt && ad.expiresAt <= now) || ad.status === "expired";
  if (expired) return { key:"expired", label:"Expired", cls:"bad" };
  if (ad.paymentStatus !== "paid") return { key:"pending", label:"Payment pending", cls:"warn" };
  if (ad.reviewStatus !== "approved") return { key:"pending", label:"Pending review", cls:"warn" };
  return { key:"active", label:"Active", cls:"good" };
}
function renderMyAds(){
  const list = Array.isArray(state.myAds) ? state.myAds : [];
  $("#sellerActiveCount") && ($("#sellerActiveCount").textContent = String(list.filter(a => adStatusInfo(a).key==="active").length));
  $("#sellerPendingCount") && ($("#sellerPendingCount").textContent = String(list.filter(a => adStatusInfo(a).key==="pending").length));
  $("#sellerExpiredCount") && ($("#sellerExpiredCount").textContent = String(list.filter(a => adStatusInfo(a).key==="expired").length));
  const renderInto = (target, filter) => {
    if(!target) return;
    const items = list.filter(a => adStatusInfo(a).key===filter);
    target.innerHTML = items.length ? items.map(ad => {
      const st = adStatusInfo(ad);
      const fee = Number(ad.fee || listingFeeFor(ad.category, ad.listedPrice));
      const rerunFee = rerunFeeFor(ad.listedPrice);
      const statusNote = st.key === "pending"
        ? (ad.paymentStatus !== "paid" ? `Payment pending. Pay ${moneyRs(fee)} to submit this ad.` : "Paid & submitted. Admin approval ke baad yeh Browse listings mein public hogi.")
        : (st.key === "active" ? "Live in public Browse listings." : `Expired. Rerun ke liye ${moneyRs(rerunFee)} fee lagegi.`);
      return `<div class="admin-item">
        <div class="admin-item-head"><div><b>${escapeHtml(ad.title||"Listing")}</b><div class="muted small">${escapeHtml(adCategoryLabel(ad.category))} · ${moneyRs(ad.listedPrice)}</div></div><span class="status ${st.cls}">${st.label}</span></div>
        <div class="admin-item-meta"><span>Listing fee: ${moneyRs(fee)} (fixed)</span><span>Payment: ${escapeHtml(ad.paymentStatus||"pending")}</span><span>Review: ${escapeHtml(ad.reviewStatus||"pending")}</span>${ad.rerunPaid?'<span>Rerun paid</span>':''}</div>
        <div class="notice" style="margin:8px 0 0"><p>${escapeHtml(statusNote)}</p></div>
        <div class="button-row" style="margin-top:10px">
          ${ad.paymentStatus!=="paid" ? `<button class="btn btn-primary" type="button" data-pay-ad="${escapeHtml(ad.id)}" data-fee="${escapeHtml(String(fee))}" data-category="${escapeHtml(ad.category||"car")}" data-title="${escapeHtml(ad.title||'Listing')}">Pay fee (${moneyRs(fee)})</button>` : ""}
          ${st.key==="expired" ? `<button class="btn btn-primary" type="button" data-rerun-ad="${escapeHtml(ad.id)}" data-fee="${escapeHtml(String(rerunFee))}" data-title="${escapeHtml(ad.title||'Listing')}">Rerun Ad (${moneyRs(rerunFee)})</button>` : ""}
          ${ad.paymentStatus==="paid" && ad.reviewStatus==="approved" && st.key==="active" ? `<button class="btn btn-soft" type="button" data-open-ad="${escapeHtml(ad.id)}">Open ad</button>` : ""}
        </div>
      </div>`;
    }).join("") : `<div class="empty-state compact"><h3>No ${filter} ads</h3><p>${filter === "active" ? "Approved live ads yahan dikhen gi." : filter === "pending" ? "Payment/review pending ads yahan dikhen gi." : "Expired ads yahan dikhen gi."}</p></div>`;
  };
  renderInto($("#myAdsList"), state.myAdsTab || "active");
  renderInto($("#sellerAdsList"), state.sellerAdsTab || "active");
}
async function loadMyAds(){
  const targets = [$("#myAdsList"), $("#sellerAdsList")].filter(Boolean);
  if (targets.length) {
    try {
      const items = await api("/api/marketplace/my-ads");
      state.myAds = Array.isArray(items) ? items : [];
      renderMyAds();
    } catch(e) {
      targets.forEach(t => t.innerHTML = '<div class="empty-state compact">Could not load your listings.</div>');
    }
  }
  await loadPublicListings();
}
async function loadPublicListings(){
  const box = $("#marketplaceBrowseList");
  if (!box) return;
  try {
    const items = await api("/api/marketplace/listings");
    state.publicAds = Array.isArray(items) ? items : [];
  } catch { state.publicAds = []; }
  renderPublicListings();
}
function renderPublicListings(){
  const box = $("#marketplaceBrowseList");
  if (!box) return;
  const q = ($("#marketplaceSearch")?.value || "").trim().toLowerCase();
  const filter = $("#marketplaceFilter")?.value || "all";
  const list = (state.publicAds || []).filter(a => {
    if (filter !== "all" && a.category !== filter) return false;
    if (!q) return true;
    return `${a.title} ${a.description} ${a.ownerEmail} ${a.ownerName||""}`.toLowerCase().includes(q);
  });
  box.innerHTML = list.length ? list.map(a => {
    const mine = String(a.ownerEmail || "").toLowerCase() === String(state.user?.email || "").toLowerCase();
    return `<div class="admin-item listing-card" data-open-ad="${escapeHtml(a.id)}" role="button" tabindex="0">
    <div style="display:flex;gap:12px;align-items:flex-start">
      ${a.images && a.images[0] ? `<img src="${escapeHtml(a.images[0])}" alt="" style="width:96px;height:76px;object-fit:cover;border-radius:10px;flex-shrink:0;background:#eef3fb">` : `<div style="width:96px;height:76px;border-radius:10px;background:rgba(7,33,90,.08);display:flex;align-items:center;justify-content:center;font-size:26px;flex-shrink:0">${a.category === "part" ? "🔩" : a.category === "bike" ? "🏍️" : "🚗"}</div>`}
      <div style="flex:1;min-width:0">
        <div class="admin-item-head"><strong>${escapeHtml(a.title)}</strong><b>${moneyRs(a.listedPrice)}</b></div>
        <div class="muted small">${adCategoryLabel(a.category)} · Seller: ${escapeHtml(a.ownerName || a.ownerEmail || "seller")}</div>
        ${a.description ? `<div class="muted small" style="margin-top:6px;white-space:pre-line">${escapeHtml(String(a.description).slice(0, 140))}${String(a.description).length>140?"…":""}</div>` : ""}
        <div class="button-row" style="margin-top:10px">
          <button class="btn btn-primary btn-sm" type="button" data-open-ad="${escapeHtml(a.id)}">View details</button>
          ${!mine && a.ownerEmail ? `<button class="btn btn-soft btn-sm" type="button" data-message-seller="${escapeHtml(a.ownerEmail)}" data-ad-id="${escapeHtml(a.id)}" data-ad-title="${escapeHtml(a.title||'Listing')}">Message Seller</button>` : `<span class="muted small">${mine ? "This is your listing" : ""}</span>`}
        </div>
      </div>
    </div>
  </div>`;}).join("") : `<div class="empty-state compact"><h3>${(q || filter !== "all") ? "No matching listings" : "No listings yet"}</h3><p>${(q || filter !== "all") ? "Search/filter change karke dekhein." : "Abhi koi public listing nahi hai. Seller '+ Sell' se listing add karega. Ad posting flat fee hai aur Admin approval ke baad ad yahan show hogi."}</p></div>`;
}
$("#marketplaceSearch")?.addEventListener("input", renderPublicListings);
$("#marketplaceFilter")?.addEventListener("change", renderPublicListings);
async function loadOrders(){
  const bookingsEl = $("#ordersBookingsList");
  const adsEl = $("#ordersAdsList");
  if (!bookingsEl && !adsEl) return;
  try {
    const items = await api("/api/bookings");
    const list = Array.isArray(items) ? items.filter(b => b.customerEmail === (state.user?.email || "")) : [];
    if (bookingsEl) bookingsEl.innerHTML = list.length ? list.map(b => `<div class="admin-item">
      <div class="admin-item-head"><div><b>${escapeHtml(b.service || "Service request")}</b><div class="muted small">Mechanic: ${escapeHtml(b.providerEmail || "—")}</div></div><span class="status ${b.paymentStatus === "paid" ? "good" : "warn"}">${escapeHtml(b.acceptanceStatus || "pending")}</span></div>
      <div class="admin-item-meta"><span>Amount: ${moneyRs(b.amount)}</span><span>Booking fee: ${moneyRs(b.bookingFee)}</span><span>Payment: ${escapeHtml(b.paymentStatus || "pending")}</span></div>
    </div>`).join("") : '<div class="empty-state compact">No service orders yet.</div>';
  } catch { if (bookingsEl) bookingsEl.innerHTML = '<div class="empty-state compact">Service orders are not available yet.</div>'; }
  try {
    const items = await api("/api/marketplace/my-ads");
    const list = Array.isArray(items) ? items : [];
    if (adsEl) adsEl.innerHTML = list.length ? list.map(ad => {
      const st = adStatusInfo(ad);
      return `<div class="admin-item">
        <div class="admin-item-head"><div><b>${escapeHtml(ad.title || "Listing")}</b><div class="muted small">${escapeHtml(adCategoryLabel(ad.category))} · ${moneyRs(ad.listedPrice)}</div></div><span class="status ${st.cls}">${st.label}</span></div>
        <div class="admin-item-meta"><span>Listing fee: ${moneyRs(ad.fee)}</span><span>Payment: ${escapeHtml(ad.paymentStatus || "pending")}</span></div>
      </div>`;
    }).join("") : '<div class="empty-state compact">No marketplace listings yet.</div>';
  } catch { if (adsEl) adsEl.innerHTML = '<div class="empty-state compact">Marketplace listings are not available yet.</div>'; }
}

const RENTAL_SAVE_ERROR = "Could not save rental booking in this demo.";
async function loadRentals(){
  const carsEl = $("#regularCarsList");
  const packagesEl = $("#baraatPackagesList");
  const carSel = $("#rentalCarSelect");
  const pkgSel = $("#baraatPackageSelect");
  const rentalsEl = $("#myRentalsList");
  if (!carsEl && !packagesEl && !rentalsEl) return;
  let cars = [], packages = [];
  try {
    const data = await api("/api/rentals/vehicles");
    cars = Array.isArray(data) ? data : (Array.isArray(data?.vehicles) ? data.vehicles : []);
    if (carsEl) carsEl.innerHTML = cars.length ? cars.map(v => {
      const mine = String(v.ownerEmail||"").toLowerCase() === String(state.user?.email||"").toLowerCase();
      return `<div class="admin-item">
      <div class="admin-item-head"><div><b>${escapeHtml(v.title || v.name || "Rental car")}</b><div class="muted small">${escapeHtml([v.city, v.seats].filter(Boolean).join(" · ") || "Rental car")}</div></div><span class="status ${v.available === false ? "cancelled" : "success"}">${v.available === false ? "Unavailable" : "Available"}</span></div>
      <div class="admin-item-meta"><span>${v.dailyRate != null ? "Daily rate: " + moneyRs(v.dailyRate) : "Rate on request"}</span>${v.ownerName ? `<span>Provider: ${escapeHtml(v.ownerName)}</span>` : ""}</div>
      ${mine ? `<div class="button-row" style="margin-top:8px"><button class="btn btn-soft btn-sm" type="button" data-delete-rental-car="${escapeHtml(v.id)}">Remove</button></div>` : ""}
    </div>`; }).join("") : '<div class="empty-state compact"><h3>No rental cars yet</h3><p>Rental provider apni car “Add your rental car” form se add kare.</p></div>';
    if (carSel) carSel.innerHTML = '<option value="">Select a car</option>' + cars.filter(v => v.available !== false && v.id != null).map(v => `<option value="${escapeHtml(v.id)}" data-rate="${escapeHtml(v.dailyRate || 0)}">${escapeHtml(v.title || v.name || "Rental car")}${v.dailyRate != null ? " — " + moneyRs(v.dailyRate) + "/day" : ""}</option>`).join("");
  } catch { if (carsEl) carsEl.innerHTML = '<div class="empty-state compact">No rental cars available.</div>'; if (carSel) carSel.innerHTML = '<option value="">No cars added yet</option>'; }
  try {
    const data = await api("/api/rentals/packages");
    packages = Array.isArray(data) ? data : (Array.isArray(data?.packages) ? data.packages : []);
    if (packagesEl) packagesEl.innerHTML = packages.length ? packages.map(p => {
      const mine = String(p.ownerEmail||"").toLowerCase() === String(state.user?.email||"").toLowerCase();
      return `<div class="admin-item">
      <div class="admin-item-head"><div><b>${escapeHtml(p.title || p.name || "Baraat package")}</b><div class="muted small">${escapeHtml(p.description || "Wedding / Baraat rental package")}</div></div><span class="status ${p.available === false ? "cancelled" : "success"}">${p.available === false ? "Unavailable" : "Available"}</span></div>
      <div class="admin-item-meta"><span>${p.price != null ? "Package: " + moneyRs(p.price) : "Quote on request"}</span>${p.duration ? `<span>Duration: ${escapeHtml(p.duration)}</span>` : ""}${p.ownerName ? `<span>Provider: ${escapeHtml(p.ownerName)}</span>` : ""}</div>
      ${mine ? `<div class="button-row" style="margin-top:8px"><button class="btn btn-soft btn-sm" type="button" data-delete-rental-package="${escapeHtml(p.id)}">Remove</button></div>` : ""}
    </div>`; }).join("") : '<div class="empty-state compact"><h3>No Baraat packages yet</h3><p>Rental provider apna package khud create kare.</p></div>';
    if (pkgSel) pkgSel.innerHTML = '<option value="">Select a package</option>' + packages.filter(p => p.available !== false && p.id != null).map(p => `<option value="${escapeHtml(p.id)}">${escapeHtml(p.title || p.name || "Baraat package")}${p.price != null ? " — " + moneyRs(p.price) : ""}</option>`).join("");
  } catch { if (packagesEl) packagesEl.innerHTML = '<div class="empty-state compact">No Baraat packages available.</div>'; if (pkgSel) pkgSel.innerHTML = '<option value="">No packages added yet</option>'; }
  try {
    const data = await api("/api/rentals/bookings");
    const list = Array.isArray(data) ? data : (Array.isArray(data?.bookings) ? data.bookings : []);
    if (rentalsEl) rentalsEl.innerHTML = list.length ? list.map(b => `<div class="admin-item">
      <div class="admin-item-head"><div><b>${escapeHtml(b.title || b.packageName || b.carId || "Rental booking")}</b><div class="muted small">${escapeHtml([b.pickupDate, b.returnDate || b.eventDate].filter(Boolean).join(" → "))}</div></div><span class="status ${b.status === "confirmed" ? "success" : "pending"}">${escapeHtml(b.status || "pending")}</span></div>
      <div class="admin-item-meta"><span>Duration: ${escapeHtml(b.duration || "—")} ${b.type === "baraat" ? "" : "day(s)"}</span><span>Price: ${moneyRs(b.price || b.total)}</span><span>Payment: ${escapeHtml(b.paymentStatus || "pending")}</span></div>
    </div>`).join("") : '<div class="empty-state compact">No rental bookings yet.</div>';
  } catch { if (rentalsEl) rentalsEl.innerHTML = '<div class="empty-state compact">No rental bookings yet.</div>'; }
}
function updateRentalPricePreview(){
  const pickup = $("#rentalPickupDate")?.value;
  const ret = $("#rentalReturnDate")?.value;
  const rate = Number($("#rentalCarSelect")?.selectedOptions?.[0]?.dataset?.rate || 0);
  let days = 0;
  if (pickup && ret) days = Math.max(0, Math.round((new Date(ret) - new Date(pickup)) / 86400000));
  if ($("#rentalDuration")) $("#rentalDuration").value = days > 0 ? String(days) : "";
  if ($("#rentalPricePreview")) $("#rentalPricePreview").value = days > 0 && rate > 0 ? moneyRs(days * rate) : "";
}
$$("[data-rental-tab]").forEach((tab) => tab.addEventListener("click", () => {
  $$("[data-rental-tab]").forEach(b => b.classList.toggle("active", b === tab));
  $("#rental-panel-regular")?.classList.toggle("hidden", tab.dataset.rentalTab !== "regular");
  $("#rental-panel-baraat")?.classList.toggle("hidden", tab.dataset.rentalTab !== "baraat");
}));
$("#rentalCarSelect")?.addEventListener("change", updateRentalPricePreview);
$("#rentalPickupDate")?.addEventListener("change", updateRentalPricePreview);
$("#rentalReturnDate")?.addEventListener("change", updateRentalPricePreview);
$("#refreshRentalsBtn")?.addEventListener("click", loadRentals);
$("#rentalCarForm")?.addEventListener("submit", async (event) => {
  event.preventDefault();
  const form = event.currentTarget;
  const btn = form.querySelector('[type="submit"]');
  try {
    await api("/api/rentals/vehicles", { method:"POST", body:{
      title: $("#rentalCarTitle")?.value.trim(), dailyRate: Number($("#rentalCarRate")?.value || 0),
      city: $("#rentalCarCity")?.value.trim(), seats: $("#rentalCarSeats")?.value.trim()
    }, busyButton: btn, busyLabel:"Saving…" });
    form.reset();
    setMsg("#rentalCarMessage", "Rental car added. Ab customers isay select kar sakte hain.", true);
    await loadRentals();
  } catch (e) { setMsg("#rentalCarMessage", errorMessage(e, "Could not save rental car."), false); }
});
$("#baraatPackageForm")?.addEventListener("submit", async (event) => {
  event.preventDefault();
  const form = event.currentTarget;
  const btn = form.querySelector('[type="submit"]');
  try {
    await api("/api/rentals/packages", { method:"POST", body:{
      title: $("#baraatPackageTitle")?.value.trim(), price: Number($("#baraatPackagePrice")?.value || 0),
      duration: $("#baraatPackageDuration")?.value.trim(), description: $("#baraatPackageDescription")?.value.trim()
    }, busyButton: btn, busyLabel:"Saving…" });
    form.reset();
    setMsg("#baraatPackageMessage", "Baraat package saved. Ab customers request bhej sakte hain.", true);
    await loadRentals();
  } catch (e) { setMsg("#baraatPackageMessage", errorMessage(e, "Could not save Baraat package."), false); }
});
$("#regularRentalForm")?.addEventListener("submit", async (event) => {
  event.preventDefault();
  const carId = $("#rentalCarSelect").value;
  const pickup = $("#rentalPickupDate").value;
  const ret = $("#rentalReturnDate").value;
  if (!carId || !pickup || !ret || new Date(ret) <= new Date(pickup)) { setMsg("#regularRentalMessage", "Select a car and valid pickup/return dates.", false); return; }
  try {
    const res = await api("/api/rentals/bookings", { method:"POST", body:{ carId, pickupDate: pickup, returnDate: ret, duration: Number($("#rentalDuration").value || 0) }, busyButton: event.currentTarget.querySelector('[type="submit"]'), busyLabel:"Submitting…" });
    setMsg("#regularRentalMessage", res?.message || "Rental request submitted.", true);
    await loadRentals();
  } catch (e) { setMsg("#regularRentalMessage", errorMessage(e, RENTAL_SAVE_ERROR), false); }
});
$("#baraatRentalForm")?.addEventListener("submit", async (event) => {
  event.preventDefault();
  const packageId = $("#baraatPackageSelect").value;
  const eventDate = $("#baraatEventDate").value;
  if (!packageId || !eventDate) { setMsg("#baraatRentalMessage", "Select a package and event date.", false); return; }
  try {
    const res = await api("/api/rentals/bookings", { method:"POST", body:{ type: "baraat", packageId, eventDate, location: $("#baraatLocation").value.trim() }, busyButton: event.currentTarget.querySelector('[type="submit"]'), busyLabel:"Submitting…" });
    setMsg("#baraatRentalMessage", res?.message || "Baraat package request submitted.", true);
    await loadRentals();
  } catch (e) { setMsg("#baraatRentalMessage", errorMessage(e, RENTAL_SAVE_ERROR), false); }
});

async function promptAddMoney(msg){
  const go = await openPaymentConfirm({
    eyebrow: "AUTOAIDRA WALLET",
    title: "Insufficient balance",
    body: msg || "Your wallet balance is not enough for this payment.",
    label: "Current balance",
    amount: state.wallet?.balance || 0,
    meta: "Add money to your wallet, then retry the payment.",
    okLabel: "Open Add Money",
    cancelLabel: "Not now"
  });
  if (go) { showPage("wallet"); setTimeout(()=>$("#topupAmount")?.focus(),150); }
}

$("#bookingAmount")?.addEventListener("input", updateBookingFeePreview);
$("#bookingMechanic")?.addEventListener("change", () => {
  const opt = $("#bookingMechanic")?.selectedOptions?.[0];
  const methods = opt?.dataset?.methods || "Cash, JazzCash, Easypaisa, Bank Transfer";
  const info = $("#bookingMechanicInfo");
  if(info) info.textContent = opt?.value ? `Repair payment methods accepted by this mechanic: ${methods}. AutoAidra booking fee (2%) is deducted from your wallet after acceptance and confirmation.` : "Choose a mechanic to see available repair payment methods (Cash, JazzCash, Easypaisa, Bank Transfer).";
});
$("#bookingForm")?.addEventListener("submit", async (event) => {
  event.preventDefault();
  const form = event.currentTarget;
  const mechanicId = $("#bookingMechanic")?.value;
  const problem = $("#bookingProblem")?.value.trim();
  const amount = Number($("#bookingAmount")?.value || 0);
  if(!mechanicId){ setMsg("#bookingMessage","Select a mechanic.",false); return; }
  if(!problem){ setMsg("#bookingMessage","Describe the vehicle problem.",false); return; }
  const fee = bookingFeeFor(amount);
  const confirmed = await openPaymentConfirm({
    eyebrow: "MECHANIC BOOKING",
    title: "Send booking request",
    body: "Your request will be sent to the mechanic. The 2% AutoAidra booking fee is shown now, but it will be deducted only after the mechanic accepts and you confirm payment.",
    label: "2% AutoAidra booking fee",
    amount: fee,
    meta: `Estimated booking amount: ${moneyRs(amount || 0)}. You will confirm fee payment after mechanic acceptance.`,
    okLabel: "Send booking request",
    cancelLabel: "Cancel"
  });
  if (!confirmed) { setMsg("#bookingMessage","Booking request cancelled.", false); showToast("Request cancelled."); return; }
  try {
    await api("/api/bookings", { method:"POST", body:{ mechanicId, problem, amount }, busyButton: form.querySelector('[type="submit"]'), busyLabel:"Sending…" });
    setMsg("#bookingMessage","Booking request sent. After the mechanic accepts, pay the 2% fee to confirm.",true);
    showToast("Booking request sent.");
    $("#bookingProblem").value=""; $("#bookingAmount").value=""; $("#bookingFeePreview").value="";
    await loadBookings();
  } catch(e) { const msg=errorMessage(e,"Could not send booking request."); setMsg("#bookingMessage",msg,false); showToast(msg); }
});
$("#refreshBookingsBtn")?.addEventListener("click", loadBookings);
$("#refreshBookingsBtn2")?.addEventListener("click", loadBookings);

$("#listingType")?.addEventListener("change", updateListingFeePreview);
$("#listingPrice")?.addEventListener("input", updateListingFeePreview);
$("#refreshMyAdsBtn")?.addEventListener("click", loadMyAds);
$("#refreshPublicListingsBtn")?.addEventListener("click", loadPublicListings);
$("#refreshOrdersBtn")?.addEventListener("click", loadOrders);
function openListingModal(){
  if (!state.user) { showToast("Please sign in first."); startAuth("login"); return; }
  closeMobileMenu();
  updateListingFeePreview();
  openModal($("#listingModal"));
  setTimeout(()=>$("#listingTitle")?.focus(),150);
}
$("#openListing")?.addEventListener("click", openListingModal);
$("#openListingSecondary")?.addEventListener("click", openListingModal);
$("#sellerNewListingBtn")?.addEventListener("click", () => { showPage("marketplace"); openListingModal(); });
$("#adDetailBackBtn")?.addEventListener("click", () => goBackPage());

function setMarketplaceBanner(text, ok) {
  ["#marketplaceStatusBanner", "#sellerStatusBanner"].forEach((sel) => {
    const b = $(sel);
    if (!b) return;
    b.textContent = text || "";
    b.className = sel === "#sellerStatusBanner" ? ("notice " + (ok ? "success" : "error")) : ("auth-message " + (ok ? "success" : "error"));
    b.style.display = text ? "" : "none";
  });
}

$("#listingForm")?.addEventListener("submit", async (event) => {
  event.preventDefault();
  const form = event.currentTarget;
  const category = $("#listingType")?.value || "car";
  const title = $("#listingTitle")?.value.trim();
  const description = $("#listingDescription")?.value.trim();
  const price = Number($("#listingPrice")?.value || 0);
  if(!title){ setMsg("#listingMessage","Enter a title.",false); return; }
  if(!price || price <= 0){ setMsg("#listingMessage","Enter a valid price.",false); return; }
  await loadWallet();
  const fee = listingFeeFor(category, price);
  const balance = Number(state.wallet?.balance || 0);
  const details = listingDetailsText();
  const fullDescription = [description, details].filter(Boolean).join("\n\n");
  const images = await readFilesAsDataUrls($("#listingImages"));
  setMsg("#listingMessage", "", true);
  const confirmed = await openPaymentConfirm({
    eyebrow: "MARKETPLACE LISTING",
    title: "Confirm listing fee payment",
    body: `Flat ad posting fee apply hogi (fixed amount, koi percentage nahi). ${images.length ? images.length + " photo(s) is ad mein shamil hain." : "Is ad mein photo nahi hai."}`,
    label: `${adCategoryLabel(category)} ad fee (flat)`,
    amount: fee,
    meta: `<div>Listing: <b>${escapeHtml(title)}</b> (${adCategoryLabel(category)})</div><div>Ad price: ${moneyRs(price)}</div><div style="margin-top:6px">Wallet balance (before): <b>${moneyRs(balance)}</b></div><div>Fee deduction: <b>− ${moneyRs(fee)}</b></div><div>Balance after deduction: <b>${moneyRs(Math.max(0, balance - fee))}</b></div><div style="margin-top:6px">Next status: <b>Pending Admin review</b> (Admin approve karne par Browse mein live)</div>${balance < fee ? "<br><b>Insufficient balance — pehle Add Money karein.</b>" : ""}`,
    okLabel: balance < fee ? "Add Money" : `Confirm & Pay ${moneyRs(fee)}`,
    cancelLabel: "Cancel"
  });
  if (!confirmed) {
    setMarketplaceBanner("Listing payment cancelled. Koi amount deduct nahi hua.", false);
    showToast("Payment cancelled.");
    return;
  }
  if (balance < fee) {
    closeModal($("#listingModal"));
    setMarketplaceBanner(`Insufficient wallet balance: fee ${moneyRs(fee)} hai, balance ${moneyRs(balance)}. Add Money se wallet top-up karein.`, false);
    showPage("wallet");
    setTimeout(() => $("#topupAmount")?.focus(), 150);
    return;
  }
  const submitBtn = form.querySelector('[type="submit"]');
  try {
    const created = await api("/api/marketplace/ads", { method:"POST", body:{ category, title, description: fullDescription, price, details, images }, busyButton: submitBtn, busyLabel:"Saving…" });
    const paid = await api(`/api/marketplace/ads/${encodeURIComponent(created.id)}/pay`, { method:"POST", busyButton: submitBtn, busyLabel:"Paying…" });
    closeModal($("#listingModal"));
    form.reset();
    updateListingFeePreview();
    state.myAdsTab = "pending";
    state.sellerAdsTab = "pending";
    $$("[data-myads-tab]").forEach(b => b.classList.toggle("active", b.dataset.myadsTab === "pending"));
    $$("[data-seller-tab]").forEach(b => b.classList.toggle("active", b.dataset.sellerTab === "pending"));
    await loadWallet();
    await loadMyAds();
    await loadPublicListings();
    const okText = `${moneyRs(fee)} listing fee wallet se deduct hui (new balance: ${moneyRs(state.wallet?.balance || 0)}). Aapki ad My ads → Pending mein save ho gayi hai. Admin approve karte hi Browse listings mein live ho jayegi.`;
    setMsg("#listingMessage", okText, true);
    setMarketplaceBanner(okText, true);
    showToast(`Ad submitted! ${moneyRs(fee)} paid — Pending Admin approval.`);
  } catch(e) {
    const msg = errorMessage(e, "Could not create listing.");
    if (/insufficient|balance/i.test(msg) || e.code === "INSUFFICIENT_BALANCE") {
      closeModal($("#listingModal"));
      setMarketplaceBanner(msg, false);
      promptAddMoney(msg);
    } else {
      setMsg("#listingMessage", msg, false);
      setMarketplaceBanner(msg, false);
      showToast(msg);
    }
    await loadMyAds(); await loadWallet();
  }
});

document.addEventListener("click", async (event) => {
  const acceptBtn = event.target.closest("[data-accept-booking]");
  if (acceptBtn) {
    try { await api(`/api/bookings/${encodeURIComponent(acceptBtn.dataset.acceptBooking)}/accept`, { method:"POST", busyButton: acceptBtn, busyLabel:"Accepting…" }); showToast("Booking accepted."); await loadBookings(); }
    catch(e){ showToast(errorMessage(e,"Could not accept booking.")); }
    return;
  }
  const rejectBtn = event.target.closest("[data-reject-booking]");
  if (rejectBtn) {
    try { await api(`/api/bookings/${encodeURIComponent(rejectBtn.dataset.rejectBooking)}/reject`, { method:"POST", busyButton: rejectBtn, busyLabel:"Rejecting…" }); showToast("Booking request rejected."); await loadBookings(); }
    catch(e){ showToast(errorMessage(e,"Could not reject booking.")); }
    return;
  }
  const payBtn = event.target.closest("[data-pay-booking]");
  if (payBtn) {
    await loadWallet();
    const fee = Number(payBtn.dataset.fee||0);
    const repairAmount = Number(payBtn.dataset.amount || 0);
    const bal = Number(state.wallet?.balance || 0);
    const pct = Number(state.fees?.bookingFeePercent ?? 2);
    const confirmed = await openPaymentConfirm({
      eyebrow: "MECHANIC BOOKING",
      title: "Confirm booking fee payment",
      body: `Mechanic aapki request accept kar chuka hai. Confirm karne par ${pct}% AutoAidra booking fee aapke wallet se deduct hogi; iske baad booking confirmed hogi.`,
      label: `AutoAidra booking fee (${pct}%)`,
      amount: fee,
      meta: `<div>Estimated repair amount: <b>${moneyRs(repairAmount)}</b></div><div>Wallet balance (before): <b>${moneyRs(bal)}</b></div><div>Fee deduction: <b>− ${moneyRs(fee)}</b></div><div>Balance after deduction: <b>${moneyRs(Math.max(0, bal - fee))}</b></div><div class="muted small" style="margin-top:6px">Repair ka baqi payment (${moneyRs(repairAmount)}) mechanic ko unke accepted methods (Cash, EasyPaisa, JazzCash, Bank Transfer) se hota hai — wallet se sirf booking fee deduct hoti hai.</div>${bal < fee ? "<br><b>Insufficient balance — Add Money par click karein.</b>" : ""}`,
      okLabel: bal < fee ? "Add Money" : `Confirm & Pay ${moneyRs(fee)} fee`,
      cancelLabel: "Cancel"
    });
    if (!confirmed) { showToast("Payment cancelled. Koi amount deduct nahi hua."); return; }
    if (bal < fee) { showPage("wallet"); setTimeout(() => $("#topupAmount")?.focus(), 150); return; }
    try {
      const res = await api(`/api/bookings/${encodeURIComponent(payBtn.dataset.payBooking)}/pay-fee`, { method:"POST", busyButton: payBtn, busyLabel:"Paying…" });
      showToast(res?.message || "Booking confirmed. Payment successful.");
      await loadWallet(); await loadBookings();
    } catch(e) {
      const msg = errorMessage(e,"Payment failed.");
      if (/insufficient/i.test(msg) || e.code === "INSUFFICIENT_BALANCE") promptAddMoney(msg); else showToast(msg);
      await loadWallet(); await loadBookings();
    }
    return;
  }
  const payAd = event.target.closest("[data-pay-ad]");
  if (payAd) {
    await loadWallet();
    const fee = Number(payAd.dataset.fee||0);
    const bal = Number(state.wallet?.balance || 0);
    const cat = payAd.dataset.category || "car";
    const confirmed = await openPaymentConfirm({
      eyebrow: "MARKETPLACE LISTING",
      title: "Confirm listing payment",
      body: `"${payAd.dataset.title || "this ad"}" ke liye flat ad fee pay karein. Payment ke baad ad Pending Admin review mein jayegi — Admin approve karne par hi Browse mein live hogi.`,
      label: `${adCategoryLabel(cat)} ad fee (flat)`,
      amount: fee,
      meta: `<div>Wallet balance (before): <b>${moneyRs(bal)}</b></div><div>Fee deduction: <b>− ${moneyRs(fee)}</b></div><div>Balance after deduction: <b>${moneyRs(Math.max(0, bal - fee))}</b></div><div style="margin-top:6px">Next status: <b>Pending Admin review</b></div>${bal < fee ? "<br><b>Insufficient balance — Add Money par click karein.</b>" : ""}`,
      okLabel: bal < fee ? "Add Money" : `Confirm & Pay ${moneyRs(fee)}`,
      cancelLabel: "Cancel"
    });
    if (!confirmed) { showToast("Payment cancelled. Koi amount deduct nahi hua."); return; }
    if (bal < fee) { showPage("wallet"); setTimeout(() => $("#topupAmount")?.focus(), 150); return; }
    try {
      const res = await api(`/api/marketplace/ads/${encodeURIComponent(payAd.dataset.payAd)}/pay`, { method:"POST", busyButton: payAd, busyLabel:"Paying…" });
      showToast(res?.message || "Payment successful."); setMsg("#listingMessage", res?.message || "Payment successful.", true);
      await loadWallet(); await loadMyAds();
    } catch(e) { const msg=errorMessage(e,"Payment failed."); if (/insufficient/i.test(msg) || e.code === "INSUFFICIENT_BALANCE") promptAddMoney(msg); else showToast(msg); await loadWallet(); await loadMyAds(); }
    return;
  }
  const rerun = event.target.closest("[data-rerun-ad]");
  if (rerun) {
    const fee = Number(rerun.dataset.fee||0);
    const confirmed = await openPaymentConfirm({
      eyebrow: "AD RERUN",
      title: "Confirm rerun payment",
      body: "This expired ad will become active again after you confirm this demo wallet payment.",
      label: `Rerun fee (${moneyRs(fee)} fixed)`,
      amount: fee,
      meta: `Wallet balance: ${moneyRs(state.wallet?.balance || 0)}${Number(state.wallet?.balance || 0) < fee ? "<br><b>Insufficient balance. Add money before confirming.</b>" : ""}`,
      okLabel: Number(state.wallet?.balance || 0) < fee ? "Add Money" : "Confirm and rerun",
      cancelLabel: "Cancel"
    });
    if (!confirmed) { showToast("Payment cancelled."); return; }
    if (Number(state.wallet?.balance || 0) < fee) { promptAddMoney(`Rerun fee is ${moneyRs(fee)} but your wallet balance is ${moneyRs(state.wallet?.balance || 0)}.`); return; }
    try {
      const res = await api(`/api/marketplace/ads/${encodeURIComponent(rerun.dataset.rerunAd)}/rerun`, { method:"POST", busyButton: rerun, busyLabel:"Paying…" });
      showToast(res?.message || "Ad rerun paid. Payment successful."); await loadWallet(); await loadMyAds();
    } catch(e) {
      const msg = errorMessage(e,"Could not rerun ad.");
      if (/insufficient/i.test(msg) || e.code === "INSUFFICIENT_BALANCE") promptAddMoney(msg); else showToast(msg);
      await loadWallet(); await loadMyAds();
    }
    return;
  }
  const myTab = event.target.closest("[data-myads-tab]");
  if (myTab) { state.myAdsTab = myTab.dataset.myadsTab; $$("#page-marketplace [data-myads-tab]").forEach(b=>b.classList.toggle("active", b===myTab)); renderMyAds(); }
  const sellerTab = event.target.closest("[data-seller-tab]");
  if (sellerTab) { state.sellerAdsTab = sellerTab.dataset.sellerTab; $$("#page-seller [data-seller-tab]").forEach(b=>b.classList.toggle("active", b===sellerTab)); renderMyAds(); }
});

applyTheme(storageGet("theme", "light"));
applyLanguage(storageGet("language", "en"));
loadLocalProfile();
setMinimumDate();
renderServiceCatalog();
renderVehicles();
renderWallet();
renderProviders();
updateListingFeePreview();

// Inject a visible Back button + Home shortcut at the top of every page (except Home)
(function injectPageBackBars() {
  $$("section.page").forEach((sec) => {
    if (sec.id === "page-home" || sec.querySelector(".page-back-bar")) return;
    const bar = document.createElement("div");
    bar.className = "page-back-bar";
    bar.innerHTML = '<button type="button" class="page-back-btn" data-back-page="1"><svg class="icon" viewBox="0 0 24 24" style="width:16px;height:16px" aria-hidden="true"><path d="M19 12H5"/><path d="m12 19-7-7 7-7"/></svg><span>Back</span></button><button type="button" class="page-home-link" data-page="home">Home</button>';
    sec.insertBefore(bar, sec.firstChild);
  });
})();

initSession();

$("#authAccountTypeBack")?.addEventListener("click", async () => {
  try { await api("/api/auth/sign-out", { method: "POST" }); } catch {}
  state.user = null;
  state.isAdmin = false;
  startAuth("login");
});
