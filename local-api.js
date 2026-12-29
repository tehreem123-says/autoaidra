/* AutoAidra frontend-only local data layer.
 * Replaces /api/* backend calls with browser localStorage so the site works as a static website.
 * No real payment gateway / bank transfer is performed; wallet actions are local demo records. */
(function () {
  const DB_KEY = "autoaidra_frontend_db_v2";
  const SESSION_KEY = "autoaidra_frontend_session_v2";
  const ADMIN_EMAIL = "tehreemramzan14@gmail.com";
  const ADMIN_PASSWORD = "admin1234"; // local fallback password only (never required for one-click open)
  const QUICK_MECHANIC_EMAIL = "mechanic.workspace@gmail.com";
  // Previously seeded demo providers — removed from seed and cleaned from existing localStorage
  const REMOVED_DEMO_PROVIDER_EMAILS = new Set(["ahmed.motors@gmail.com", "cityautoservice@gmail.com", "islamabadgarage@gmail.com"]);
  const now = () => Math.floor(Date.now() / 1000);
  const uid = () => ((typeof crypto !== "undefined" && crypto.randomUUID) ? crypto.randomUUID().replace(/-/g, "") : "id_" + Math.random().toString(36).slice(2) + Date.now().toString(36));

  function stripRemovedDemoProviders(db) {
    if (!db || typeof db !== "object") return false;
    const isDemoEmail = (e) => REMOVED_DEMO_PROVIDER_EMAILS.has(String(e || "").toLowerCase());
    const isDemoMechId = (id) => String(id || "").startsWith("mech_demo_");
    let changed = false;
    const before = (arr) => (Array.isArray(arr) ? arr.length : 0);
    const filterInPlace = (key, pred) => {
      if (!Array.isArray(db[key])) return;
      const n = db[key].length;
      db[key] = db[key].filter((item) => !pred(item));
      if (db[key].length !== n) changed = true;
    };
    filterInPlace("users", (u) => isDemoEmail(u && u.email));
    filterInPlace("providerApplications", (a) => a && (isDemoEmail(a.email) || isDemoMechId(a.id)));
    filterInPlace("vehicles", (v) => v && isDemoEmail(v.email));
    filterInPlace("walletTx", (t) => t && isDemoEmail(t.email));
    filterInPlace("bookings", (b) => b && (isDemoEmail(b.providerEmail) || isDemoEmail(b.mechanicEmail) || isDemoMechId(b.mechanicId) || b.isDemo === true));
    filterInPlace("staffRoles", (r) => r && isDemoEmail(r.email));
    filterInPlace("adjustments", (x) => x && isDemoEmail(x.userEmail || x.email));
    if (db.sessions && typeof db.sessions === "object") {
      Object.keys(db.sessions).forEach((k) => {
        const val = typeof db.sessions[k] === "string" ? db.sessions[k] : (db.sessions[k] && db.sessions[k].email);
        if (isDemoEmail(k) || isDemoEmail(val)) { delete db.sessions[k]; changed = true; }
      });
    }
    try {
      const active = localStorage.getItem(SESSION_KEY);
      if (active && isDemoEmail(active)) { localStorage.removeItem(SESSION_KEY); changed = true; }
    } catch (e) {}
    return changed;
  }

  function ensureAdminRecord(db) {
    if (!db || !Array.isArray(db.users)) return false;
    let changed = false;
    for (const key of ["providerApplications", "vehicles", "walletTx", "bookings", "ads", "adjustments", "transfers", "staffRoles", "staffActivity"]) {
      if (!Array.isArray(db[key])) { db[key] = []; changed = true; }
    }
    const admin = db.users.find(u => String(u.email || "").toLowerCase() === ADMIN_EMAIL);
    if (!admin) {
      db.users.push({ email: ADMIN_EMAIL, name: "AutoAidra Admin", phone: "", accountType: "admin", onboardingComplete: true, passwordHash: "plain:" + ADMIN_PASSWORD, createdAt: now() });
      changed = true;
    } else if (admin.accountType !== "admin" || !admin.onboardingComplete) {
      admin.accountType = "admin"; admin.onboardingComplete = true;
      changed = true;
    }
    let ownerRole = db.staffRoles.find(r => String(r.email || "").toLowerCase() === ADMIN_EMAIL);
    if (!ownerRole) {
      db.staffRoles.unshift({ email: ADMIN_EMAIL, name: "AutoAidra Admin", role: "Owner / Admin", canFinance: true, isOwner: true, createdAt: now() });
      changed = true;
    } else if (!ownerRole.canFinance || !ownerRole.isOwner) {
      ownerRole.canFinance = true; ownerRole.isOwner = true;
      if (!ownerRole.role) ownerRole.role = "Owner / Admin";
      changed = true;
    }
    return changed;
  }

  function realMechanicEmails(db) {
    const set = new Set();
    (db.providerApplications || []).forEach(a => {
      const em = String((a && a.email) || "").toLowerCase();
      if (em && !REMOVED_DEMO_PROVIDER_EMAILS.has(em) && !String(a.id || "").startsWith("mech_demo_")) set.add(em);
    });
    return set;
  }
  function realBookingsList(db) {
    const mechEmails = realMechanicEmails(db);
    return (db.bookings || []).filter(b => b && !b.isDemo && mechEmails.has(String(b.providerEmail || b.mechanicEmail || "").toLowerCase()));
  }

  // Remove fake payment / fee / booking records so fresh & existing browsers show 0 revenue and 0 payments
  // whenever there is no real registered mechanic and no real paid listing.
  function cleanFakeDemoPayments(db) {
    if (!db || typeof db !== "object") return false;
    let changed = false;
    const isSampleAd = (a) => a && (a.isSample === true || String(a.id || "").startsWith("ad_demo_"));
    if (!Array.isArray(db.ads)) db.ads = [];
    const beforeAds = db.ads.length;
    db.ads = db.ads.filter(a => !isSampleAd(a));
    if (db.ads.length !== beforeAds) changed = true;
    const validAdIds = new Set(db.ads.filter(a => a && !a.isSample).map(a => String(a.id)));

    // Only bookings belonging to real registered mechanics are valid
    if (!Array.isArray(db.bookings)) db.bookings = [];
    const validBookings = realBookingsList(db);
    if (validBookings.length !== db.bookings.length) { db.bookings = validBookings; changed = true; }
    const validBookingIds = new Set(validBookings.map(b => String(b.id)));

    if (!Array.isArray(db.walletTx)) db.walletTx = [];
    const badTx = (t) => {
      if (!t || t.isDemo === true) return true;
      if (t.relatedType === "booking") return !validBookingIds.has(String(t.relatedId || ""));
      if (t.relatedType === "ad") return !validAdIds.has(String(t.relatedId || ""));
      return false;
    };
    const goodTx = db.walletTx.filter(t => !badTx(t));
    if (goodTx.length !== db.walletTx.length) { db.walletTx = goodTx; changed = true; }

    // Rentals: remove old seeded baraat packages (bp1-bp3) and orphan bookings that point to them.
    if (!db.rentals || typeof db.rentals !== "object") { db.rentals = { vehicles: [], packages: [], bookings: [] }; changed = true; }
    if (!Array.isArray(db.rentals.vehicles)) { db.rentals.vehicles = []; changed = true; }
    if (!Array.isArray(db.rentals.packages)) { db.rentals.packages = []; changed = true; }
    if (!Array.isArray(db.rentals.bookings)) { db.rentals.bookings = []; changed = true; }
    const beforePkgs = db.rentals.packages.length;
    db.rentals.packages = db.rentals.packages.filter(p => p && p.ownerEmail && !/^bp[0-9]+$/.test(String(p.id || "")) && !p.isSeeded);
    if (db.rentals.packages.length !== beforePkgs) changed = true;
    const beforeVeh = db.rentals.vehicles.length;
    db.rentals.vehicles = db.rentals.vehicles.filter(v => v && v.ownerEmail && !/^rv[0-9]+$/.test(String(v.id || "")) && !v.isSeeded);
    if (db.rentals.vehicles.length !== beforeVeh) changed = true;
    const validRentalCarIds = new Set(db.rentals.vehicles.map(v => String(v.id)));
    const validPackageIds = new Set(db.rentals.packages.map(p => String(p.id)));
    const beforeRb = db.rentals.bookings.length;
    db.rentals.bookings = db.rentals.bookings.filter(b => {
      if (!b) return false;
      if (String(b.type) === "baraat") return validPackageIds.has(String(b.packageId || ""));
      // keep regular bookings only if car still exists (or legacy with title)
      if (b.carId && /^rv[0-9]+$/.test(String(b.carId))) return validRentalCarIds.has(String(b.carId));
      return validRentalCarIds.has(String(b.carId || "")) || (!b.carId && !!b.title);
    });
    if (db.rentals.bookings.length !== beforeRb) changed = true;
    if (!Array.isArray(db.messages)) { db.messages = []; changed = true; }

    // If there is zero real collected revenue, any old bank transfer history was settled against demo revenue -> clear it
    const adRev = collectedAdRevenue(db);
    const bkRev = collectedBookingRevenue(db);
    if (!Array.isArray(db.transfers)) { db.transfers = []; changed = true; }
    if (round2(adRev + bkRev) <= 0) {
      if (db.transfers.length) { db.transfers = []; changed = true; }
    } else {
      const realTransfers = db.transfers.filter(t => t && !t.isSeeded);
      if (realTransfers.length !== db.transfers.length) { db.transfers = realTransfers; changed = true; }
    }
    return changed;
  }

  // One-time baseline: existing wallets & settlements start clean at Rs. 0. Only fees actually
  // paid AFTER this baseline count toward earned revenue / available bank settlement.
  function applyZeroBaseline(db) {
    if (!db || typeof db !== "object") return false;
    if (db.zeroBaselineV11) {
      if (!db.baselineAt) { db.baselineAt = now(); return true; }
      return false;
    }
    db.zeroBaselineV11 = true;
    db.baselineAt = now();
    db.walletTx = [];
    db.transfers = [];
    return true;
  }
  function isPostBaselinePaid(db, item) {
    if (!item || item.paymentStatus !== "paid" || item.isSample) return false;
    const pt = Number(item.paidAt || 0);
    return pt > 0 && pt >= Number(db.baselineAt || 0);
  }
  function collectedAdRevenue(db) {
    return round2((db.ads || []).filter(a => isPostBaselinePaid(db, a)).reduce((s, a) => s + Number(a.fee || 0), 0));
  }
  function collectedBookingRevenue(db) {
    return round2(realBookingsList(db).filter(b => b.acceptanceStatus !== "declined" && isPostBaselinePaid(db, b)).reduce((s, b) => s + Number(b.bookingFee || 0), 0));
  }

  function load() {
    try {
      const raw = localStorage.getItem(DB_KEY);
      if (raw) {
        const db = JSON.parse(raw);
        const cleaned = applyZeroBaseline(db) | stripRemovedDemoProviders(db) | cleanFakeDemoPayments(db) | ensureAdminRecord(db);
        if (cleaned) {
          try { localStorage.setItem(DB_KEY, JSON.stringify(db)); } catch (e) {}
        }
        return db;
      }
    } catch (e) {}
    return seed();
  }
  function save(db) {
    try { localStorage.setItem(DB_KEY, JSON.stringify(db)); }
    catch (e) { throw err(507, "Browser storage is full on this device. Remove some uploaded images or clear site data."); }
  }
  function freshSettings() {
    return {
      // Flat Rs. 500 ad listing fee for ALL categories (Car/Bike/Part). Rerun is also flat Rs. 500.
      car_ad_fee_fixed: 500, ad_rerun_fee_fixed: 500, booking_fee_percent: 2,
      ad_duration_days: 30, rerun_duration_days: 30,
      bank_account: "AutoAidra Business Account (demo)", settlement_mode: "manual",
      settlement_schedule: "", payment_provider_status: "Frontend demo mode — no live payouts"
    };
  }
  function seed() {
    const t = now();
    const db = {
      users: [], sessions: {}, vehicles: [], providerApplications: [], walletTx: [],
      bookings: [], ads: [], adjustments: [], transfers: [], staffRoles: [
        { email: ADMIN_EMAIL, name: "AutoAidra Admin", role: "Owner / Admin", canFinance: true, isOwner: true, createdAt: t }
      ], staffActivity: [], settings: freshSettings(),
      rentals: { vehicles: [], packages: [], bookings: [] }, messages: [],
      zeroBaselineV11: true, baselineAt: t
    };
    // demo admin
    db.users.push({ email: ADMIN_EMAIL, name: "AutoAidra Admin", phone: "", accountType: "admin", onboardingComplete: true, passwordHash: "plain:" + ADMIN_PASSWORD, createdAt: t });
    // No pre-seeded demo mechanics/providers: only real accounts registered by users appear as providers.
    // Seller test account only — NO pre-seeded/sample listings. Only real ads created by users appear.
    const sellerEmail = "deals.autoparts@gmail.com";
    db.users.push({ email: sellerEmail, name: "Deals Auto Parts", phone: "", accountType: "seller", onboardingComplete: true, passwordHash: "plain:seller123", createdAt: t - 6 * 3600 });
    ensureAdminRecord(db);
    save(db);
    return db;
  }

  function settings(db) { return { ...freshSettings(), ...(db.settings || {}) }; }
  function feePayload(db) {
    const s = settings(db);
    const adFixed = Number(s.car_ad_fee_fixed ?? 500);
    const rerunFixed = Number(s.ad_rerun_fee_fixed ?? s.rerun_fee_fixed ?? 500);
    const bookingPct = Number(s.booking_fee_percent ?? 2);
    const flatLabel = `Rs. ${adFixed} fixed`;
    return {
      carAdFeeFixed: adFixed, adRerunFeeFixed: rerunFixed, bookingFeePercent: bookingPct,
      carAdFeeLabel: flatLabel, partAdFeeLabel: flatLabel, bikeAdFeeLabel: flatLabel, rerunFeeLabel: `Rs. ${rerunFixed} fixed`,
      // Backward-compat keys kept for older tests/UI readers (values represent fixed fee now)
      partAdFeePercent: adFixed, rerunFeePercent: rerunFixed, adFeePercent: adFixed,
      bookingFeeLabel: `${bookingPct}% of booking amount`
    };
  }
  function adListingFee(db, _category, _price) {
    const f = feePayload(db);
    return round2(f.carAdFeeFixed);
  }
  function adRerunFee(db, _price) { const f = feePayload(db); return round2(f.adRerunFeeFixed); }
  function round2(n) { return Math.round((Number(n) || 0) * 100) / 100; }
  function err(status, message, extra) { const e = new Error(message); e.status = status; e.data = { error: message, ...(extra || {}) }; return e; }
  function validGmail(email) { return /^[a-z0-9._%+-]+@gmail\.com$/i.test(String(email || "").trim()); }

  async function hashPassword(password, salt) {
    const text = salt + ":" + password;
    if (typeof crypto !== "undefined" && crypto.subtle && typeof TextEncoder !== "undefined" && location.protocol !== "file:") {
      try {
        const buf = await crypto.subtle.digest("SHA-256", new TextEncoder().encode(text));
        return "sha256:" + Array.from(new Uint8Array(buf)).map(b => b.toString(16).padStart(2, "0")).join("");
      } catch (e) {}
    }
    // fallback (file:// may block subtle in some browsers): lightweight non-plain hash
    let h = 2166136261; for (let i = 0; i < text.length; i++) { h ^= text.charCodeAt(i); h = Math.imul(h, 16777619); }
    return "fnv1a:" + (h >>> 0).toString(16) + ":" + btoa(unescape(encodeURIComponent(text))).slice(0, 24);
  }
  async function verifyPassword(password, salt, stored) {
    if (!stored) return false;
    if (stored.startsWith("plain:")) return stored === "plain:" + password;
    const h = await hashPassword(password, salt || "");
    return h === stored;
  }

  function currentEmail() { try { return localStorage.getItem(SESSION_KEY) || ""; } catch (e) { return ""; } }
  function setSession(email) { localStorage.setItem(SESSION_KEY, email); }
  function clearSession() { localStorage.removeItem(SESSION_KEY); }
  function requireUser(db) {
    const email = currentEmail();
    if (!email) throw err(401, "Please sign in.");
    const user = db.users.find(u => u.email === email);
    if (!user) { clearSession(); throw err(401, "Please sign in."); }
    return user;
  }
  function isAdmin(user, db) {
    if (!user || !user.email) return false;
    if (user.email.toLowerCase() === ADMIN_EMAIL) return true;
    const roles = (db && db.staffRoles) || [];
    return roles.some(r => String(r.email || "").toLowerCase() === user.email.toLowerCase());
  }
  function requireAdmin(db) { const u = requireUser(db); if (!isAdmin(u, db)) throw err(403, "Admin access is required."); return u; }
  function requireFinance(db) {
    const u = requireAdmin(db);
    if (u.email.toLowerCase() === ADMIN_EMAIL) return u; // Owner Admin always has finance access
    const role = (db.staffRoles || []).find(r => String(r.email || "").toLowerCase() === u.email.toLowerCase());
    if (!role || !role.canFinance) throw err(403, "Finance permission is required for this staff role.");
    return u;
  }

  function userPayload(db, email) {
    const user = db.users.find(u => u.email === email);
    if (!user) return null;
    const app = [...(db.providerApplications || [])].reverse().find(a => a.email === email);
    return {
      id: email, email, phone: user.phone || "", loginIdentifier: email, name: user.name || "",
      accountType: user.accountType || null, providerStatus: app ? app.status : null, onboardingComplete: !!user.onboardingComplete
    };
  }
  function walletBalance(db, email) {
    const credits = new Set(["topup","deposit","refund","credit"]);
    return round2((db.walletTx || []).filter(t => t.email === email && ["completed","paid"].includes(t.status))
      .reduce((sum, t) => sum + (credits.has(t.kind) ? Number(t.amount) : -Number(t.amount)), 0));
  }
  function txOut(t) { return { id: t.id, description: t.description, kind: t.kind, amount: t.amount, status: t.status, createdAt: t.createdAt, method: t.method || "", reference: t.reference || "", paymentMeta: t.paymentMeta || "" }; }

  function adStatusFor(row) {
    const expired = !!(row.expiresAt && row.expiresAt <= now());
    if (expired && row.paymentStatus === "paid") return { expired, status: "expired" };
    if (row.reviewStatus === "approved" && row.paymentStatus === "paid" && !expired) return { expired, status: "active" };
    if (row.paymentStatus === "paid") return { expired, status: "pending" };
    return { expired, status: row.paymentStatus || "pending" };
  }

  function ensureDemoCatalog(db) {
    // no-op; catalog is static below
    return db;
  }

  function publicUserName(db, email) {
    const e = String(email || "").toLowerCase();
    const u = (db.users || []).find(x => String(x.email || "").toLowerCase() === e);
    return (u && (u.name || u.email)) || email || "User";
  }
  function rentalVehicles(db) { return (db.rentals && Array.isArray(db.rentals.vehicles)) ? db.rentals.vehicles : []; }
  function baraatPackages(db) { return (db.rentals && Array.isArray(db.rentals.packages)) ? db.rentals.packages : []; }

  function normalizeBookings(db) {
    db.bookings = (db.bookings || []).map(b => ({ acceptanceStatus: b.acceptanceStatus || "pending", paymentStatus: b.paymentStatus || "pending", refundStatus: b.refundStatus || "none", ...b }));
    return db.bookings;
  }

  async function route(method, path, body) {
    const db = load();
    body = body || {};
    const m = method.toUpperCase();
    const urlObj = new URL(path, "http://local");
    const pathname = urlObj.pathname;
    const q = (k) => urlObj.searchParams.get(k) || "";
    // auth
    if (pathname === "/api/auth/register" && m === "POST") {
      const email = String(body.email || body.identifier || "").trim().toLowerCase();
      const name = String(body.name || "").trim();
      const password = String(body.password || "");
      const confirm = body.confirmPassword;
      if (!name) throw err(400, "Enter your full name.");
      if (!validGmail(email)) throw err(400, "Enter a valid Gmail address (name@gmail.com).");
      if (password.length < 6) throw err(400, "Password must be at least 6 characters.");
      if (confirm !== undefined && String(confirm) !== password) throw err(400, "Passwords do not match.");
      if (db.users.find(u => u.email === email)) throw err(400, "An account with this Gmail address already exists. Please log in.");
      const salt = Math.random().toString(36).slice(2);
      const passwordHash = await hashPassword(password, salt);
      db.users.push({ email, name, phone:"", passwordHash, passwordSalt: salt, accountType: null, onboardingComplete: false, createdAt: now() });
      save(db);
      return { success: true, user: userPayload(db, email), message: "Account created. Log in with your Gmail and password." };
    }
    if (pathname === "/api/auth/quick-admin" && m === "POST") {
      ensureAdminRecord(db);
      const admin = db.users.find(u => u.email === ADMIN_EMAIL);
      admin.accountType = "admin"; admin.onboardingComplete = true;
      const salt = Math.random().toString(36).slice(2);
      admin.passwordSalt = salt;
      admin.passwordHash = await hashPassword(ADMIN_PASSWORD, salt);
      save(db);
      setSession(ADMIN_EMAIL);
      return { user: userPayload(db, ADMIN_EMAIL), session: { email: ADMIN_EMAIL } };
    }
    if (pathname === "/api/auth/quick-mechanic" && m === "POST") {
      let mech = db.users.find(u => u.email === QUICK_MECHANIC_EMAIL);
      if (!mech) {
        mech = { email: QUICK_MECHANIC_EMAIL, name: "Mechanic Workspace", phone: "", accountType: "provider", onboardingComplete: true, passwordHash: "plain:mechanic-local-session", createdAt: now() };
        db.users.push(mech);
      } else {
        mech.accountType = "provider"; mech.onboardingComplete = true;
      }
      // Intentionally no providerApplications entry added here, so no fake provider is listed in Nearby Providers.
      save(db);
      setSession(QUICK_MECHANIC_EMAIL);
      return { user: userPayload(db, QUICK_MECHANIC_EMAIL), session: { email: QUICK_MECHANIC_EMAIL } };
    }
    if (pathname === "/api/auth/login" && m === "POST") {
      const email = String(body.identifier || body.email || "").trim().toLowerCase();
      const password = String(body.password || "");
      if (!email) throw err(400, "Enter your Gmail address.");
      if (!password) throw err(400, "Enter your password.");
      const user = db.users.find(u => u.email === email);
      if (!user) throw err(401, "Incorrect Gmail or password.");
      const ok = await verifyPassword(password, user.passwordSalt || "", user.passwordHash || "");
      if (!ok) throw err(401, "Incorrect Gmail or password.");
      if (email === ADMIN_EMAIL) { user.accountType = "admin"; user.onboardingComplete = true; }
      // upgrade legacy/plain to hashed
      if (String(user.passwordHash || "").startsWith("plain:")) { user.passwordSalt = Math.random().toString(36).slice(2); user.passwordHash = await hashPassword(password, user.passwordSalt); save(db); }
      setSession(email);
      return { user: userPayload(db, email), session: { email } };
    }
    if (pathname === "/api/auth/sign-out" && m === "POST") { clearSession(); return { success: true }; }
    if (pathname === "/api/auth/get-session" && m === "GET") {
      const email = currentEmail(); const p = email ? userPayload(db, email) : null;
      if (email && !p) { clearSession(); return { user: null, session: null }; }
      return { user: p, session: p ? { email } : null };
    }
    if (pathname === "/api/me" && m === "GET") {
      const user = requireUser(db);
      return { user: userPayload(db, user.email), isAdmin: isAdmin(user, db) };
    }
    if (pathname === "/api/auth/update-user" && m === "POST") {
      const user = requireUser(db);
      const name = String(body.name || "").trim();
      if (!name) throw err(400, "Enter a name.");
      user.name = name; save(db);
      return { success: true, user: userPayload(db, user.email) };
    }
    if (pathname === "/api/onboarding/account-type" && m === "POST") {
      const user = requireUser(db);
      const accountType = String(body.accountType || "").trim().toLowerCase();
      if (!["customer","service","provider","seller","mechanic"].includes(accountType)) throw err(400, "Choose a valid account type.");
      user.accountType = accountType; save(db);
      return { success: true, user: userPayload(db, user.email) };
    }
    if (pathname === "/api/onboarding/complete" && m === "POST") {
      const user = requireUser(db); user.onboardingComplete = true; save(db);
      return { success: true, user: userPayload(db, user.email) };
    }

    // vehicles
    if (pathname === "/api/vehicles" && m === "GET") {
      const user = requireUser(db);
      return (db.vehicles || []).filter(v => v.email === user.email).sort((a,b)=>b.createdAt-a.createdAt).map(v => ({ id:v.id,type:v.type,make:v.make,model:v.model,year:v.year }));
    }
    if (pathname === "/api/vehicles" && m === "POST") {
      const user = requireUser(db);
      const item = { id: uid(), email:user.email, type:String(body.type||"car").trim()||"car", make:String(body.make||"").trim(), model:String(body.model||"").trim(), year:String(body.year||"").trim(), createdAt: now() };
      if (!item.make || !item.model) throw err(400, "Add a make and model.");
      db.vehicles.push(item); save(db); return item;
    }
    let vm = path.match(/^\/api\/vehicles\/([^/]+)$/);
    if (vm && m === "PUT") {
      const user = requireUser(db); const id = decodeURIComponent(vm[1]);
      const v = (db.vehicles||[]).find(x => x.id === id && x.email === user.email);
      if (!v) throw err(404, "Vehicle not found.");
      v.type = String(body.type||v.type).trim()||"car"; v.make = String(body.make||"").trim(); v.model = String(body.model||"").trim(); v.year = String(body.year||"").trim();
      if (!v.make || !v.model) throw err(400, "Add a make and model.");
      save(db); return { success: true };
    }
    if (vm && m === "DELETE") {
      const user = requireUser(db); const id = decodeURIComponent(vm[1]);
      const before = db.vehicles.length; db.vehicles = (db.vehicles||[]).filter(x => !(x.id === id && x.email === user.email));
      if (db.vehicles.length === before) throw err(404, "Vehicle not found.");
      save(db); return { success: true };
    }

    // wallet
    if (pathname === "/api/wallet" && m === "GET") {
      const user = requireUser(db);
      const tx = (db.walletTx||[]).filter(t => t.email === user.email).sort((a,b)=>b.createdAt-a.createdAt).map(txOut);
      return { balance: walletBalance(db, user.email), transactions: tx, fees: feePayload(db) };
    }
    if (pathname === "/api/wallet/deposits" && m === "POST") {
      const user = requireUser(db);
      const amount = round2(body.amount);
      if (!(amount > 0)) throw err(400, "Enter an amount greater than zero.");
      const method = String(body.method || "demo").trim().toLowerCase();
      const allowed = ["bank","easypaisa","jazzcash","card","demo"];
      if (!allowed.includes(method)) throw err(400, "Choose a valid payment method.");
      let description = "Wallet top-up (demo)";
      let reference = "";
      let paymentMeta = "";
      if (method === "card") {
        const cardName = String(body.cardName || "").trim();
        const cardNumber = String(body.cardNumber || "").replace(/\D+/g, "");
        const cardExpiry = String(body.cardExpiry || "").trim();
        const cardCvv = String(body.cardCvv || "").replace(/\D+/g, "");
        if (cardName.length < 2) throw err(400, "Enter the card holder name.");
        if (cardNumber.length < 12 || cardNumber.length > 19) throw err(400, "Enter a valid card number.");
        if (!/^(0[1-9]|1[0-2])\/?([0-9]{2})$/.test(cardExpiry)) throw err(400, "Enter card expiry as MM/YY.");
        if (cardCvv.length < 3 || cardCvv.length > 4) throw err(400, "Enter a valid 3-4 digit CVV.");
        const last4 = cardNumber.slice(-4);
        description = `Wallet top-up (card **** ${last4})`;
        reference = `**** **** **** ${last4}`;
        paymentMeta = cardName;
        // cardCvv is validated but NEVER stored
      } else if (method === "easypaisa" || method === "jazzcash") {
        const mobile = String(body.mobileNumber || body.accountNumber || "").replace(/\D+/g, "");
        if (mobile.length < 10 || mobile.length > 13) throw err(400, `Enter a valid ${method === "easypaisa" ? "EasyPaisa" : "JazzCash"} mobile/account number.`);
        const accountName = String(body.accountName || "").trim();
        description = `Wallet top-up (${method === "easypaisa" ? "EasyPaisa" : "JazzCash"} ${mobile.slice(-4).padStart(mobile.length, "*")})`;
        reference = mobile;
        paymentMeta = accountName;
      } else if (method === "bank") {
        const accountName = String(body.accountName || "").trim();
        const bankName = String(body.bankName || "").trim();
        const accountNumber = String(body.accountNumber || "").trim();
        const referenceNo = String(body.referenceNo || "").trim();
        if (accountName.length < 2) throw err(400, "Enter the bank account holder name.");
        if (bankName.length < 2) throw err(400, "Enter the bank name.");
        if (accountNumber.length < 6) throw err(400, "Enter a valid bank account / IBAN number.");
        description = `Wallet top-up (bank transfer${bankName ? " - " + bankName : ""})`;
        reference = referenceNo || accountNumber;
        paymentMeta = accountName;
      }
      const t = { id: uid(), email:user.email, description, kind:"topup", amount, status:"completed", createdAt: now(), relatedType:"wallet", relatedId:"", method, reference, paymentMeta };
      db.walletTx.push(t); save(db);
      return { success:true, status:"completed", balance: walletBalance(db,user.email), transactionId:t.id, method, message:"Money added to your wallet (frontend demo record)." };
    }

    // provider applications
    if (pathname === "/api/provider-applications" && m === "POST") {
      const user = requireUser(db);
      const existingApp = (db.providerApplications||[]).find(a => String(a.email||"").toLowerCase() === user.email.toLowerCase());
      const item = {
        id: existingApp ? existingApp.id : uid(), email:user.email, fullName:String(body.fullName||"").trim(), businessName:String(body.businessName||"").trim(),
        contactNumber:String(body.contactNumber||"").trim(), location:String(body.location||"").trim(), city:String(body.city||"").trim(),
        area:String(body.area||"").trim(), tagline:String(body.tagline||"").trim(), workingHours:String(body.workingHours||"").trim(), availability:String(body.availability||"Available").trim(),
        serviceCategories: Array.isArray(body.serviceCategories)?body.serviceCategories:[], vehicleCategories: Array.isArray(body.vehicleCategories)?body.vehicleCategories:[],
        description:String(body.description||"").trim(), serviceCharges:Number(body.serviceCharges||0), checkingCharges:Number(body.checkingCharges||0), travelCharges:Number(body.travelCharges||0),
        logo: (typeof body.logo === "string" && body.logo.startsWith("data:image/") && body.logo.length < 700000) ? body.logo : (existingApp && !body.logo ? existingApp.logo : ""),
        status:"pending", createdAt: existingApp ? existingApp.createdAt : now()
      };
      if (!item.fullName || !item.businessName || !item.contactNumber || !item.city || !item.location) throw err(400, "Fill your name, shop name, contact number, city and full address.");
      if (item.description.length < 10) throw err(400, "Business description kam az kam 10 characters likhein.");
      if (![item.serviceCharges, item.checkingCharges, item.travelCharges].every(n => Number.isFinite(n) && n >= 0)) throw err(400, "Charges valid non-negative amounts hone chahiye.");
      user.accountType = "provider";
      if (existingApp) { Object.assign(existingApp, item); save(db); return existingApp; }
      db.providerApplications.push(item); save(db); return item;
    }
    if (pathname === "/api/provider-applications" && m === "GET") {
      const user = requireUser(db);
      const apps = (db.providerApplications||[]).filter(a => a.email===user.email).sort((a,b)=>b.createdAt-a.createdAt);
      return { applications: apps };
    }
    if (pathname === "/api/admin/providers" && m === "GET") {
      requireAdmin(db);
      return (db.providerApplications||[]).slice().sort((a,b)=>b.createdAt-a.createdAt).map(a => ({
        id:a.id, email:a.email, fullName:a.fullName, businessName:a.businessName, contactNumber:a.contactNumber, location:a.location, city:a.city,
        area:a.area||"", tagline:a.tagline||"", workingHours:a.workingHours||"", availability:a.availability||"Available",
        serviceCategories:a.serviceCategories||[], vehicleCategories:a.vehicleCategories||[], description:a.description, serviceCharges:a.serviceCharges,
        checkingCharges:a.checkingCharges, travelCharges:a.travelCharges, logo:a.logo||"", status:a.status
      }));
    }
    const provReview = path.match(/^\/api\/admin\/providers\/([^/]+)\/review$/);
    if (provReview && m === "POST") {
      requireAdmin(db);
      const action = String(body.action||"").toLowerCase();
      if (!["approve","reject"].includes(action)) throw err(400, "Choose approve or reject.");
      const app = (db.providerApplications||[]).find(a => a.id === decodeURIComponent(provReview[1]));
      if (!app) throw err(404, "Application not found.");
      app.status = action === "approve" ? "approved" : "rejected"; save(db);
      return { success:true, status: app.status };
    }

    // mechanics (approved providers)
    if (pathname === "/api/mechanics" && m === "GET") {
      requireUser(db);
      return (db.providerApplications||[]).filter(a => a.status === "approved").sort((a,b)=>b.createdAt-a.createdAt).map(a => ({
        id:a.id, name:a.businessName || a.fullName, city:a.city, area:a.area||"", tagline:a.tagline||"", workingHours:a.workingHours||"", availability:a.availability||"Available", categories:a.serviceCategories||[], description:a.description,
        serviceCharges:a.serviceCharges, checkingCharges:a.checkingCharges, travelCharges:a.travelCharges, logo:a.logo||"",
        paymentMethods:["Cash","JazzCash","Easypaisa","Bank Transfer"]
      }));
    }

    // bookings
    if (pathname === "/api/bookings" && m === "GET") {
      const user = requireUser(db); normalizeBookings(db);
      return realBookingsList(db).filter(b => b.customerEmail === user.email || b.providerEmail === user.email || isAdmin(user, db))
        .sort((a,b)=>b.createdAt-a.createdAt)
        .map(b => ({ id:b.id, customerEmail:b.customerEmail, providerEmail:b.providerEmail, service:b.service, amount:b.amount, bookingFee:b.bookingFee, acceptanceStatus:b.acceptanceStatus, paymentStatus:b.paymentStatus, refundStatus:b.refundStatus, createdAt:b.createdAt }));
    }
    if (pathname === "/api/bookings" && m === "POST") {
      const user = requireUser(db);
      const mechanicId = String(body.mechanicId||"").trim();
      const problem = String(body.problem||"").trim();
      const amount = round2(body.amount);
      const mech = (db.providerApplications||[]).find(a => a.id === mechanicId && a.status === "approved");
      if (!mech) throw err(404, "Mechanic not found.");
      if (!problem) throw err(400, "Describe the vehicle problem.");
      const feePct = Number(feePayload(db).bookingFeePercent || 2);
      const fee = round2(Math.max(0, amount) * feePct / 100);
      const booking = { id: uid(), customerEmail:user.email, providerEmail:mech.email, mechanicId: mech.id, service: problem, amount, bookingFee: fee, acceptanceStatus:"pending", paymentStatus:"pending", refundStatus:"none", createdAt: now() };
      db.bookings.push(booking); save(db);
      return { id: booking.id, status:"pending", bookingFee: fee, bookingFeePercent: feePct, paymentMethods:["Cash","JazzCash","Easypaisa","Bank Transfer"] };
    }
    const bAccept = path.match(/^\/api\/bookings\/([^/]+)\/accept$/);
    if (bAccept && m === "POST") {
      const user = requireUser(db); const b = (db.bookings||[]).find(x=>x.id===decodeURIComponent(bAccept[1]));
      if (!b) throw err(404,"Booking not found."); if (b.providerEmail !== user.email && !isAdmin(user, db)) throw err(403,"Only the assigned mechanic can accept this request.");
      b.acceptanceStatus = "accepted"; save(db); return { success:true, acceptanceStatus:"accepted" };
    }
    const bReject = path.match(/^\/api\/bookings\/([^/]+)\/reject$/);
    if (bReject && m === "POST") {
      const user = requireUser(db); const b = (db.bookings||[]).find(x=>x.id===decodeURIComponent(bReject[1]));
      if (!b) throw err(404,"Booking not found."); if (b.providerEmail !== user.email && !isAdmin(user, db)) throw err(403,"Only the assigned mechanic can reject this request.");
      if (b.paymentStatus === "paid") throw err(400,"Paid bookings cannot be rejected. Request a refund instead.");
      b.acceptanceStatus = "rejected"; save(db); return { success:true, acceptanceStatus:"rejected" };
    }
    const bPay = path.match(/^\/api\/bookings\/([^/]+)\/pay-fee$/);
    if (bPay && m === "POST") {
      const user = requireUser(db); const b = (db.bookings||[]).find(x=>x.id===decodeURIComponent(bPay[1]));
      if (!b) throw err(404,"Booking not found."); if (b.customerEmail !== user.email) throw err(403,"Only the customer can pay this booking fee.");
      if (b.paymentStatus === "paid") return { success:true, status:"paid", message:"Booking fee already paid." };
      if (b.acceptanceStatus !== "accepted") throw err(400,"The mechanic must accept the request before payment.");
      const fee = Number(b.bookingFee || 0); const bal = walletBalance(db, user.email);
      if (bal < fee) throw err(400,"Insufficient wallet balance.", { code:"INSUFFICIENT_BALANCE", balance:bal, required:fee });
      db.walletTx.push({ id:uid(), email:user.email, description:`Booking fee (${feePayload(db).bookingFeePercent}%) - ${String(b.service||'').slice(0,40)}`, kind:"deduction", amount:fee, status:"completed", createdAt: now(), relatedType:"booking", relatedId:b.id });
      b.paymentStatus = "paid"; b.paidAt = now(); save(db);
      return { success:true, status:"paid", balance: walletBalance(db,user.email), message:"Booking confirmed. Fee deducted from wallet." };
    }

    // marketplace
    if (pathname === "/api/marketplace/listings" && m === "GET") {
      requireUser(db);
      return (db.ads || []).filter(a => adStatusFor(a).status === "active")
        .sort((a, b) => (b.createdAt || 0) - (a.createdAt || 0))
        .map(a => ({ id: a.id, ownerEmail: a.ownerEmail, ownerName: publicUserName(db, a.ownerEmail), category: a.category, title: a.title, description: a.description || "", images: a.images || [], listedPrice: a.listedPrice, fee: a.fee, status: adStatusFor(a).status, createdAt: a.createdAt }));
    }
    const adGet = path.match(/^\/api\/marketplace\/ads\/([^/]+)$/);
    if (adGet && m === "GET") {
      requireUser(db);
      const ad = (db.ads||[]).find(a => String(a.id) === decodeURIComponent(adGet[1]));
      if (!ad) throw err(404, "Ad not found.");
      const st = adStatusFor(ad);
      return { id:ad.id, ownerEmail:ad.ownerEmail, ownerName: publicUserName(db, ad.ownerEmail), category:ad.category, title:ad.title, description:ad.description||"", images:ad.images||[], listedPrice:ad.listedPrice, fee:ad.fee, paymentStatus:ad.paymentStatus, reviewStatus:ad.reviewStatus, status: st.status, expired: st.expired, createdAt: ad.createdAt, expiresAt: ad.expiresAt || null };
    }
    if (pathname === "/api/marketplace/my-ads" && m === "GET") {
      const user = requireUser(db);
      return (db.ads||[]).filter(a=>a.ownerEmail===user.email).sort((a,b)=>b.createdAt-a.createdAt).map(a => {
        const st = adStatusFor(a);
        return { id:a.id, category:a.category, title:a.title, description:a.description||"", images:a.images||[], listedPrice:a.listedPrice, fee:a.fee, paymentStatus:a.paymentStatus, reviewStatus:a.reviewStatus, expiresAt:a.expiresAt||null, expired:st.expired, rerunPaid:!!a.rerunPaid, rerunOf:a.rerunOf||"", status:st.status, createdAt:a.createdAt };
      });
    }
    if (pathname === "/api/marketplace/ads" && m === "POST") {
      const user = requireUser(db);
      const rawCategory = String(body.category||"car").toLowerCase();
      const category = ["car", "bike", "part"].includes(rawCategory) ? rawCategory : "car";
      const title = String(body.title||"").trim();
      const description = String(body.description||"").trim();
      const price = round2(body.price);
      let images = Array.isArray(body.images) ? body.images.filter(x=>typeof x==='string' && x.startsWith('data:image/') && x.length < 2500000).slice(0,5) : [];
      if (!title || !(price > 0)) throw err(400,"Title and a valid price are required.");
      const fee = adListingFee(db, category, price);
      const ad = { id:uid(), ownerEmail:user.email, category, title, description, images, listedPrice:price, fee, paymentStatus:"pending", reviewStatus:"pending", expiresAt:null, rerunOf:"", rerunPaid:false, createdAt: now() };
      db.ads.push(ad); save(db);
      return { id: ad.id, fee, status:"pending_payment", message:"Listing created. Pay the fee to publish." };
    }
    const adPay = path.match(/^\/api\/marketplace\/ads\/([^/]+)\/pay$/);
    if (adPay && m === "POST") {
      const user = requireUser(db); const ad = (db.ads||[]).find(a=>a.id===decodeURIComponent(adPay[1]) && a.ownerEmail===user.email);
      if (!ad) throw err(404,"Ad not found.");
      if (ad.paymentStatus === "paid") return { success:true, status:"paid", message:"Fee already paid." };
      const fee = Number(ad.fee||0); const bal = walletBalance(db, user.email);
      if (bal < fee) throw err(400,"Insufficient wallet balance.", { code:"INSUFFICIENT_BALANCE", balance:bal, required:fee });
      db.walletTx.push({ id:uid(), email:user.email, description:`Listing fee - ${String(ad.title||'').slice(0,40)}`, kind:"deduction", amount:fee, status:"completed", createdAt: now(), relatedType:"ad", relatedId:ad.id });
      const duration = Number(settings(db).ad_duration_days || 30);
      ad.paymentStatus = "paid"; ad.paidAt = now(); ad.reviewStatus = "pending"; ad.expiresAt = now() + duration*86400;
      save(db);
      return { success:true, status:"paid", balance: walletBalance(db,user.email), message:"Payment successful. Your ad was submitted for review." };
    }
    const adRerun = path.match(/^\/api\/marketplace\/ads\/([^/]+)\/rerun$/);
    if (adRerun && m === "POST") {
      const user = requireUser(db); const ad = (db.ads||[]).find(a=>a.id===decodeURIComponent(adRerun[1]) && a.ownerEmail===user.email);
      if (!ad) throw err(404,"Ad not found.");
      const expired = !!(ad.expiresAt && ad.expiresAt <= now());
      if (!expired) throw err(400,"Only expired ads can be rerun.");
      const fee = adRerunFee(db, ad.listedPrice); const bal = walletBalance(db, user.email);
      if (bal < fee) throw err(400,"Insufficient wallet balance.", { code:"INSUFFICIENT_BALANCE", balance:bal, required:fee });
      db.walletTx.push({ id:uid(), email:user.email, description:`Ad rerun fee - ${String(ad.title||'').slice(0,40)}`, kind:"deduction", amount:fee, status:"completed", createdAt: now(), relatedType:"ad", relatedId:ad.id });
      const duration = Number(settings(db).rerun_duration_days || 30);
      ad.paymentStatus = "paid"; ad.paidAt = now(); ad.reviewStatus = "pending"; ad.expiresAt = now() + duration*86400; ad.rerunPaid = true; ad.rerunOf = ad.id;
      save(db);
      return { success:true, status:"paid", balance: walletBalance(db,user.email), fee, message:"Rerun payment successful. Your ad is pending review again." };
    }

    // rentals (user-created, frontend-only local data)
    if (pathname === "/api/rentals/vehicles" && m === "GET") { requireUser(db); return rentalVehicles(db); }
    if (pathname === "/api/rentals/packages" && m === "GET") { requireUser(db); return baraatPackages(db); }
    if (pathname === "/api/rentals/vehicles" && m === "POST") {
      const user = requireUser(db); if (!db.rentals) db.rentals = { vehicles: [], packages: [], bookings: [] };
      const title = String(body.title || body.name || "").trim();
      const dailyRate = round2(body.dailyRate);
      if (!title) throw err(400, "Enter the car/vehicle title.");
      if (!(dailyRate > 0)) throw err(400, "Enter a valid daily rate.");
      const item = { id: uid(), ownerEmail: user.email, ownerName: user.name || user.email, title, make: String(body.make||"").trim(), model: String(body.model||"").trim(), year: String(body.year||"").trim(), city: String(body.city||"").trim(), seats: String(body.seats||"").trim(), transmission: String(body.transmission||"").trim(), dailyRate, available: body.available !== false, createdAt: now() };
      db.rentals.vehicles.push(item); save(db); return { success:true, vehicle: item, message:"Rental car saved." };
    }
    if (pathname === "/api/rentals/packages" && m === "POST") {
      const user = requireUser(db); if (!db.rentals) db.rentals = { vehicles: [], packages: [], bookings: [] };
      const title = String(body.title || body.name || "").trim();
      const price = round2(body.price);
      const description = String(body.description || "").trim();
      const duration = String(body.duration || "").trim();
      if (!title) throw err(400, "Enter a package name.");
      if (!(price > 0)) throw err(400, "Enter a valid package price.");
      const item = { id: uid(), ownerEmail: user.email, ownerName: user.name || user.email, title, description, duration, price, available: body.available !== false, createdAt: now() };
      db.rentals.packages.push(item); save(db); return { success:true, package: item, message:"Baraat package saved." };
    }
    const rentalVehicleDel = path.match(/^\/api\/rentals\/vehicles\/([^/]+)$/);
    if (rentalVehicleDel && m === "DELETE") {
      const user = requireUser(db); const id = decodeURIComponent(rentalVehicleDel[1]);
      const before = (db.rentals?.vehicles||[]).length;
      db.rentals.vehicles = (db.rentals?.vehicles||[]).filter(v => !(String(v.id) === id && String(v.ownerEmail||"").toLowerCase() === user.email.toLowerCase()));
      if (db.rentals.vehicles.length === before) throw err(404, "Rental car not found (or not yours).");
      save(db); return { success:true };
    }
    const rentalPackageDel = path.match(/^\/api\/rentals\/packages\/([^/]+)$/);
    if (rentalPackageDel && m === "DELETE") {
      const user = requireUser(db); const id = decodeURIComponent(rentalPackageDel[1]);
      const before = (db.rentals?.packages||[]).length;
      db.rentals.packages = (db.rentals?.packages||[]).filter(p => !(String(p.id) === id && String(p.ownerEmail||"").toLowerCase() === user.email.toLowerCase()));
      if (db.rentals.packages.length === before) throw err(404, "Package not found (or not yours).");
      save(db); return { success:true };
    }
    if (pathname === "/api/rentals/bookings" && m === "GET") {
      const user = requireUser(db);
      const list = (db.rentals?.bookings || []).filter(b => b.email === user.email).sort((a,b)=>b.createdAt-a.createdAt);
      return list;
    }
    if (pathname === "/api/rentals/bookings" && m === "POST") {
      const user = requireUser(db);
      if (!db.rentals) db.rentals = { vehicles: [], packages: [], bookings: [] };
      if (String(body.type||"") === "baraat") {
        const pkg = baraatPackages(db).find(p => String(p.id) === String(body.packageId||""));
        if (!pkg) throw err(400, "Select a Baraat package.");
        if (!body.eventDate) throw err(400, "Select an event date.");
        const booking = { id: uid(), email:user.email, type:"baraat", packageId: pkg.id, title: pkg.title, ownerEmail: pkg.ownerEmail || "", eventDate: String(body.eventDate), location: String(body.location||""), duration: pkg.duration || "?", price: round2(pkg.price), status:"pending", paymentStatus:"pending", createdAt: now() };
        db.rentals.bookings.push(booking); save(db);
        return { success:true, message:"Baraat package request saved (frontend demo).", booking };
      }
      const car = rentalVehicles(db).find(v => String(v.id) === String(body.carId||""));
      if (!car) throw err(400, "Select a rental car.");
      const pickup = String(body.pickupDate||""); const ret = String(body.returnDate||"");
      if (!pickup || !ret) throw err(400, "Select pickup and return dates.");
      const days = Math.max(0, Math.round((new Date(ret) - new Date(pickup)) / 86400000));
      if (!(days > 0)) throw err(400, "Return date must be after pickup date.");
      const price = round2(days * Number(car.dailyRate || 0));
      const booking = { id: uid(), email:user.email, type:"regular", carId: car.id, title: car.title, ownerEmail: car.ownerEmail || "", pickupDate: pickup, returnDate: ret, duration: days, price, status:"pending", paymentStatus:"pending", createdAt: now() };
      db.rentals.bookings.push(booking); save(db);
      return { success:true, message:"Rental booking request saved (frontend demo).", booking };
    }

    // messages (local-only threaded conversations)
    if (pathname === "/api/messages/threads" && m === "GET") {
      const user = requireUser(db);
      const me = user.email.toLowerCase();
      const msgs = (db.messages || []).filter(m => String(m.fromEmail||"").toLowerCase() === me || String(m.toEmail||"").toLowerCase() === me)
        .sort((a,b)=> (b.createdAt||0)-(a.createdAt||0));
      const map = new Map();
      for (const m of msgs) {
        const other = String(m.fromEmail||"").toLowerCase() === me ? String(m.toEmail||"") : String(m.fromEmail||"");
        const key = other + "|" + String(m.adId || "");
        if (!map.has(key)) map.set(key, { otherEmail: other, otherName: publicUserName(db, other), adId: m.adId || "", adTitle: m.adTitle || "", lastMessage: m.text || (m.audio ? "Voice message" : ""), lastAt: m.createdAt, unread: 0 });
        const th = map.get(key);
        if (!m.read && String(m.toEmail||"").toLowerCase() === me) th.unread += 1;
      }
      return Array.from(map.values());
    }
    if (pathname === "/api/messages/thread" && m === "GET") {
      const user = requireUser(db);
      const me = user.email.toLowerCase();
      const other = String(q("with") || "").trim().toLowerCase();
      const adId = String(q("adId") || "").trim();
      if (!other) throw err(400, "Select a conversation.");
      const items = (db.messages || []).filter(m => {
        const from = String(m.fromEmail||"").toLowerCase(); const to = String(m.toEmail||"").toLowerCase();
        const pair = (from === me && to === other) || (from === other && to === me);
        const adOk = !adId || String(m.adId||"") === adId;
        return pair && adOk;
      }).sort((a,b)=>(a.createdAt||0)-(b.createdAt||0)).map(m => ({ ...m, mine: String(m.fromEmail||"").toLowerCase() === me }));
      for (const m of (db.messages||[])) {
        if (String(m.toEmail||"").toLowerCase() === me && String(m.fromEmail||"").toLowerCase() === other && (!adId || String(m.adId||"") === adId)) m.read = true;
      }
      try { save(db); } catch (e) {}
      return { otherEmail: other, otherName: publicUserName(db, other), adId, messages: items };
    }
    if (pathname === "/api/messages" && m === "POST") {
      const user = requireUser(db);
      const toEmail = String(body.toEmail || "").trim().toLowerCase();
      const text = String(body.text || "").trim();
      const audio = typeof body.audio === "string" && body.audio.startsWith("data:audio/") && body.audio.length < 2500000 ? body.audio : "";
      const adId = String(body.adId || "").trim();
      const adTitle = String(body.adTitle || "").trim();
      if (!toEmail || !/^[^@\s]+@[^@\s]+\.[^@\s]+$/.test(toEmail)) throw err(400, "Message recipient is missing.");
      if (toEmail === user.email.toLowerCase()) throw err(400, "You cannot message yourself.");
      if (!text && !audio) throw err(400, "Write a message or record a voice note.");
      if (!db.users.find(u => String(u.email||"").toLowerCase() === toEmail)) throw err(404, "Recipient account was not found on this device.");
      const msg = { id: uid(), fromEmail: user.email, fromName: user.name || user.email, toEmail, toName: publicUserName(db, toEmail), text: text.slice(0, 2000), audio, adId, adTitle, createdAt: now(), read: false };
      if (!Array.isArray(db.messages)) db.messages = [];
      db.messages.push(msg);
      if (db.messages.length > 400) db.messages = db.messages.slice(-400);
      save(db);
      return { success:true, message: msg };
    }

    // ---------- ADMIN ----------
    if (pathname === "/api/admin/overview" && m === "GET") {
      requireAdmin(db);
      const realAds = (db.ads||[]).filter(a => !a.isSample);
      const sampleAdsCount = (db.ads||[]).filter(a => a.isSample).length;
      const totalUsers = db.users.length;
      const mechanics = new Set((db.providerApplications||[]).filter(a=>a.status==='approved').map(a=>a.email)).size;
      const sellers = new Set(realAds.map(a=>a.ownerEmail)).size;
      const activeAds = realAds.filter(a => { const s=adStatusFor(a); return s.status==='active'; }).length;
      const pendingAds = realAds.filter(a => a.reviewStatus==='pending' && a.paymentStatus==='paid').length;
      const rBookings = realBookingsList(db);
      const activeBookings = rBookings.filter(b=>b.acceptanceStatus==='accepted' || b.acceptanceStatus==='completed').length;
      const pendingBookings = rBookings.filter(b=>b.acceptanceStatus==='pending').length;
      const adRevenue = collectedAdRevenue(db);
      const bookingRevenue = collectedBookingRevenue(db);
      const totalRevenue = round2(adRevenue + bookingRevenue);
      const pendingAdPayments = realAds.filter(a=>a.paymentStatus!=='paid').reduce((s,a)=>s+Number(a.fee||0),0);
      const pendingBookingPayments = rBookings.filter(b=>b.paymentStatus==='pending' && b.acceptanceStatus==='accepted').reduce((s,b)=>s+Number(b.bookingFee||0),0);
      const pendingPayments = round2(pendingAdPayments + pendingBookingPayments);
      const settled = round2((db.transfers||[]).filter(t=>t.status==='successful').reduce((s,t)=>s+Number(t.amount||0),0));
      const pendingSettlement = round2((db.transfers||[]).filter(t=>['pending','processing'].includes(t.status)).reduce((s,t)=>s+Number(t.amount||0),0));
      return { totalUsers, mechanics, sellers, activeAds, sampleAdsCount, pendingAds, activeBookings, pendingBookings, totalRevenue, pendingPayments, pendingSettlements: pendingSettlement, availableForTransfer: round2(Math.max(0,totalRevenue-settled-pendingSettlement)), pendingTransfers: (db.transfers||[]).filter(t=>['pending','processing'].includes(t.status)).length, pendingAdjustments:(db.adjustments||[]).filter(a=>a.status==='pending').length, fees: feePayload(db), bankAccount: settings(db).bank_account, settlementMode: settings(db).settlement_mode };
    }

    if (pathname === "/api/admin/wallet" && m === "GET") {
      requireAdmin(db);
      const u = new URL("http://x" + path.replace(/^\/api\/admin\/wallet/,'/api/admin/wallet'));
      const search = String(u.searchParams.get("search")||"").toLowerCase();
      const selected = String(u.searchParams.get("email")||"").toLowerCase();
      const users = db.users.filter(x => !search || x.email.toLowerCase().includes(search) || String(x.name||'').toLowerCase().includes(search))
        .map(x => ({ email:x.email, name:x.name, accountType:x.accountType, balance: walletBalance(db,x.email) }));
      const transactions = selected ? (db.walletTx||[]).filter(t=>t.email===selected).sort((a,b)=>b.createdAt-a.createdAt).map(t => {
        let related = "";
        if (t.relatedType === 'ad') { const ad = (db.ads||[]).find(a=>a.id===t.relatedId); related = ad ? (ad.title + ' · ' + ad.category + ' ad') : ''; }
        else if (t.relatedType === 'booking') { const bk = (db.bookings||[]).find(b=>b.id===t.relatedId); related = bk ? bk.service : ''; }
        else if (t.relatedType === 'adjustment') { related = 'Wallet adjustment'; }
        return { id:t.id, description:t.description, kind:t.kind, amount:t.amount, status:t.status, createdAt:t.createdAt, relatedType:t.relatedType, related };
      }) : [];
      const adjustments = (db.adjustments||[]).slice().sort((a,b)=>b.createdAt-a.createdAt).map(a => ({ id:a.id, targetEmail:a.targetEmail, amount:a.amount, reason:a.reason, status:a.status, requestedBy:a.requestedBy, reviewedBy:a.reviewedBy||"", createdAt:a.createdAt }));
      return { users, selectedEmail: selected, transactions, adjustments };
    }

    if (pathname === "/api/admin/wallet/adjustments" && m === "POST") {
      const actor = requireAdmin(db);
      const target = String(body.email||"").trim().toLowerCase();
      const reason = String(body.reason||"").trim();
      const amount = Number(body.amount);
      if (!/^[^@\s]+@[^@\s]+\.[^@\s]+$/.test(target) || !reason || !amount) throw err(400, "Enter a valid user email, a non-zero amount and a reason.");
      if (!db.users.find(u=>u.email===target)) throw err(404, "User not found.");
      const item = { id:uid(), requestedBy: actor.email, reviewedBy:"", targetEmail: target, amount: round2(amount), reason, status:"pending", createdAt: now() };
      db.adjustments.push(item);
      db.staffActivity.unshift({ id:uid(), actorEmail:actor.email, action:"wallet_adjustment_requested", detail:`${item.amount>0?'+':''}${item.amount} for ${target} · ${reason}`, createdAt: now() });
      save(db); return item;
    }
    const adjReview = path.match(/^\/api\/admin\/wallet\/adjustments\/([^/]+)\/review$/);
    if (adjReview && m === "POST") {
      const actor = requireFinance(db);
      const action = String(body.action||"").toLowerCase();
      if (!['approve','reject'].includes(action)) throw err(400,'Choose approve or reject.');
      const item = (db.adjustments||[]).find(a=>a.id===decodeURIComponent(adjReview[1]));
      if (!item) throw err(404,'Adjustment request not found.');
      item.status = action === 'approve' ? 'approved' : 'rejected'; item.reviewedBy = actor.email;
      if (action === 'approve') {
        db.walletTx.push({ id:uid(), email:item.targetEmail, description:"Wallet adjustment: " + item.reason, kind: item.amount > 0 ? 'credit' : 'deduction', amount: Math.abs(item.amount), status:'completed', createdAt: now(), relatedType:'adjustment', relatedId:item.id });
      }
      db.staffActivity.unshift({ id:uid(), actorEmail:actor.email, action:'wallet_adjustment_'+action, detail:item.reason, createdAt: now() });
      save(db); return { success:true, status:item.status };
    }

    if (pathname === '/api/admin/revenue' && m === 'GET') {
      requireAdmin(db);
      const range = String(q('range')||'month');
      const ranges = { today:86400, week:7*86400, month:30*86400, all:Infinity };
      const windowSec = ranges[range] ?? ranges.month;
      const cutoff = windowSec===Infinity ? 0 : now()-windowSec;
      const inRange = (ts) => (ts||0) >= cutoff;
      const ads = (db.ads||[]).filter(a=>isPostBaselinePaid(db, a));
      const bks = realBookingsList(db).filter(b=>b.acceptanceStatus !== 'declined' && isPostBaselinePaid(db, b));
      const paidTs = (x) => Number(x.paidAt || x.createdAt || 0);
      const transactions = [];
      let carAds=0, bikeAds=0, partsAds=0, mechanicBookings=0;
      for (const a of ads) {
        const fee=Number(a.fee||0);
        if (inRange(paidTs(a))) {
          if (a.category==='car') carAds+=fee; else if (a.category==='bike') bikeAds+=fee; else partsAds+=fee;
          transactions.push({ id:a.id, date:paidTs(a), source:a.category==='car'?'Car Ads':(a.category==='bike'?'Bike Ads':'Parts Ads'), title:a.title, gross:a.listedPrice, rate:feePayload(db).carAdFeeLabel, fee, status:'paid' });
        }
      }
      for (const b of bks) { const fee=Number(b.bookingFee||0); if (inRange(paidTs(b))) mechanicBookings+=fee; if (inRange(paidTs(b))) transactions.push({ id:b.id, date:paidTs(b), source:'Mechanic Bookings', title:b.service, gross:b.amount, rate: feePayload(db).bookingFeeLabel, fee, status:'paid' }); }
      transactions.sort((a,b)=>b.date-a.date);
      const sumSince = (sec) => {
        const c = sec===Infinity?0:now()-sec;
        return round2(ads.filter(a=>paidTs(a)>=c).reduce((s,a)=>s+Number(a.fee||0),0) + bks.filter(b=>paidTs(b)>=c).reduce((s,b)=>s+Number(b.bookingFee||0),0));
      };
      return { range, totals:{ today:sumSince(86400), week:sumSince(7*86400), month:sumSince(30*86400), all:sumSince(Infinity) }, sources:{ carAds:round2(carAds), bikeAds:round2(bikeAds), partsAds:round2(partsAds), mechanicBookings:round2(mechanicBookings) }, transactions, fees: feePayload(db) };
    }

    if (pathname === '/api/admin/transfers' && m === 'GET') {
      const user = requireAdmin(db);
      const adRevenue = collectedAdRevenue(db);
      const bookingRevenue = collectedBookingRevenue(db);
      const totalEarned = round2(adRevenue + bookingRevenue);
      const settled = round2((db.transfers||[]).filter(t=>t.status==='successful').reduce((s,t)=>s+Number(t.amount||0),0));
      const pendingSettlement = round2((db.transfers||[]).filter(t=>['pending','processing'].includes(t.status)).reduce((s,t)=>s+Number(t.amount||0),0));
      const s = settings(db);
      return { totalEarned, availableForTransfer: round2(Math.max(0,totalEarned-settled-pendingSettlement)), pendingSettlement, linkedAccount: s.bank_account||'', settlementMode: s.settlement_mode||'manual', manualSupported: (s.settlement_mode||'manual')==='manual', canRequestTransfer: true, schedule: s.settlement_schedule||'', providerStatus: s.payment_provider_status||'', history: (db.transfers||[]).slice().sort((a,b)=>b.createdAt-a.createdAt).map(t=>({ id:t.id, amount:t.amount, status:t.status, requestedBy:t.requestedBy, approvedBy:t.approvedBy||'', bankAccount:t.bankAccount, note:t.note||'', createdAt:t.createdAt, updatedAt:t.updatedAt||t.createdAt })) };
    }
    if (pathname === '/api/admin/transfers' && m === 'POST') {
      const actor = requireFinance(db); const s=settings(db);
      if ((s.settlement_mode||'manual') !== 'manual') throw err(400,'Manual settlement requests are not enabled for this provider.');
      const account = String(s.bank_account||'').trim(); if (!account) throw err(400,'Link a business bank account in Settings before requesting a transfer.');
      const amount = round2(body.amount); if (!(amount>0)) throw err(400,'Enter a transfer amount greater than zero.');
      const adRevenue = collectedAdRevenue(db);
      const bookingRevenue = collectedBookingRevenue(db);
      const totalEarned = round2(adRevenue + bookingRevenue);
      const settled = round2((db.transfers||[]).filter(t=>t.status==='successful').reduce((s2,t)=>s2+Number(t.amount||0),0));
      const pendingSettlement = round2((db.transfers||[]).filter(t=>['pending','processing'].includes(t.status)).reduce((s2,t)=>s2+Number(t.amount||0),0));
      const available = round2(Math.max(0,totalEarned-settled-pendingSettlement));
      if (amount > available) throw err(400,'Amount exceeds the available balance for transfer.');
      const item = { id:uid(), amount, status:'pending', requestedBy: actor.email, approvedBy:'', bankAccount: account, note:String(body.note||''), createdAt: now(), updatedAt: now() };
      db.transfers.push(item); db.staffActivity.unshift({ id:uid(), actorEmail:actor.email, action:'transfer_requested', detail:`Rs. ${amount.toFixed(2)} to ${account}`, createdAt: now() }); save(db);
      return { ...item, availableForTransfer: round2(available-amount) };
    }
    const trStatus = path.match(/^\/api\/admin\/transfers\/([^/]+)\/status$/);
    if (trStatus && m === 'POST') {
      const actor = requireFinance(db); const status = String(body.status||'').toLowerCase();
      if (!['pending','processing','successful','failed'].includes(status)) throw err(400,'Choose a valid transfer status.');
      const t = (db.transfers||[]).find(x=>x.id===decodeURIComponent(trStatus[1])); if (!t) throw err(404,'Transfer request not found.');
      t.status=status; t.approvedBy=actor.email; t.updatedAt=now();
      db.staffActivity.unshift({ id:uid(), actorEmail:actor.email, action:'transfer_'+status, detail:`${t.amount} · ${t.id.slice(0,8)}`, createdAt: now() }); save(db);
      return { success:true, status };
    }

    if (pathname === '/api/admin/marketplace/ads' && m === 'GET') {
      requireAdmin(db);
      const ads = (db.ads||[]).slice().sort((a,b)=>b.createdAt-a.createdAt).map(a => {
        const st = adStatusFor(a);
        return { id:a.id, ownerEmail:a.ownerEmail, category:a.category, title:a.title, images:a.images||[], listedPrice:a.listedPrice, fee:a.fee, isSample:!!a.isSample, feeLabel: feePayload(db).carAdFeeLabel, paymentStatus:a.paymentStatus, reviewStatus:a.reviewStatus, expiresAt:a.expiresAt||null, expired:st.expired, rerunOf:a.rerunOf||'', rerunPaid:!!a.rerunPaid, createdAt:a.createdAt };
      });
      return { ads, fees: feePayload(db), adDurationDays: Number(settings(db).ad_duration_days||30) };
    }
    const adReview = path.match(/^\/api\/admin\/marketplace\/ads\/([^/]+)\/review$/);
    if (adReview && m === 'POST') {
      const actor = requireAdmin(db); const action = String(body.action||'').toLowerCase();
      if (!['approve','reject'].includes(action)) throw err(400,'Choose approve or reject.');
      const ad = (db.ads||[]).find(a=>a.id===decodeURIComponent(adReview[1])); if (!ad) throw err(404,'Ad not found.');
      if (action==='approve' && ad.paymentStatus !== 'paid') throw err(400,'Ad fee must be paid from the wallet before this ad can be approved and published.');
      ad.reviewStatus = action==='approve' ? 'approved' : 'rejected';
      db.staffActivity.unshift({ id:uid(), actorEmail:actor.email, action:'ad_'+action, detail: ad.title, createdAt: now() }); save(db);
      return { success:true, status: ad.reviewStatus };
    }

    if (pathname === '/api/admin/bookings' && m === 'GET') {
      requireAdmin(db);
      return { bookings: realBookingsList(db).slice().sort((a,b)=>b.createdAt-a.createdAt).map(b=>({ id:b.id, customerEmail:b.customerEmail, providerEmail:b.providerEmail, service:b.service, amount:b.amount, bookingFee:b.bookingFee, acceptanceStatus:b.acceptanceStatus, paymentStatus:b.paymentStatus, refundStatus:b.refundStatus, createdAt:b.createdAt })), bookingFeePercent: feePayload(db).bookingFeePercent };
    }
    const bStatus = path.match(/^\/api\/admin\/bookings\/([^/]+)\/status$/);
    if (bStatus && m === 'POST') {
      const actor = requireAdmin(db); const b = (db.bookings||[]).find(x=>x.id===decodeURIComponent(bStatus[1])); if (!b) throw err(404,'Booking not found.');
      const allowed = { acceptanceStatus:['pending','accepted','declined','completed'], paymentStatus:['pending','paid','refunded'], refundStatus:['none','pending','refunded'] };
      const updates = {};
      for (const k of Object.keys(allowed)) { if (body[k] !== undefined) { const v=String(body[k]).toLowerCase(); if (!allowed[k].includes(v)) throw err(400,'No valid booking status supplied.'); b[k]=v; updates[k]=v; } }
      if (!Object.keys(updates).length) throw err(400,'No valid booking status supplied.');
      db.staffActivity.unshift({ id:uid(), actorEmail:actor.email, action:'booking_status_updated', detail: Object.entries(updates).map(([k,v])=>k+'='+v).join(', '), createdAt: now() }); save(db);
      return { success:true, updates };
    }

    if (pathname === '/api/admin/staff' && m === 'GET') {
      requireAdmin(db);
      return { roles: (db.staffRoles||[]).map(r => ({ ...r, isOwner: String(r.email||'').toLowerCase() === ADMIN_EMAIL || !!r.isOwner })), activity: (db.staffActivity||[]).slice(0,100) };
    }
    if (pathname === '/api/admin/staff' && m === 'POST') {
      const actor = requireAdmin(db);
      const email = String(body.email||'').trim().toLowerCase();
      const name = String(body.name||'').trim();
      const roleName = String(body.role||'Finance staff').trim();
      if (!validGmail(email)) throw err(400, 'Enter a valid Gmail address (name@gmail.com) for the team member.');
      if (email === ADMIN_EMAIL) throw err(400, 'This Gmail is already the Owner / Admin.');
      if (!Array.isArray(db.staffRoles)) db.staffRoles = [];
      const canFinance = body.canFinance !== undefined ? !!body.canFinance : (roleName === 'Finance staff' || roleName === 'Admin');
      const existing = db.staffRoles.find(r => String(r.email||'').toLowerCase() === email);
      if (existing) {
        existing.name = name || existing.name || email; existing.role = roleName; existing.canFinance = canFinance;
      } else {
        db.staffRoles.push({ email, name: name || email, role: roleName, canFinance, createdAt: now() });
      }
      // If this Gmail already has a local account, mark it so role routing recognizes admin access immediately
      const u = db.users.find(x => String(x.email||'').toLowerCase() === email);
      if (u && !u.accountType) u.accountType = 'customer';
      if (!Array.isArray(db.staffActivity)) db.staffActivity = [];
      db.staffActivity.unshift({ id:uid(), actorEmail:actor.email, action: existing ? 'staff_role_updated' : 'staff_added', detail:`${name || email} (${email}) · ${roleName}${canFinance ? ' · Finance access' : ''}`, createdAt: now() });
      save(db);
      return { success:true, roles: db.staffRoles, message: existing ? 'Staff role updated.' : 'Team member added.' };
    }
    if (pathname === '/api/admin/staff/remove' && m === 'POST') {
      const actor = requireAdmin(db);
      const email = String(body.email||'').trim().toLowerCase();
      if (email === ADMIN_EMAIL) throw err(400, 'Owner / Admin cannot be removed.');
      db.staffRoles = (db.staffRoles||[]).filter(r => String(r.email||'').toLowerCase() !== email);
      if (!Array.isArray(db.staffActivity)) db.staffActivity = [];
      db.staffActivity.unshift({ id:uid(), actorEmail:actor.email, action:'staff_removed', detail:email, createdAt: now() });
      save(db);
      return { success:true, roles: db.staffRoles };
    }

    if (pathname === '/api/admin/settings' && m === 'GET') {
      requireAdmin(db); const s=settings(db);
      return { fees: feePayload(db), adDurationDays:Number(s.ad_duration_days||30), rerunDurationDays:Number(s.rerun_duration_days||30), linkedAccount:s.bank_account||'', settlementMode:s.settlement_mode||'manual', schedule:s.settlement_schedule||'', providerStatus:s.payment_provider_status||'', mode:'Frontend demo (no backend)' };
    }
    if (pathname === '/api/admin/settings' && (m === 'PUT' || m === 'POST')) {
      const actor = requireFinance(db); const s=settings(db);
      const map = { bankAccount:'bank_account', settlementMode:'settlement_mode', schedule:'settlement_schedule', providerStatus:'payment_provider_status', adDurationDays:'ad_duration_days', rerunDurationDays:'rerun_duration_days', carAdFeeFixed:'car_ad_fee_fixed', adRerunFeeFixed:'ad_rerun_fee_fixed', bookingFeePercent:'booking_fee_percent' };
      const updated=[]; for (const [k,col] of Object.entries(map)) { if (body[k] !== undefined) { let v = body[k]; if (col==='settlement_mode' && !['manual','automatic'].includes(String(v))) throw err(400,'Settlement mode must be manual or automatic.'); if (typeof v === 'number' && v < 0) throw err(400,'Fee and duration settings must be non-negative numbers.'); s[col]= (col.endsWith('_days')? Number(v): (typeof v==='number'? Number(v): String(v))); updated.push(col); } }
      // Keep backward-compat: old clients may send partAdFeePercent/rerunFeePercent, ignore for fixed-fee model.
      if (!updated.length) throw err(400,'No settings supplied.');
      db.settings = s; db.staffActivity.unshift({ id:uid(), actorEmail:actor.email, action:'settings_updated', detail: updated.join(', '), createdAt: now() }); save(db);
      return { success:true, updated, fees: feePayload(db) };
    }

    throw err(404, "This feature is not available in the frontend demo.");
  }

  window.AutoAidraLocalApi = {
    request(path, options) {
      const method = (options && options.method) || 'GET';
      const body = options && options.body;
      return route(method, path, body);
    },
    resetDemo() { localStorage.removeItem(DB_KEY); localStorage.removeItem(SESSION_KEY); }
  };
})();
