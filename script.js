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
  mybookings: "My Bookings", myrentals: "My Rentals", orders: "My Orders", wallet: "Wallet",
  profile: "My Profile", provider: "Service Provider", seller: "Seller Dashboard",
  admin: "Admin Dashboard"
};

const translations = {
  en: {
    "page.home": "Home", "page.services": "Services", "page.booking": "Book a Service",
    "page.emergency": "Emergency Assistance", "page.assistant": "AI Assistant",
    "page.marketplace": "Buy & Sell", "page.rentals": "Rent a Car", "page.messages": "Messages",
    "page.mybookings": "My Bookings", "page.myrentals": "My Rentals", "page.orders": "My Orders",
    "page.wallet": "Wallet", "page.profile": "My Profile", "page.provider": "Service Provider",
    "page.seller": "Seller Dashboard", "page.admin": "Admin Dashboard",
    "home.subtitle": "Your vehicle care starts here",
    "home.title": "What does your vehicle need today?",
    "home.titleSub": "Verified workshops, mobile mechanics and roadside help — all in one place.",
    "home.emergency": "Emergency Assistance",
    "home.emergencySub": "Stuck on the road? Get help fast",
    "home.assistant": "Describe a problem, get instant guidance",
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
    "page.marketplace": "خرید و فروخت", "page.rentals": "کار کرایہ", "page.messages": "پیغامات",
    "page.mybookings": "میری بکنگ", "page.myrentals": "میرے کرائے", "page.orders": "میرے آرڈرز",
    "page.wallet": "والٹ", "page.profile": "میری پروفائل", "page.provider": "سروس فراہم کنندہ",
    "page.seller": "سیلر ڈیش بورڈ", "page.admin": "ایڈمن ڈیش بورڈ",
    "home.subtitle": "آپ کی گاڑی کی دیکھ بھال یہاں سے شروع کریں",
    "home.title": "آج آپ کی گاڑی کو کیا چاہیے؟",
    "home.titleSub": "تصدیق شدہ ورکشاپس، موبائل میکینک اور سڑک کنارے مدد — سب ایک جگہ۔",
    "home.emergency": "ہنگامی امداد",
    "home.emergencySub": "سڑک پر پھنس گئے؟ فوری مدد حاصل کریں",
    "home.assistant": "مسئلہ بیان کریں، فوری رہنمائی پائیں",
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
  fees: { carAdFeeFixed: 500, partAdFeePercent: 3, rerunFeePercent: 3, bookingFeePercent: 2 },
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
  } catch {
    // Preferences remain session-only if storage is unavailable.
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

function notAvailable(feature) {
  showToast((feature || "This feature") + " is not available in this demo.");
}

function formatMoney(value) {
  return Number(value || 0).toLocaleString("en-PK", { minimumFractionDigits: 2, maximumFractionDigits: 2 });
}

function showPage(name) {
  if (name === "admin" && !state.isAdmin) {
    showPage("profile");
    return;
  }
  const target = $("#page-" + name);
  if (!target) return;
  pages.forEach((page) => page.classList.remove("active"));
  target.classList.add("active");
  $$(".bottom-nav-item").forEach((button) => {
    button.classList.toggle("active", button.dataset.page === name);
  });
  if (sectionName) sectionName.textContent = t("page." + name) || pageNames[name] || name;
  window.scrollTo({ top: 0, behavior: "smooth" });
  if (name === "admin") loadAdminTab(state.adminTab);
  if (name === "orders") loadOrders();
  if (name === "rentals") loadRentals();
  if (name === "messages") renderMessages();
  if (name === "home" || name === "services") loadProviders();
  if (name === "marketplace") { loadMyAds(); loadPublicListings(); }
  if (name === "seller") loadMyAds();
  if (name === "booking") { loadMechanics(); loadBookings(); }
  if (name === "provider") { loadBookings(); if (state.isAdmin) loadAdminApplications(); }
  if (name === "wallet") loadWallet();
}

document.addEventListener("click", (event) => {
  const pageButton = event.target.closest("[data-page]");
  if (!pageButton) return;
  event.preventDefault();
  const targetPage = pageButton.dataset.page;
  if (targetPage === "booking" && pageButton.dataset.service) state.currentService = pageButton.dataset.service;
  showPage(targetPage);
});

function openModal(modal) {
  if (!modal) return;
  modal.classList.remove("hidden");
  modal.setAttribute("aria-hidden", "false");
}

function closeModal(modal) {
  if (!modal) return;
  modal.classList.add("hidden");
  modal.setAttribute("aria-hidden", "true");
}

function closeAllModals() {
  $$(".modal").forEach(closeModal);
}

function authStep(name) {
  if (!authScreen) return;
  authScreen.hidden = false;
  $$(".auth-step", authScreen).forEach((step) => { step.hidden = true; });
  const target = $("#auth" + name + "Step");
  if (target) target.hidden = false;
  setAuthMessage("");
}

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
      return `<button class="catalog-item" type="button" data-service="${escapeHtml(item)}" data-category="${escapeHtml(category.key)}" data-description="${escapeHtml(text)}">${escapeHtml(text)}</button>`;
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
    const text = `${card.dataset.description || ""} ${card.textContent || ""}`.toLowerCase();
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
  if (languageToggle) languageToggle.textContent = state.language === "en" ? "English" : "اردو";
  const heroLang = $("#heroLangToggle");
  if (heroLang) heroLang.textContent = state.language === "en" ? "اردو" : "English";
  const select = $("#languageSelect");
  if (select) select.value = state.language;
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
  $("#adminCapability")?.classList.toggle("hidden", !state.isAdmin);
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
  fillVehicleSelect($("#aiVehicleSelect"), "Select a saved vehicle");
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
    list.innerHTML = '<div class="empty-state compact"><h3>No transactions yet</h3><p>Confirmed wallet transactions will appear here.</p></div>';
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
    meta.textContent = `${date} · ${item.status || "recorded"}`;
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
          <div class="admin-item-head"><div><b>${escapeHtml(m.name || "Mechanic")}</b><small class="muted">${escapeHtml([m.city, cats].filter(Boolean).join(" · "))}</small></div><span class="status good">Approved</span></div>
          ${m.description ? `<div class="muted small" style="margin-top:4px">${escapeHtml(m.description)}</div>` : ""}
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

async function enterWorkspace() {
  hideAuth();
  await Promise.all([loadWallet(), loadVehicles(), loadProviders(), loadMechanics(), loadBookings(), loadMyAds()]);
  if (state.isAdmin) await loadAdminApplications();
  showPage("home");
}

async function handleMeAfterAuth() {
  const user = await refreshMe();
  if (!user) {
    authStep("Intro");
    return;
  }
  if (state.isAdmin) {
    await enterWorkspace();
    showPage("admin");
    return;
  }
  if (!user.accountType) {
    authStep("AccountType");
    return;
  }
  await enterWorkspace();
  if (user.accountType === "provider" || user.accountType === "mechanic") showPage("provider");
  if (user.accountType === "seller") showPage("seller");
}

async function initSession() {
  try {
    const session = await api("/api/auth/get-session");
    if (!session?.user && !session?.session) {
      state.user = null;
      state.isAdmin = false;
      authStep("Intro");
      return;
    }
    await handleMeAfterAuth();
  } catch (error) {
    const message = errorMessage(error, "Sign in required.");
    authStep("Intro");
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
$("#authBackToIntro")?.addEventListener("click", () => authStep("Intro"));
$("#authSignupLogin")?.addEventListener("click", () => startAuth("login"));
$("#authSignupBack")?.addEventListener("click", () => authStep("Intro"));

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
      await enterWorkspace();
      if (accountType === "provider" || user?.accountType === "provider" || user?.accountType === "mechanic") {
        showPage("provider");
        showToast("Provider workspace ready. Submit your business for review.");
      } else if (accountType === "seller" || user?.accountType === "seller") {
        showPage("seller");
        showToast("Seller workspace ready. List your car or car parts.");
      } else {
        showPage("home");
        showToast("Welcome to AutoAidra.");
      }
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
  showPage("booking");
  const sel = $("#bookingMechanic");
  if (sel) {
    sel.value = bookBtn.dataset.bookMechanic;
    sel.dispatchEvent(new Event("change"));
  }
});

$("#serviceModalBook")?.addEventListener("click", () => {
  closeModal($("#serviceModal"));
  showPage("booking");
  const problem = $("#bookingProblem");
  if (problem && state.currentService && !problem.value.trim()) {
    problem.value = "Service needed: " + state.currentService;
  }
});

$("#openListing")?.addEventListener("click", () => { showPage("marketplace"); setTimeout(() => $("#listingTitle")?.focus(), 150); });
$("#openListingSecondary")?.addEventListener("click", () => { showPage("marketplace"); setTimeout(() => $("#listingTitle")?.focus(), 150); });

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

function renderMessages() {
  const list = $("#messageList");
  if (!list) return;
  const msgs = storageGet("messages", []);
  if (!msgs.length) { list.innerHTML = '<div class="empty-state compact">No messages yet.</div>'; return; }
  list.innerHTML = msgs.map(m => `<div class="admin-item"><div class="admin-item-head"><strong>${escapeHtml(m.from || "You")}</strong><small>${escapeHtml(new Date(m.createdAt).toLocaleString())}</small></div><small>${escapeHtml(m.text)}</small></div>`).join("");
}
$("#messageForm")?.addEventListener("submit", (event) => {
  event.preventDefault();
  const input = $("#messageInput");
  const text = (input?.value || "").trim();
  if (!text) return;
  const msgs = storageGet("messages", []);
  msgs.unshift({ from: (state.user?.name || "You"), text, createdAt: new Date().toISOString() });
  storageSet("messages", msgs);
  input.value = "";
  renderMessages();
  showToast("Message sent (saved on this device).");
});
$("#voiceMessageButton")?.addEventListener("click", () => {
  const msgs = storageGet("messages", []);
  msgs.unshift({ from: (state.user?.name || "You"), text: "🎤 Voice message (demo placeholder)", createdAt: new Date().toISOString() });
  storageSet("messages", msgs); renderMessages(); showToast("Voice message saved (demo).");
});

$("#aiForm")?.addEventListener("submit", (event) => {
  event.preventDefault();
  const problem = ($("#aiProblem")?.value || "").trim();
  const model = ($("#aiVehicleModel")?.value || "").trim() || "your vehicle";
  const vtype = $("#aiVehicleType")?.value === "bike" ? "bike" : "car";
  const box = $("#aiResult");
  if (!problem) {
    if (box) { box.hidden = true; box.classList.add("hidden"); }
    showToast("Please describe the problem first.");
    return;
  }
  const p = problem.toLowerCase();
  const tips = [];
  if (/brake|brakes|squeal|stopping/.test(p)) tips.push("Avoid hard braking and inspect brake pad thickness, discs and brake fluid level before driving far.");
  if (/battery|start|starting|crank|ignition/.test(p)) tips.push("Check battery terminals for corrosion and tightness; try a jump-start and have the alternator charging rate tested.");
  if (/heat|overheat|temperature|coolant|steam/.test(p)) tips.push("Pull over safely, switch off the engine and let it cool completely before opening the radiator cap; check coolant level for leaks.");
  if (/vibrat|shake|steering|balance|tyre|tire/.test(p)) tips.push("Check tyre pressures and sidewall damage, and have wheel balancing and alignment inspected.");
  if (/ac|air condition|cooling|blowing/.test(p)) tips.push("Check cabin air filter and AC compressor engagement; low refrigerant usually indicates a leak that needs pressure testing.");
  if (/oil|smoke|leak/.test(p)) tips.push("Check engine oil level on the dipstick and look under the car for fresh leaks; blue exhaust smoke suggests oil burning.");
  if (!tips.length) tips.push("Note when the symptom happens (cold start, idle, acceleration, braking) and share this with a verified mechanic for accurate diagnosis.");
  const html = `<b>Preliminary guidance for ${escapeHtml(model)} (${vtype})</b>
    <p style="margin:8px 0"><b>Reported issue:</b> ${escapeHtml(problem)}</p>
    <ul style="margin:6px 0 10px 18px;padding:0">${tips.map(t => `<li style="margin-bottom:4px">${escapeHtml(t)}</li>`).join("")}<li>Book an inspection with an approved mechanic below if the issue persists or warning lights are on.</li></ul>
    <small class="muted">Demo guidance generated in your browser (not a substitute for a physical inspection).</small>
    <div class="button-row" style="margin-top:10px"><button class="btn btn-primary" type="button" id="aiToBookingBtn">Book a mechanic</button><button class="btn btn-danger" type="button" data-page="emergency">Roadside emergency</button></div>`;
  if (box) {
    box.innerHTML = html;
    box.hidden = false;
    box.classList.remove("hidden");
    box.scrollIntoView({ behavior: "smooth", block: "nearest" });
  }
});
document.addEventListener("click", (event) => {
  if (event.target.closest("#aiToBookingBtn")) {
    const problem = ($("#aiProblem")?.value || "").trim();
    showPage("booking");
    if (problem && $("#bookingProblem")) $("#bookingProblem").value = problem;
  }
});

$("#aiVehicleSelect")?.addEventListener("change", (event) => {
  const vehicle = state.vehicles.find((item) => String(item.id || item._id) === event.target.value);
  if (!vehicle) return;
  $("#aiVehicleType").value = String(vehicle.type || "").toLowerCase();
  $("#aiVehicleModel").value = `${vehicle.make || ""} ${vehicle.model || ""}`.trim();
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
  storageSet("profileExtras", extras);
  if (extras.picture) $("#profileAvatarImg").src = extras.picture;
  const notice = $("#profileExtrasNotice");
  if (notice) notice.textContent = t("profile.extrasSaved");
  showToast("Details saved on this device.");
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
$("#notificationsButton")?.addEventListener("click", () => { showPage("profile"); showToast("Notification preferences are saved in Profile (on this device)."); });

$("#walletTopupForm")?.addEventListener("submit", async (event) => {
  event.preventDefault();
  const form = event.currentTarget;
  const input = $("#topupAmount");
  const amount = Number(input.value);
  const message = $("#walletPaymentMessage");
  if (message) { message.textContent = ""; message.className = "auth-message"; }
  if (!Number.isFinite(amount) || amount <= 0) {
    if (message) { message.textContent = "Enter an amount greater than zero."; message.className = "auth-message error"; }
    showToast("Enter a valid amount."); return;
  }
  const confirmed = await openPaymentConfirm({
    eyebrow: "AUTOAIDRA WALLET",
    title: "Add money to wallet",
    body: "Confirm this demo top-up. Money will be added to your local wallet on this device (no real payment).",
    label: "Top-up amount",
    amount,
    meta: `Current balance: ${moneyRs(state.wallet?.balance || 0)}`,
    okLabel: "Confirm and add money",
    cancelLabel: "Cancel"
  });
  if (!confirmed) {
    if (message) { message.textContent = "Payment cancelled. No money was added."; message.className = "auth-message error"; }
    showToast("Payment cancelled."); return;
  }
  try {
    const result = await api("/api/wallet/deposits", {
      method: "POST", body: { amount },
      busyButton: $('[type="submit"]', form), busyLabel: "Processing…"
    });
    await loadWallet();
    const ok = result?.status === "completed" || result?.success;
    if (message) { message.textContent = ok ? (result.message || "Money added to your wallet.") : (result?.message || "Payment failed."); message.className = "auth-message " + (ok ? "success" : "error"); }
    showToast(ok ? "Payment successful. Money added to wallet." : "Payment failed.");
    if (ok) input.value = "";
  } catch (error) {
    const msg = errorMessage(error, "Payment failed. Please try again.");
    if (message) { message.textContent = msg; message.className = "auth-message error"; }
    showToast("Payment failed.");
  }
});

$("#openAddMoneyBtn")?.addEventListener("click", () => { showPage("wallet"); setTimeout(() => $("#topupAmount")?.focus(), 150); });

$("#providerForm")?.addEventListener("submit", async (event) => {
  event.preventDefault();
  const body = {
    fullName: $("#providerFullName").value.trim(),
    businessName: $("#providerBusinessName").value.trim(),
    contactNumber: $("#providerContactNumber").value.trim(),
    location: $("#providerLocation").value.trim(),
    city: $("#providerCity").value.trim(),
    serviceCategories: $("#providerServiceCategories").value.split(",").map((item) => item.trim()).filter(Boolean),
    vehicleCategories: $("#providerVehicleCategories").value.split(",").map((item) => item.trim()).filter(Boolean),
    description: $("#providerDescription").value.trim(),
    serviceCharges: Number($("#providerServiceCharges").value),
    checkingCharges: Number($("#providerCheckingCharges").value),
    travelCharges: Number($("#providerTravelCharges").value)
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
    message.textContent = "Application saved for review (demo). You can approve it from the Admin dashboard.";
    message.className = "notice success";
  } catch (error) {
    message.textContent = errorMessage(error, "Could not submit your application.");
  }
});

$("#providerLogo")?.addEventListener("change", () => {
  if ($("#providerLogo").files?.length) showToast("Logo is not stored in the frontend demo; your application details are saved.");
});

$("#logoutDemo")?.addEventListener("click", async (event) => {
  try {
    await authApi("/api/auth/sign-out", {}, event.currentTarget, "Signing out…");
  } catch (error) {
    showToast(errorMessage(error, "Could not sign out."));
    return;
  }
  state.user = null;
  state.isAdmin = false;
  state.wallet = null;
  state.vehicles = [];
  state.providers = null;
  renderVehicles();
  renderWallet();
  renderProviders();
  renderAccountIdentity();
  $("#adminPanel")?.classList.add("hidden");
  closeAllModals();
  authStep("Intro");
});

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
  const cls = ["approved", "successful", "paid", "accepted", "completed", "active"]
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
  $$(".admin-tab").forEach((button) => button.classList.toggle("active", button.dataset.adminTab === tab));
  $$(".admin-panel").forEach((panel) => panel.classList.toggle("active", panel.id === "adminView-" + tab));
  state.adminTab = tab;
  loadAdminTab(tab);
}

async function loadAdminTab(tab) {
  if (!state.isAdmin) {
    adminUnavailable($("#page-admin .admin-content"));
    return;
  }
  const loaders = {
    overview: loadAdminOverview, wallet: loadAdminWallet, revenue: loadAdminRevenue,
    transfers: loadAdminTransfers, marketplace: loadAdminMarketplace, bookings: loadAdminBookings,
    staff: loadAdminStaff, settings: loadAdminSettings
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
      adminKpi("Total users", data.totalUsers ?? 0),
      adminKpi("Mechanics", data.mechanics ?? 0, "Approved providers"),
      adminKpi("Sellers", data.sellers ?? 0, "Users with ads"),
      adminKpi("Active ads", data.activeAds ?? 0, `${data.pendingAds ?? 0} pending review`),
      adminKpi("Active bookings", data.activeBookings ?? 0, `${data.pendingBookings ?? 0} pending requests`),
      adminKpi("Total AutoAidra revenue", adminMoney(data.totalRevenue)),
      adminKpi("Pending payments", adminMoney(data.pendingPayments)),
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
    const rangeTotal = (sources.carAds || 0) + (sources.partsAds || 0) + (sources.mechanicBookings || 0);
    statsEl.innerHTML = [
      adminKpi("Car ads", adminMoney(sources.carAds), data.fees?.carAdFeeLabel || "Rs. 500 fixed"),
      adminKpi("Parts ads", adminMoney(sources.partsAds), data.fees?.partAdFeeLabel || "3% of listed price"),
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
      const canRequest = isFinanceStaff && Boolean(data.linkedAccount) && Number(data.availableForTransfer) > 0;
      actionEl.innerHTML = `<h3>Manual settlement request</h3>
        <p class="muted">Request a transfer from the available AutoAidra revenue to the linked business bank account.</p>
        ${!isFinanceStaff ? `<p class="notice">Transfer to Bank is available to authorized finance staff only.</p>` : canRequest ? "" : `<p class="notice">${data.linkedAccount ? "No amount is available for transfer yet." : "Link a business bank account in Settings before requesting a transfer."}</p>`}
        <button class="btn btn-primary" id="adminTransferOpenBtn" type="button" ${canRequest ? "" : "disabled"}>Transfer to Bank</button>
        <p class="muted" style="margin-top:8px">Transfer requests and their status (Pending, Processing, Successful, Failed) are recorded here.</p>`;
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
      return `<div class="admin-item">
        <div class="admin-item-head"><strong>${escapeHtml(ad.title)}</strong><span>${escapeHtml(ad.category === "car" ? "Car ad" : "Part ad")} ${adminStatus(ad.paymentStatus)}</span></div>
        <small>Listed price ${escapeHtml(adminMoney(ad.listedPrice))} · Fee ${escapeHtml(adminMoney(ad.fee))} (${escapeHtml(ad.feeLabel)})</small>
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
        <div class="admin-item-head"><strong>${escapeHtml(item.name || item.email)}</strong>${item.canFinance ? adminStatus("finance access") : adminStatus("standard")}</div>
        <small>${escapeHtml(item.role)} · ${escapeHtml(item.email)}</small>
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
      adminKpi("Car ad fee", fees.carAdFeeLabel || "Rs. 500 fixed", "Fixed fee per car listing"),
      adminKpi("Car part ad fee", fees.partAdFeeLabel || "3% of listed price", "Of the listed price"),
      adminKpi("Ad rerun fee", fees.rerunFeeLabel || "3% of listed price", "Of the listed price"),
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
    if ($("#adminPartAdFeePercent")) $("#adminPartAdFeePercent").value = fees.partAdFeePercent ?? 3;
    if ($("#adminRerunFeePercent")) $("#adminRerunFeePercent").value = fees.rerunFeePercent ?? 3;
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
  const available = adminParseMoney($("#adminTransferStats .admin-kpi:nth-child(2) b")?.textContent);
  const account = $("#adminTransferStats .admin-kpi:nth-child(4) b")?.textContent || "Not configured yet";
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

$("#adminRefreshBtn")?.addEventListener("click", () => loadAdminTab(state.adminTab));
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
      partAdFeePercent: Number($("#adminPartAdFeePercent").value),
      rerunFeePercent: Number($("#adminRerunFeePercent").value),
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
function listingFeeFor(category, price, fees = state.fees){
  if (category === "car") return Math.round(Number(fees?.carAdFeeFixed ?? 500) * 100) / 100;
  const pct = Number(fees?.partAdFeePercent ?? 3);
  return Math.round((Number(price||0) * pct) / 100 * 100) / 100;
}
function rerunFeeFor(price, fees = state.fees){
  const pct = Number(fees?.rerunFeePercent ?? 3);
  return Math.round((Number(price||0) * pct) / 100 * 100) / 100;
}
function bookingFeeFor(amount, fees = state.fees){
  const pct = Number(fees?.bookingFeePercent ?? 2);
  return Math.round((Number(amount||0) * pct) / 100 * 100) / 100;
}
function listingFeeLabel(category, fees = state.fees){
  return category === "car"
    ? `Rs. ${Number(fees?.carAdFeeFixed ?? 500)} fixed`
    : `${Number(fees?.partAdFeePercent ?? 3)}% of listed price`;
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
function closePaymentConfirm(result){
  closeModal($("#paymentConfirmModal"));
  const fn = paymentConfirmResolver; paymentConfirmResolver = null; if (fn) fn(result);
}
$("#paymentConfirmCancel")?.addEventListener("click", () => closePaymentConfirm(false));
$("#paymentConfirmOk")?.addEventListener("click", () => closePaymentConfirm(true));
$("#paymentConfirmModal")?.addEventListener("click", (e) => {
  if (e.target === $("#paymentConfirmModal") || e.target.closest("[data-close]")) closePaymentConfirm(false);
});
function updateListingTypeFields(){
  const isCar = ($("#listingType")?.value || "car") === "car";
  $("#listingCarFields")?.classList.toggle("hidden", !isCar);
  $("#listingPartFields")?.classList.toggle("hidden", isCar);
}
function updateListingFeePreview(){
  const isCar = ($("#listingType")?.value || "car") === "car";
  const category = isCar ? "car" : "part";
  const price = Number($("#listingPrice")?.value || 0);
  const fee = listingFeeFor(category, price);
  const label = listingFeeLabel(category);
  const out = $("#listingFeePreview");
  if(out) out.value = price>0 || isCar ? `${moneyRs(fee)} (${label})` : "";
  const notice = $("#listingFeeNotice");
  if(notice) notice.textContent = `Listing fee (${label}): ${moneyRs(fee)}. You will confirm payment before publishing.`;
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
async function loadMechanics(){
  const sel = $("#bookingMechanic"); if(!sel) return;
  try {
    const items = await api("/api/mechanics");
    const list = Array.isArray(items) ? items : [];
    sel.innerHTML = '<option value="">Select a mechanic</option>' + (list.map(m => `<option value="${escapeHtml(m.id)}" data-methods="${escapeHtml((m.paymentMethods||["Cash","JazzCash","Easypaisa","Bank Transfer"]).join(", "))}">${escapeHtml(m.name||"Mechanic")}${m.city?` (${escapeHtml(m.city)})`:""}</option>`).join('') || '<option value="">No approved mechanics available yet</option>');
  } catch (e) {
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
      const canAccept = isProvider && b.acceptanceStatus !== "accepted";
      const canPay = mine && b.acceptanceStatus === "accepted" && b.paymentStatus !== "paid";
      const statusClass = b.paymentStatus==="paid"?"good":(b.paymentStatus==="failed"?"bad":"warn");
      return `<div class="admin-item">
        <div class="admin-item-head"><div><b>${escapeHtml(b.service||"Service request")}</b><div class="muted small">${escapeHtml(b.customerEmail||"")} → ${escapeHtml(b.providerEmail||"")}</div></div><span class="status ${statusClass}">${escapeHtml(status)}${b.paymentStatus==="paid"?" / paid":""}</span></div>
        <div class="admin-item-meta"><span>Amount: ${moneyRs(b.amount)}</span><span>AutoAidra fee (2%): ${moneyRs(b.bookingFee)}</span><span>Payment: ${escapeHtml(b.paymentStatus||"pending")}</span><span>Refund: ${escapeHtml(b.refundStatus||"none")}</span></div>
        <div class="notice" style="margin-top:8px">Mechanic repair payment methods: Cash, JazzCash, Easypaisa, Bank Transfer.</div>
        <div class="button-row" style="margin-top:10px">
          ${canAccept?`<button class="btn btn-primary" type="button" data-accept-booking="${escapeHtml(b.id)}">Accept request</button><button class="btn btn-soft" type="button" data-reject-booking="${escapeHtml(b.id)}">Reject request</button>`:""}
          ${canPay?`<button class="btn btn-primary" type="button" data-pay-booking="${escapeHtml(b.id)}" data-fee="${escapeHtml(String(b.bookingFee||0))}">Pay fee (${moneyRs(b.bookingFee)})</button>`:""}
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
      return `<div class="admin-item">
        <div class="admin-item-head"><div><b>${escapeHtml(ad.title||"Listing")}</b><div class="muted small">${escapeHtml(ad.category==="part"?"Car part":"Car")} · ${moneyRs(ad.listedPrice)}</div></div><span class="status ${st.cls}">${st.label}</span></div>
        <div class="admin-item-meta"><span>Listing fee: ${moneyRs(fee)} (${escapeHtml(listingFeeLabel(ad.category))})</span><span>Payment: ${escapeHtml(ad.paymentStatus||"pending")}</span><span>Review: ${escapeHtml(ad.reviewStatus||"pending")}</span>${ad.rerunPaid?'<span>Rerun paid</span>':''}</div>
        <div class="button-row" style="margin-top:10px">
          ${ad.paymentStatus!=="paid" ? `<button class="btn btn-primary" type="button" data-pay-ad="${escapeHtml(ad.id)}" data-fee="${escapeHtml(String(fee))}" data-category="${escapeHtml(ad.category||"car")}" data-title="${escapeHtml(ad.title||'Listing')}">Pay fee (${moneyRs(fee)})</button>` : ""}
          ${st.key==="expired" ? `<button class="btn btn-primary" type="button" data-rerun-ad="${escapeHtml(ad.id)}" data-fee="${escapeHtml(String(rerunFee))}" data-title="${escapeHtml(ad.title||'Listing')}">Rerun Ad (${moneyRs(rerunFee)})</button>` : ""}
        </div>
      </div>`;
    }).join("") : `<div class="empty-state compact">No ${filter} ads.</div>`;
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
    return `${a.title} ${a.description} ${a.ownerEmail}`.toLowerCase().includes(q);
  });
  box.innerHTML = list.length ? list.map(a => `<div class="admin-item">
    <div style="display:flex;gap:12px;align-items:flex-start">
      ${a.images && a.images[0] ? `<img src="${escapeHtml(a.images[0])}" alt="" style="width:88px;height:68px;object-fit:cover;border-radius:10px;flex-shrink:0">` : `<div style="width:88px;height:68px;border-radius:10px;background:rgba(7,33,90,.08);display:flex;align-items:center;justify-content:center;font-size:24px;flex-shrink:0">${a.category === "part" ? "🔩" : "🚗"}</div>`}
      <div style="flex:1;min-width:0">
        <div class="admin-item-head"><strong>${escapeHtml(a.title)}</strong><b>${moneyRs(a.listedPrice)}</b></div>
        <div class="muted small">${a.category === "part" ? "Car part" : "Car"} · Listed by ${escapeHtml(a.ownerEmail || "seller")}</div>
      </div>
    </div>
    ${a.description ? `<div class="muted small" style="margin-top:6px;white-space:pre-line">${escapeHtml(a.description.slice(0, 320))}</div>` : ""}
  </div>`).join("") : '<div class="empty-state compact">No active listings match your search.</div>';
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
        <div class="admin-item-head"><div><b>${escapeHtml(ad.title || "Listing")}</b><div class="muted small">${escapeHtml(ad.category === "part" ? "Car part" : "Car")} · ${moneyRs(ad.listedPrice)}</div></div><span class="status ${st.cls}">${st.label}</span></div>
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
    if (carsEl) carsEl.innerHTML = cars.length ? cars.map(v => `<div class="admin-item">
      <div class="admin-item-head"><div><b>${escapeHtml(v.title || v.name || "Rental car")}</b><div class="muted small">${escapeHtml([v.make, v.model, v.year].filter(Boolean).join(" ") || "Vehicle details")}</div></div><span class="status ${v.available === false ? "bad" : "good"}">${v.available === false ? "Unavailable" : "Available"}</span></div>
      <div class="admin-item-meta"><span>${v.dailyRate != null ? "Daily rate: " + moneyRs(v.dailyRate) : "Rate on request"}</span>${v.seats ? `<span>Seats: ${escapeHtml(v.seats)}</span>` : ""}${v.transmission ? `<span>${escapeHtml(v.transmission)}</span>` : ""}</div>
    </div>`).join("") : '<div class="empty-state compact">No live rental vehicles available yet.</div>';
    if (carSel) carSel.innerHTML = '<option value="">Select a car</option>' + cars.filter(v => v.available !== false && v.id != null).map(v => `<option value="${escapeHtml(v.id)}" data-rate="${escapeHtml(v.dailyRate || 0)}">${escapeHtml(v.title || v.name || "Rental car")}${v.dailyRate != null ? " — " + moneyRs(v.dailyRate) + "/day" : ""}</option>`).join("");
  } catch { if (carsEl) carsEl.innerHTML = '<div class="empty-state compact">No rental cars available.</div>'; if (carSel) carSel.innerHTML = '<option value="">Not available</option>'; }
  try {
    const data = await api("/api/rentals/packages");
    packages = Array.isArray(data) ? data : (Array.isArray(data?.packages) ? data.packages : []);
    if (packagesEl) packagesEl.innerHTML = packages.length ? packages.map(p => `<div class="admin-item">
      <div class="admin-item-head"><div><b>${escapeHtml(p.title || p.name || "Baraat package")}</b><div class="muted small">${escapeHtml(p.description || "Wedding / Baraat rental package")}</div></div><span class="status ${p.available === false ? "bad" : "good"}">${p.available === false ? "Unavailable" : "Available"}</span></div>
      <div class="admin-item-meta"><span>${p.price != null ? "Package: " + moneyRs(p.price) : "Quote on request"}</span>${p.duration ? `<span>Duration: ${escapeHtml(p.duration)}</span>` : ""}</div>
    </div>`).join("") : '<div class="empty-state compact">No live Baraat packages available yet.</div>';
    if (pkgSel) pkgSel.innerHTML = '<option value="">Select a package</option>' + packages.filter(p => p.available !== false && p.id != null).map(p => `<option value="${escapeHtml(p.id)}">${escapeHtml(p.title || p.name || "Baraat package")}${p.price != null ? " — " + moneyRs(p.price) : ""}</option>`).join("");
  } catch { if (packagesEl) packagesEl.innerHTML = '<div class="empty-state compact">No Baraat packages available.</div>'; if (pkgSel) pkgSel.innerHTML = '<option value="">Not available</option>'; }
  try {
    const data = await api("/api/rentals/bookings");
    const list = Array.isArray(data) ? data : (Array.isArray(data?.bookings) ? data.bookings : []);
    if (rentalsEl) rentalsEl.innerHTML = list.length ? list.map(b => `<div class="admin-item">
      <div class="admin-item-head"><div><b>${escapeHtml(b.title || b.packageName || b.carId || "Rental booking")}</b><div class="muted small">${escapeHtml([b.pickupDate, b.returnDate || b.eventDate].filter(Boolean).join(" → "))}</div></div><span class="status ${b.status === "confirmed" ? "good" : "warn"}">${escapeHtml(b.status || "pending")}</span></div>
      <div class="admin-item-meta"><span>Duration: ${escapeHtml(b.duration || "—")} days</span><span>Price: ${moneyRs(b.price || b.total)}</span><span>Payment: ${escapeHtml(b.paymentStatus || "pending")}</span></div>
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
$("#sellerNewListingBtn")?.addEventListener("click", () => { showPage("marketplace"); setTimeout(()=>$("#listingTitle")?.focus(),150); });

$("#listingForm")?.addEventListener("submit", async (event) => {
  event.preventDefault();
  const form = event.currentTarget;
  const category = $("#listingType")?.value || "car";
  const title = $("#listingTitle")?.value.trim();
  const description = $("#listingDescription")?.value.trim();
  const price = Number($("#listingPrice")?.value || 0);
  if(!title){ setMsg("#listingMessage","Enter a title.",false); return; }
  if(!price || price <= 0){ setMsg("#listingMessage","Enter a valid price.",false); return; }
  const fee = listingFeeFor(category, price);
  const balance = Number(state.wallet?.balance || 0);
  const details = listingDetailsText();
  const fullDescription = [description, details].filter(Boolean).join("\n\n");
  const images = await readFilesAsDataUrls($("#listingImages"));
  const confirmed = await openPaymentConfirm({
    eyebrow: "MARKETPLACE LISTING",
    title: "Confirm listing payment",
    body: `Your ad will be published after you confirm this demo wallet payment. ${images.length ? images.length + " image(s) will be uploaded with this listing." : "No images selected."}`,
    label: `Listing fee (${listingFeeLabel(category)})`,
    amount: fee,
    meta: `Listing: ${escapeHtml(title)} (${category === "car" ? "Car" : "Car Part"})<br>Entered price: ${moneyRs(price)}<br>Wallet balance: ${moneyRs(balance)}${balance < fee ? "<br><b>Insufficient balance. Add money before confirming.</b>" : ""}`,
    okLabel: balance < fee ? "Add Money" : "Confirm and publish",
    cancelLabel: "Cancel"
  });
  if (!confirmed) { setMsg("#listingMessage","Listing payment cancelled. Ad was not published.", false); showToast("Payment cancelled."); return; }
  if (balance < fee) { promptAddMoney(`Listing fee is ${moneyRs(fee)} but your wallet balance is ${moneyRs(balance)}.`); return; }
  try {
    const created = await api("/api/marketplace/ads", { method:"POST", body:{ category, title, description: fullDescription, price, details, images }, busyButton: form.querySelector('[type="submit"]'), busyLabel:"Saving…" });
    const paid = await api(`/api/marketplace/ads/${encodeURIComponent(created.id)}/pay`, { method:"POST", busyButton: form.querySelector('[type="submit"]'), busyLabel:"Paying…" });
    setMsg("#listingMessage", paid?.message || "Payment successful. Your ad was submitted for review.",true);
    showToast(paid?.message || "Payment successful. Ad submitted for review.");
    form.reset(); $("#listingFeePreview").value=""; updateListingFeePreview();
    await loadWallet(); await loadMyAds();
  } catch(e) {
    const msg = errorMessage(e, "Could not create listing.");
    if (/insufficient|balance/i.test(msg) || e.code === "INSUFFICIENT_BALANCE") { setMsg("#listingMessage", msg, false); promptAddMoney(msg); }
    else { setMsg("#listingMessage", msg, false); showToast(msg); }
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
    const fee = Number(payBtn.dataset.fee||0);
    const confirmed = await openPaymentConfirm({
      eyebrow: "MECHANIC BOOKING",
      title: "Confirm booking fee payment",
      body: "The 2% AutoAidra booking fee will be deducted from your wallet only after you confirm. The booking is confirmed only after successful payment.",
      label: "2% AutoAidra booking fee",
      amount: fee,
      meta: `Wallet balance: ${moneyRs(state.wallet?.balance || 0)}${Number(state.wallet?.balance || 0) < fee ? "<br><b>Insufficient balance. Add money before confirming.</b>" : ""}`,
      okLabel: Number(state.wallet?.balance || 0) < fee ? "Add Money" : "Confirm and pay fee",
      cancelLabel: "Cancel"
    });
    if (!confirmed) { showToast("Payment cancelled."); return; }
    if (Number(state.wallet?.balance || 0) < fee) { promptAddMoney(`Booking fee is ${moneyRs(fee)} but your wallet balance is ${moneyRs(state.wallet?.balance || 0)}.`); return; }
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
    const fee = Number(payAd.dataset.fee||0);
    const confirmed = await openPaymentConfirm({
      eyebrow: "MARKETPLACE LISTING",
      title: "Confirm listing payment",
      body: `Pay the listing fee to publish "${payAd.dataset.title || "this ad"}". The ad will be published after you confirm this demo wallet payment.`,
      label: `Listing fee (${listingFeeLabel(payAd.dataset.category || "car")})`,
      amount: fee,
      meta: `Wallet balance: ${moneyRs(state.wallet?.balance || 0)}${Number(state.wallet?.balance || 0) < fee ? "<br><b>Insufficient balance. Add money before confirming.</b>" : ""}`,
      okLabel: Number(state.wallet?.balance || 0) < fee ? "Add Money" : "Confirm and pay",
      cancelLabel: "Cancel"
    });
    if (!confirmed) { showToast("Payment cancelled."); return; }
    if (Number(state.wallet?.balance || 0) < fee) { promptAddMoney(`Listing fee is ${moneyRs(fee)} but your wallet balance is ${moneyRs(state.wallet?.balance || 0)}.`); return; }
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
      label: "Rerun fee (3% of listed price)",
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

initSession();

document.addEventListener("click", (event) => {
  const btn = event.target.closest("[data-demo-fill]");
  if (!btn) return;
  const [email, pass] = String(btn.dataset.demoFill || "").split("|");
  if ($("#authEmail")) $("#authEmail").value = email || "";
  if ($("#authPassword")) $("#authPassword").value = pass || "";
  setAuthMessage("Demo credentials filled. Click Log in.", "success");
});
