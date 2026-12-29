/* AutoAidra frontend-only local data layer.
 * Replaces /api/* backend calls with browser localStorage so the site works as a static website.
 * No real payment gateway / bank transfer is performed; wallet actions are local demo records. */
(function () {
  const DB_KEY = "autoaidra_frontend_db_v2";
  const SESSION_KEY = "autoaidra_frontend_session_v2";
  const ADMIN_EMAIL = "tehreemramzan14@gmail.com";
  const ADMIN_PASSWORD = "admin1234"; // local demo admin
  const now = () => Math.floor(Date.now() / 1000);
  const uid = () => ((typeof crypto !== "undefined" && crypto.randomUUID) ? crypto.randomUUID().replace(/-/g, "") : "id_" + Math.random().toString(36).slice(2) + Date.now().toString(36));

  function load() {
    try {
      const raw = localStorage.getItem(DB_KEY);
      if (raw) return JSON.parse(raw);
    } catch (e) {}
    return seed();
  }
  function save(db) {
    try { localStorage.setItem(DB_KEY, JSON.stringify(db)); }
    catch (e) { throw err(507, "Browser storage is full on this device. Remove some uploaded images or clear site data."); }
  }
  function freshSettings() {
    return {
      car_ad_fee_fixed: 500, part_ad_fee_percent: 3, rerun_fee_percent: 3, booking_fee_percent: 2,
      ad_duration_days: 30, rerun_duration_days: 30,
      bank_account: "AutoAidra Business Account (demo)", settlement_mode: "manual",
      settlement_schedule: "", payment_provider_status: "Frontend demo mode ? no live payouts"
    };
  }
  function seed() {
    const t = now();
    const db = {
      users: [], sessions: {}, vehicles: [], providerApplications: [], walletTx: [],
      bookings: [], ads: [], adjustments: [], transfers: [], staffRoles: [
        { email: ADMIN_EMAIL, name: "AutoAidra Admin", role: "Owner / Admin", canFinance: true, createdAt: t }
      ], staffActivity: [], settings: freshSettings(),
      rentals: { bookings: [] }
    };
    // demo admin
    db.users.push({ email: ADMIN_EMAIL, name: "AutoAidra Admin", phone: "", accountType: "admin", onboardingComplete: true, passwordHash: "plain:" + ADMIN_PASSWORD, createdAt: t });
    // demo mechanics (approved)
    const demoMechs = [
      { email: "ahmed.motors@gmail.com", name: "Ahmed Khan", business: "Ahmed Motors Workshop", city: "Karachi", loc: "Shahrah-e-Faisal, Karachi", cats: ["Engine", "Brakes", "AC"], svc: 1800, chk: 500, trv: 300, desc: "General car repair, engine diagnostics, brake service and AC work." },
      { email: "cityautoservice@gmail.com", name: "Bilal Raza", business: "City Auto Service", city: "Lahore", loc: "Liberty Market, Lahore", cats: ["Suspension", "Oil Change", "Electrical"], svc: 1500, chk: 400, trv: 250, desc: "Suspension, oil change, battery and electrical repair with mobile support." },
      { email: "islamabadgarage@gmail.com", name: "Usman Tariq", business: "Islamabad Auto Care", city: "Islamabad", loc: "I-10 Markaz, Islamabad", cats: ["Engine", "Transmission", "Towing"], svc: 2000, chk: 600, trv: 350, desc: "Engine overhaul, transmission check and emergency roadside assistance." }
    ];
    demoMechs.forEach((m, i) => {
      db.users.push({ email: m.email, name: m.name, phone: "", accountType: "provider", onboardingComplete: true, passwordHash: "plain:mechanic123", createdAt: t - (10 - i) * 3600 });
      db.providerApplications.push({
        id: "mech_demo_" + (i + 1), email: m.email, fullName: m.name, businessName: m.business, contactNumber: "0300" + String(1234567 + i).slice(0, 7),
        location: m.loc, city: m.city, serviceCategories: m.cats, vehicleCategories: ["car"], description: m.desc,
        serviceCharges: m.svc, checkingCharges: m.chk, travelCharges: m.trv, status: "approved", createdAt: t - (9 - i) * 3600
      });
    });
    // demo seller + a few approved active listings for browsing
    const sellerEmail = "deals.autoparts@gmail.com";
    db.users.push({ email: sellerEmail, name: "Deals Auto Parts", phone: "", accountType: "seller", onboardingComplete: true, passwordHash: "plain:seller123", createdAt: t - 6 * 3600 });
    const sampleAds = [
      { id: "ad_demo_car1", category: "car", title: "Toyota Corolla GLi 2018", price: 2850000, fee: 500, desc: "Clean family sedan, well maintained, registration in Lahore.\n\nCondition: Used / second-hand\nMake: Toyota\nModel: Corolla\nYear: 2018", by: 8 },
      { id: "ad_demo_car2", category: "car", title: "Honda Civic Oriel 2020", price: 4650000, fee: 500, desc: "Single owner, low mileage, genuine condition.\n\nCondition: Used / second-hand\nMake: Honda\nModel: Civic\nYear: 2020", by: 7 },
      { id: "ad_demo_part1", category: "part", title: "Brake pads (front) - Toyota Corolla 2016-2021", price: 8500, fee: round2(8500 * 0.03), desc: "New genuine front brake pads.\n\nCondition: New\nCity: Karachi\nCompatibility: Toyota Corolla 2016-2021", by: 5 }
    ];
    sampleAds.forEach((a) => {
      db.ads.push({ id: a.id, ownerEmail: sellerEmail, category: a.category, title: a.title, description: a.desc, images: [], listedPrice: a.price, fee: a.fee, paymentStatus: "paid", reviewStatus: "approved", expiresAt: t + 30 * 86400, rerunOf: "", rerunPaid: false, createdAt: t - a.by * 3600 });
    });
    save(db);
    return db;
  }

  function settings(db) { return { ...freshSettings(), ...(db.settings || {}) }; }
  function feePayload(db) {
    const s = settings(db);
    const carFixed = Number(s.car_ad_fee_fixed ?? 500);
    const partPct = Number(s.part_ad_fee_percent ?? 3);
    const rerunPct = Number(s.rerun_fee_percent ?? 3);
    const bookingPct = Number(s.booking_fee_percent ?? 2);
    return {
      carAdFeeFixed: carFixed, partAdFeePercent: partPct, rerunFeePercent: rerunPct, adFeePercent: partPct, bookingFeePercent: bookingPct,
      carAdFeeLabel: `Rs. ${carFixed} fixed`, partAdFeeLabel: `${partPct}% of listed price`, rerunFeeLabel: `${rerunPct}% of listed price`,
      bookingFeeLabel: `${bookingPct}% of booking amount`
    };
  }
  function adListingFee(db, category, price) {
    const f = feePayload(db);
    return category === "car" ? round2(f.carAdFeeFixed) : round2(Number(price || 0) * f.partAdFeePercent / 100);
  }
  function adRerunFee(db, price) { const f = feePayload(db); return round2(Number(price || 0) * f.rerunFeePercent / 100); }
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
  function isAdmin(user) { return !!user && user.email.toLowerCase() === ADMIN_EMAIL; }
  function requireAdmin(db) { const u = requireUser(db); if (!isAdmin(u)) throw err(403, "Admin access is required."); return u; }
  function requireFinance(db) {
    const u = requireAdmin(db);
    const role = (db.staffRoles || []).find(r => r.email === u.email);
    if (!role || !role.canFinance) throw err(403, "Finance permission is required.");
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
  function txOut(t) { return { id: t.id, description: t.description, kind: t.kind, amount: t.amount, status: t.status, createdAt: t.createdAt }; }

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

  const rentalVehicles = [
    { id: "rv1", title: "Toyota Corolla", make:"Toyota", model:"Corolla", year:2022, dailyRate: 8500, seats:5, transmission:"Automatic", available:true },
    { id: "rv2", title: "Honda Civic", make:"Honda", model:"Civic", year:2023, dailyRate: 10000, seats:5, transmission:"Automatic", available:true },
    { id: "rv3", title: "Suzuki Alto", make:"Suzuki", model:"Alto", year:2021, dailyRate: 5000, seats:4, transmission:"Manual", available:true },
    { id: "rv4", title: "Toyota Hiace (Group)", make:"Toyota", model:"Hiace", year:2020, dailyRate: 18000, seats:12, transmission:"Manual", available:true }
  ];
  const baraatPackages = [
    { id: "bp1", title: "Classic Baraat Package", description:"Decorated premium sedan, chauffeur, 5 hours city coverage.", price: 35000, duration:"5 hours", available:true },
    { id: "bp2", title: "Premium Baraat Package", description:"Luxury SUV with decoration, chauffeur, 8 hours coverage.", price: 65000, duration:"8 hours", available:true },
    { id: "bp3", title: "Royal Wedding Package", description:"Two decorated vehicles, chauffeur, full-day wedding coverage.", price: 120000, duration:"Full day", available:true }
  ];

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
    if (pathname === "/api/auth/login" && m === "POST") {
      const email = String(body.identifier || body.email || "").trim().toLowerCase();
      const password = String(body.password || "");
      if (!email) throw err(400, "Enter your Gmail address.");
      if (!password) throw err(400, "Enter your password.");
      const user = db.users.find(u => u.email === email);
      if (!user) throw err(401, "Incorrect Gmail or password.");
      const ok = await verifyPassword(password, user.passwordSalt || "", user.passwordHash || "");
      if (!ok) throw err(401, "Incorrect Gmail or password.");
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
      return { user: userPayload(db, user.email), isAdmin: isAdmin(user) };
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
      const t = { id: uid(), email:user.email, description:"Wallet top-up (demo)", kind:"topup", amount, status:"completed", createdAt: now(), relatedType:"wallet", relatedId:"" };
      db.walletTx.push(t); save(db);
      return { success:true, status:"completed", balance: walletBalance(db,user.email), transactionId:t.id, message:"Demo money added to your wallet." };
    }

    // provider applications
    if (pathname === "/api/provider-applications" && m === "POST") {
      const user = requireUser(db);
      const item = {
        id: uid(), email:user.email, fullName:String(body.fullName||"").trim(), businessName:String(body.businessName||"").trim(),
        contactNumber:String(body.contactNumber||"").trim(), location:String(body.location||"").trim(), city:String(body.city||"").trim(),
        serviceCategories: Array.isArray(body.serviceCategories)?body.serviceCategories:[], vehicleCategories: Array.isArray(body.vehicleCategories)?body.vehicleCategories:[],
        description:String(body.description||"").trim(), serviceCharges:Number(body.serviceCharges||0), checkingCharges:Number(body.checkingCharges||0), travelCharges:Number(body.travelCharges||0),
        status:"pending", createdAt: now()
      };
      user.accountType = "provider";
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
        id:a.id, fullName:a.fullName, businessName:a.businessName, contactNumber:a.contactNumber, location:a.location, city:a.city,
        serviceCategories:a.serviceCategories||[], vehicleCategories:a.vehicleCategories||[], description:a.description, serviceCharges:a.serviceCharges,
        checkingCharges:a.checkingCharges, travelCharges:a.travelCharges, status:a.status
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
        id:a.id, name:a.businessName || a.fullName, city:a.city, categories:a.serviceCategories||[], description:a.description,
        serviceCharges:a.serviceCharges, checkingCharges:a.checkingCharges, travelCharges:a.travelCharges,
        paymentMethods:["Cash","JazzCash","Easypaisa","Bank Transfer"]
      }));
    }

    // bookings
    if (pathname === "/api/bookings" && m === "GET") {
      const user = requireUser(db); normalizeBookings(db);
      return db.bookings.filter(b => b.customerEmail === user.email || b.providerEmail === user.email || isAdmin(user))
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
      if (!b) throw err(404,"Booking not found."); if (b.providerEmail !== user.email && !isAdmin(user)) throw err(403,"Only the assigned mechanic can accept this request.");
      b.acceptanceStatus = "accepted"; save(db); return { success:true, acceptanceStatus:"accepted" };
    }
    const bReject = path.match(/^\/api\/bookings\/([^/]+)\/reject$/);
    if (bReject && m === "POST") {
      const user = requireUser(db); const b = (db.bookings||[]).find(x=>x.id===decodeURIComponent(bReject[1]));
      if (!b) throw err(404,"Booking not found."); if (b.providerEmail !== user.email && !isAdmin(user)) throw err(403,"Only the assigned mechanic can reject this request.");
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
      b.paymentStatus = "paid"; save(db);
      return { success:true, status:"paid", balance: walletBalance(db,user.email), message:"Booking confirmed. Fee deducted from wallet." };
    }

    // marketplace
    if (pathname === "/api/marketplace/listings" && m === "GET") {
      requireUser(db);
      return (db.ads || []).filter(a => adStatusFor(a).status === "active")
        .sort((a, b) => (b.createdAt || 0) - (a.createdAt || 0))
        .map(a => ({ id: a.id, ownerEmail: a.ownerEmail, category: a.category, title: a.title, description: a.description || "", images: a.images || [], listedPrice: a.listedPrice, createdAt: a.createdAt }));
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
      const category = String(body.category||"car").toLowerCase() === "part" ? "part" : "car";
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
      ad.paymentStatus = "paid"; ad.reviewStatus = "pending"; ad.expiresAt = now() + duration*86400;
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
      ad.paymentStatus = "paid"; ad.reviewStatus = "pending"; ad.expiresAt = now() + duration*86400; ad.rerunPaid = true; ad.rerunOf = ad.id;
      save(db);
      return { success:true, status:"paid", balance: walletBalance(db,user.email), fee, message:"Rerun payment successful. Your ad is pending review again." };
    }

    // rentals (frontend-only local catalog)
    if (pathname === "/api/rentals/vehicles" && m === "GET") { requireUser(db); return rentalVehicles; }
    if (pathname === "/api/rentals/packages" && m === "GET") { requireUser(db); return baraatPackages; }
    if (pathname === "/api/rentals/bookings" && m === "GET") {
      const user = requireUser(db);
      const list = (db.rentals?.bookings || []).filter(b => b.email === user.email).sort((a,b)=>b.createdAt-a.createdAt);
      return list;
    }
    if (pathname === "/api/rentals/bookings" && m === "POST") {
      const user = requireUser(db);
      if (!db.rentals) db.rentals = { bookings: [] };
      if (String(body.type||"") === "baraat") {
        const pkg = baraatPackages.find(p => p.id === String(body.packageId||""));
        if (!pkg) throw err(400, "Select a Baraat package.");
        if (!body.eventDate) throw err(400, "Select an event date.");
        const booking = { id: uid(), email:user.email, type:"baraat", packageId: pkg.id, title: pkg.title, eventDate: String(body.eventDate), location: String(body.location||""), duration: pkg.duration || "?", price: pkg.price, status:"pending", paymentStatus:"pending", createdAt: now() };
        db.rentals.bookings.push(booking); save(db);
        return { success:true, message:"Baraat package request saved (frontend demo).", booking };
      }
      const car = rentalVehicles.find(v => v.id === String(body.carId||""));
      if (!car) throw err(400, "Select a car.");
      const pickup = String(body.pickupDate||""); const ret = String(body.returnDate||"");
      if (!pickup || !ret) throw err(400, "Select pickup and return dates.");
      const days = Math.max(0, Math.round((new Date(ret) - new Date(pickup)) / 86400000));
      if (!(days > 0)) throw err(400, "Return date must be after pickup date.");
      const price = round2(days * Number(car.dailyRate || 0));
      const booking = { id: uid(), email:user.email, type:"regular", carId: car.id, title: car.title, pickupDate: pickup, returnDate: ret, duration: days, price, status:"pending", paymentStatus:"pending", createdAt: now() };
      db.rentals.bookings.push(booking); save(db);
      return { success:true, message:"Rental booking request saved (frontend demo).", booking };
    }

    // ---------- ADMIN ----------
    if (pathname === "/api/admin/overview" && m === "GET") {
      requireAdmin(db);
      const totalUsers = db.users.length;
      const mechanics = new Set((db.providerApplications||[]).filter(a=>a.status==='approved').map(a=>a.email)).size;
      const sellers = new Set((db.ads||[]).map(a=>a.ownerEmail)).size;
      const activeAds = (db.ads||[]).filter(a => { const s=adStatusFor(a); return s.status==='active'; }).length;
      const pendingAds = (db.ads||[]).filter(a => a.reviewStatus==='pending' && a.paymentStatus==='paid').length;
      const activeBookings = (db.bookings||[]).filter(b=>b.acceptanceStatus==='accepted').length;
      const pendingBookings = (db.bookings||[]).filter(b=>b.acceptanceStatus==='pending').length;
      const adRevenue = (db.ads||[]).filter(a=>a.paymentStatus==='paid').reduce((s,a)=>s+Number(a.fee||0),0);
      const bookingRevenue = (db.bookings||[]).filter(b=>b.paymentStatus==='paid').reduce((s,b)=>s+Number(b.bookingFee||0),0);
      const totalRevenue = round2(adRevenue + bookingRevenue);
      const settled = round2((db.transfers||[]).filter(t=>t.status==='successful').reduce((s,t)=>s+Number(t.amount||0),0));
      const pendingSettlement = round2((db.transfers||[]).filter(t=>['pending','processing'].includes(t.status)).reduce((s,t)=>s+Number(t.amount||0),0));
      return { totalUsers, mechanics, sellers, activeAds, pendingAds, activeBookings, pendingBookings, totalRevenue, pendingPayments: 0, pendingSettlements: pendingSettlement, availableForTransfer: round2(Math.max(0,totalRevenue-settled-pendingSettlement)), pendingTransfers: (db.transfers||[]).filter(t=>['pending','processing'].includes(t.status)).length, pendingAdjustments:(db.adjustments||[]).filter(a=>a.status==='pending').length, fees: feePayload(db), bankAccount: settings(db).bank_account, settlementMode: settings(db).settlement_mode };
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
      const ads = (db.ads||[]).filter(a=>a.paymentStatus==='paid');
      const bks = (db.bookings||[]).filter(b=>b.paymentStatus==='paid');
      const transactions = [];
      let carAds=0, partsAds=0, mechanicBookings=0;
      for (const a of ads) { const fee=Number(a.fee||0); if (inRange(a.createdAt)) { if (a.category==='car') carAds+=fee; else partsAds+=fee; } if (inRange(a.createdAt)) transactions.push({ id:a.id, date:a.createdAt, source:a.category==='car'?'Car Ads':'Parts Ads', title:a.title, gross:a.listedPrice, rate:a.category==='car'?feePayload(db).carAdFeeLabel:feePayload(db).partAdFeeLabel, fee, status:'paid' }); }
      for (const b of bks) { const fee=Number(b.bookingFee||0); if (inRange(b.createdAt)) mechanicBookings+=fee; if (inRange(b.createdAt)) transactions.push({ id:b.id, date:b.createdAt, source:'Mechanic Bookings', title:b.service, gross:b.amount, rate: feePayload(db).bookingFeeLabel, fee, status:'paid' }); }
      transactions.sort((a,b)=>b.date-a.date);
      const sumSince = (sec) => {
        const c = sec===Infinity?0:now()-sec;
        return round2(ads.filter(a=>(a.createdAt||0)>=c).reduce((s,a)=>s+Number(a.fee||0),0) + bks.filter(b=>(b.createdAt||0)>=c).reduce((s,b)=>s+Number(b.bookingFee||0),0));
      };
      return { range, totals:{ today:sumSince(86400), week:sumSince(7*86400), month:sumSince(30*86400), all:sumSince(Infinity) }, sources:{ carAds:round2(carAds), partsAds:round2(partsAds), mechanicBookings:round2(mechanicBookings) }, transactions, fees: feePayload(db) };
    }

    if (pathname === '/api/admin/transfers' && m === 'GET') {
      const user = requireAdmin(db);
      const adRevenue = (db.ads||[]).filter(a=>a.paymentStatus==='paid').reduce((s,a)=>s+Number(a.fee||0),0);
      const bookingRevenue = (db.bookings||[]).filter(b=>b.paymentStatus==='paid').reduce((s,b)=>s+Number(b.bookingFee||0),0);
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
      const adRevenue = (db.ads||[]).filter(a=>a.paymentStatus==='paid').reduce((s2,a)=>s2+Number(a.fee||0),0);
      const bookingRevenue = (db.bookings||[]).filter(b=>b.paymentStatus==='paid').reduce((s2,b)=>s2+Number(b.bookingFee||0),0);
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
        return { id:a.id, ownerEmail:a.ownerEmail, category:a.category, title:a.title, images:a.images||[], listedPrice:a.listedPrice, fee:a.fee, feeLabel: a.category==='car'?feePayload(db).carAdFeeLabel:feePayload(db).partAdFeeLabel, paymentStatus:a.paymentStatus, reviewStatus:a.reviewStatus, expiresAt:a.expiresAt||null, expired:st.expired, rerunOf:a.rerunOf||'', rerunPaid:!!a.rerunPaid, createdAt:a.createdAt };
      });
      return { ads, fees: feePayload(db), adFeePercent: feePayload(db).partAdFeePercent, adDurationDays: Number(settings(db).ad_duration_days||30) };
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
      return { bookings: (db.bookings||[]).slice().sort((a,b)=>b.createdAt-a.createdAt).map(b=>({ id:b.id, customerEmail:b.customerEmail, providerEmail:b.providerEmail, service:b.service, amount:b.amount, bookingFee:b.bookingFee, acceptanceStatus:b.acceptanceStatus, paymentStatus:b.paymentStatus, refundStatus:b.refundStatus, createdAt:b.createdAt })), bookingFeePercent: feePayload(db).bookingFeePercent };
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
      return { roles: (db.staffRoles||[]), activity: (db.staffActivity||[]).slice(0,100) };
    }

    if (pathname === '/api/admin/settings' && m === 'GET') {
      requireAdmin(db); const s=settings(db);
      return { fees: feePayload(db), adDurationDays:Number(s.ad_duration_days||30), rerunDurationDays:Number(s.rerun_duration_days||30), linkedAccount:s.bank_account||'', settlementMode:s.settlement_mode||'manual', schedule:s.settlement_schedule||'', providerStatus:s.payment_provider_status||'', mode:'Frontend demo (no backend)' };
    }
    if (pathname === '/api/admin/settings' && (m === 'PUT' || m === 'POST')) {
      const actor = requireFinance(db); const s=settings(db);
      const map = { bankAccount:'bank_account', settlementMode:'settlement_mode', schedule:'settlement_schedule', providerStatus:'payment_provider_status', adDurationDays:'ad_duration_days', rerunDurationDays:'rerun_duration_days', carAdFeeFixed:'car_ad_fee_fixed', partAdFeePercent:'part_ad_fee_percent', rerunFeePercent:'rerun_fee_percent', bookingFeePercent:'booking_fee_percent' };
      const updated=[]; for (const [k,col] of Object.entries(map)) { if (body[k] !== undefined) { let v = body[k]; if (col==='settlement_mode' && !['manual','automatic'].includes(String(v))) throw err(400,'Settlement mode must be manual or automatic.'); if (typeof v === 'number' && v < 0) throw err(400,'Fee and duration settings must be non-negative numbers.'); s[col]= (col.endsWith('_days')? Number(v): (typeof v==='number'? Number(v): String(v))); updated.push(col); } }
      if (!updated.length) throw err(400,'No settings supplied.');
      db.settings = s; db.staffActivity.unshift({ id:uid(), actorEmail:actor.email, action:'settings_updated', detail: updated.join(', '), createdAt: now() }); save(db);
      return { success:true, updated };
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
