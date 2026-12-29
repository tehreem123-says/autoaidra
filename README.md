**Live Website:** https://tehreem123-says.github.io/autoaidra/

Mirrors: https://tehreem123-says.github.io/autoaidra-mirror/ · https://autoaidra.surge.sh (Surge resumes instantly once the email verification link sent to `tehreemramzan14@gmail.com` is clicked)

Source code repository: https://github.com/tehreem123-says/autoaidra

# AutoAidra — Frontend-Only Static Website (No Backend)

AutoAidra is a **100% frontend static website**. There is **no backend**, no Python/Node server, no database server, and no localhost `/api` calls. All data is stored in your browser's `localStorage`.

## How to open

1. Open **https://tehreem123-says.github.io/autoaidra/** in any browser (mobile or PC), **or**
2. Open a mirror: **https://tehreem123-says.github.io/autoaidra-mirror/** or **https://autoaidra.surge.sh**, **or**
3. Download and extract the ZIP and double-click **`index.html`** (works directly on `file://`).
4. You can host this folder on any static host (Surge, GitHub Pages, Netlify, Vercel, etc.) — nothing to build or install.

> **Note on syncing:** Because there is no server, each phone/browser keeps its own local data (`localStorage`). A booking or staff member added on one phone does not automatically appear on another phone.

## Admin & Mechanic — Direct Button Open (No Password Required)

- On the welcome screen, header, and Profile page, simply tap **Admin** or **Mechanic** button.
- It opens the respective dashboard **directly** — no login/signup form, password, or credential box needed.
- The old **"Demo accounts (saved on this device)"** box and the **Use Admin / Use Mechanic login** buttons have been **deleted completely**.

## Boss / Team Access (Boss ko aapki Gmail ki zaroorat nahi)

1. **Easiest way:** Boss or any team member opens `https://autoaidra.surge.sh` on their own phone/laptop and taps the **Admin** button. Dashboard opens immediately.
2. **Using their own Gmail:** Open **Admin Dashboard → Staff → Boss & team access**, enter their name and Gmail (`name@gmail.com`), choose role (Admin / Finance staff / Support staff) and whether they can access bank transfers/settings, and click **Save team member**.
   - They can then **Sign up** on their device with that Gmail + their own password, then **Log in** — they land directly on the Admin Dashboard.
   - If their Gmail already has an account, logging in with it also opens Admin Dashboard.
   - You can remove their access anytime with **Remove access**.
   - Owner Gmail `tehreemramzan14@gmail.com` always has full access (protected, cannot be removed).

## Accounts & Login (Gmail + password only)

Login uses **Gmail + password only** (no OTP, no email verification link).
- **Get started** = Sign up (Full Name, Gmail, Password, Confirm Password) → then Log in.
- **Log in** = existing account.
- Role routing after login: Customer → Home, Mechanic → Provider dashboard, Seller → Seller dashboard, Admin/staff → Admin dashboard.

| Purpose | Gmail | Password |
|---|---|---|
| Owner Admin (form login, optional) | `tehreemramzan14@gmail.com` | `admin1234` |
| Seller (form login, optional) | `deals.autoparts@gmail.com` | `seller123` |

*(You can always skip form login for Admin/Mechanic by tapping the direct **Admin** or **Mechanic** button.)*

## Mechanics & Payments — Zero Fake Records

- The 3 pre-seeded demo mechanics (`ahmed.motors@gmail.com`, `cityautoservice@gmail.com`, `islamabadgarage@gmail.com`) have been **removed** from new data and are automatically cleaned out of existing browsers on page load.
- **Nearby Providers** only shows real mechanics who signed up as **Mechanic**, submitted their workshop application, and were **approved** by Admin.
- The one-click **Mechanic** workspace button opens a private mechanic workspace for testing and **never** adds a fake mechanic to Nearby Providers.
- **Provider form saves every field:** Name, shop name, contact, city, **Area**, full address, **Tagline**, **Working hours**, **Availability**, categories, description, charges, and **compressed shop logo** (with live preview, stored as a real `data:image/...` URL and shown on public cards and Admin review). Submitting again **updates the same application** (no duplicate shops) and re-fills your saved details when you reopen the page. Blank required fields or very short descriptions are rejected with a clear message.
- **Provider approval (logo + filters, original Admin layout kept):** Admin has the **original 8 tabs** (Overview, Revenue, Bank Transfers, Wallet Management, Marketplace, Mechanic Bookings, Staff Management, Settings) with plain Finance / Operations / Administration labels — horizontal scrollable tabs on mobile (no dropdown), left sticky sidebar on desktop. Mechanic/provider approval lives in the **Provider applications (admin)** panel with shop logo, All / Pending / Approved / Rejected filter chips, owner Gmail and Approve/Reject buttons. Open it from **Admin → Overview → "Provider applications kholein"**, from **Services** (Admin sees logos + inline Approve/Reject there too), or **Profile → Provider Applications → Review**. Approving a mechanic immediately makes them appear in **Nearby Providers / Services** and in the **Book a mechanic** dropdown (where **Book this mechanic** reliably pre-selects them).
- **Wallet restored like the old website & Rs. 0 starting balance:**
  - Bottom navigation has **7 items** (Home, Services, Buy & Sell, **Bookings**, Messages, Profile, **AutoAidra Wallet**).
  - Wallet balance chip is **always visible at the top of every page** in the sticky header (outside the hamburger menu) and tapping it opens Wallet. Home also has a **Wallet card** showing the balance.
  - Wallet page order is like the old site: **Available Balance → Add money → Payment history → How payment works**. All 4 top-up methods (Bank, EasyPaisa, JazzCash, Card) work.
  - On update, old non-zero wallet balances and old settlement figures (e.g. Rs. 1,355) reset **one time** so every wallet starts at **Rs. 0.00** and **Settlement (Available for transfer / Pending settlement / Total earned revenue) = Rs. 0.00**. Only real fees paid after the update count toward new revenue and settlement.
- **Zero fake bookings or payments:**
  - Until a real mechanic is registered and approved, **Mechanic bookings = 0**, **Active bookings = 0**, **Pending payments = Rs. 0**, **Revenue = Rs. 0**, and **Bank transfers = 0 records**.
  - Any old/orphan bookings without a real registered mechanic are removed automatically.
  - **No pre-added cars or sample ads:** Pre-seeded sample cars/listings (Toyota Corolla, Honda Civic, Honda CG 125, Brake pads) are completely removed from Buy & Sell — both on fresh installs and by cleaning old `localStorage` on page load. Only real listings created by sellers appear.
  - **No pre-added rental cars or Baraat packages:** Pre-added cars and Baraat packages (`bp1`–`bp3`) in **Rent a Car** are removed. **The rental provider creates their own cars and Baraat packages** using the forms on **Rent a Car** and can remove them anytime.
  - Revenue is counted **only** from real paid listing fees (**Rs. 500 flat** for Car, Bike and Part, and **Rs. 500 flat** for rerun) and real booking fees (**2% only after mechanic acceptance and on-screen customer confirmation**).

## Buy & Sell (Cars, Bikes & Parts)

- **Listing type** dropdown and Browse filter both include **Bikes**.
- Listing fees (flat, **no percentage/3% fees anywhere in marketplace**): **Car = Rs. 500**, **Bike = Rs. 500**, **Car Part = Rs. 500**, **Rerun = Rs. 500**.
- **OLX-style flow:** The listing form is hidden until you press **Sell** (opens a modal with X / Back / Escape / backdrop close). After Admin approval the ad appears in **Browse listings**; tapping an ad opens its **Ad details** page (photos, price, details, seller info, **Message Seller**, Email, Back).
- **Message Seller & voice notes:** Message Seller opens a buyer↔seller conversation thread saved in `localStorage`. Users on the **same device/browser** can sign in to the seller account and reply. **Record voice message** records real microphone audio and shows a playable `<audio>` player (mic/permission/storage errors are reported honestly).
- **How payment deduction works (local demo wallet only — no real bank charge):**
  1. **Add money** in **Wallet** adds demo balance to your local wallet. Four methods are shown with their details:
     - **Bank transfer:** account title, bank name, IBAN/account number + sender details form (IBAN validation).
     - **EasyPaisa** and **JazzCash:** mobile/account number and sender name fields.
     - **Card:** cardholder name, card number (12–19 digits), expiry, CVV (3–4 digits) — CVV is **never stored** and card numbers are stored **masked** (`**** **** **** 1234`, last 4 only). Demo money is clearly labeled; selecting any method **adds local demo balance, it does not charge your real bank/card**.
  2. **Listing fee deduction:** After **Sell → Continue to payment**, a confirmation modal shows the exact breakdown (`Wallet balance (before)`, `Fee deduction: − Rs. 500`, `Balance after deduction`) and next status (**Pending Admin review**). Clicking **Confirm & Pay Rs. 500** deducts Rs. 500 from the wallet, moves the ad to **My ads → Pending** / Seller **Pending** with a clear status banner, and records a deduction entry in Wallet history. If balance is insufficient, the button becomes **Add Money** and goes **straight to Wallet → Add Money** in one click (no second modal, nothing deducted). Paying an unpaid listing from Seller page uses the same breakdown modal.
  3. **Admin approval:** In **Admin → Marketplace** Admin approves the ad → it becomes **Active** and appears in **Buy & Sell → Browse listings**.
  4. **Mechanic 2% fee:** Charged **only after the mechanic accepts** a booking **and** the customer confirms in the on-screen payment modal (which shows repair estimate, fee deduction, wallet before/after, and explains the remaining repair amount is paid directly to the mechanic by Cash / EasyPaisa / JazzCash / Bank Transfer). Paying before acceptance is blocked by the local API. Revenue and Finance reflect real fees only (Rs. 0.00 when there are none).
- **Back & Sign in/out everywhere:** Prominent **← Back** on every page, **Back/Sign in/Sign out** buttons in the header, modal X/Escape/backdrop close, browser/Android Back (closes modals first, never loops). **Admin** dashboard uses the **original layout**: horizontal scrollable tab strip on mobile (no dropdown) and sticky left sidebar on desktop.
- **Logo Blue theme everywhere (`?v=11`):** The whole app uses the brand logo's blue palette — deep navy blue page background (`#051B47`), rich blue cards (`#0A2B66`), logo electric-blue buttons (`#0058F8`), and crisp white/light-blue text — **no white background anywhere**, even for previously saved theme preferences.

## AI Assistant (Urdu & English Q&A Only)

- No Model, Make, Vehicle type, Saved vehicle, or Location fields — **only a question box**.
- Ask in **English**, **Roman Urdu**, or **Urdu (اردو)** — it replies in the same language.
- Works completely offline in your browser (no external AI API or model download).

## Refresh, Finance, Back & Modals

- **Refresh** button in Admin Dashboard shows "Refreshing…" feedback and reloads the current tab's data.
- **Finance / Operations / Administration** labels are original non-button group headings, just like the original dashboard; the 8 tab buttons open every panel directly. **Transfer to Bank** modal opens and closes properly.
- **Urdu & RTL:** Both language buttons (`اردو` / `English`) work consistently, switch all `data-i18n` labels and service catalog items, and apply right-to-left layout and alignment.
- Browser reload keeps you on the Admin dashboard and restores your last selected Admin tab.
- **Back works everywhere:**
  - On-screen **← Back** bar on non-home pages and **Home** shortcut.
  - **← Back** buttons on Sign up / Log in screens returning to Welcome.
  - Browser / Android system Back button (closes open modals first, then navigates back through pages).
  - Every modal closes via its **X / Close / Cancel** button, clicking the dark backdrop, or pressing **Escape**.
  - Mobile **☰ (hamburger)** menu opens and closes cleanly.

## Files in this package

- `index.html` — full page markup
- `style.css` — styling
- `script.js` — UI logic
- `local-api.js` — browser `localStorage` data layer (`window.AutoAidraLocalApi`)
- `assets/` — logo images
- `README.md`, `WHATSAPP_README.txt`, `package.json`
