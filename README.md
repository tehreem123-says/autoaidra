**Live Website:** https://autoaidra.surge.sh

Mirror (GitHub Pages): https://tehreem123-says.github.io/autoaidra/

Source code repository: https://github.com/tehreem123-says/autoaidra

# AutoAidra — Frontend-Only Static Website (No Backend)

AutoAidra is a **100% frontend static website**. There is **no backend**, no Python/Node server, no database server, and no localhost `/api` calls. All data is stored in your browser's `localStorage`.

## How to open

1. Open **https://autoaidra.surge.sh** in any browser (mobile or PC), **or**
2. Open the mirror: **https://tehreem123-says.github.io/autoaidra/**, **or**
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
- **Zero fake bookings or payments:**
  - Until a real mechanic is registered and approved, **Mechanic bookings = 0**, **Active bookings = 0**, **Pending payments = Rs. 0**, **Revenue = Rs. 0**, and **Bank transfers = 0 records**.
  - Any old/orphan bookings without a real registered mechanic are removed automatically.
  - **No pre-added cars or sample ads:** Pre-seeded sample cars/listings (Toyota Corolla, Honda Civic, Honda CG 125, Brake pads) are completely removed from Buy & Sell — both on fresh installs and by cleaning old `localStorage` on page load. Only real listings created by sellers appear.
  - **No pre-added rental cars:** Pre-added cars in **Rent a Car** (Toyota Corolla, Honda Civic, Suzuki Alto, Toyota Hiace) are removed — the list stays empty until real vehicles are added.
  - Revenue is counted **only** from real paid listing fees (Car/Bike Rs. 500, Part 3%) and real booking fees (2% only after mechanic acceptance and on-screen confirmation).

## Buy & Sell (Cars, Bikes & Parts)

- **Listing type** dropdown and Browse filter both include **Bikes**.
- Listing fees: **Car = Rs. 500**, **Bike = Rs. 500**, **Car Part = 3%** of listed price, **Rerun = 3%**.
- Listing fees are paid from AutoAidra Wallet after an on-screen confirmation modal (demo wallet — top up demo money first if balance is 0).
- Admin reviews ads in **Admin → Marketplace** (`All / Cars / Bikes / Parts`).

## AI Assistant (Urdu & English Q&A Only)

- No Model, Make, Vehicle type, Saved vehicle, or Location fields — **only a question box**.
- Ask in **English**, **Roman Urdu**, or **Urdu (اردو)** — it replies in the same language.
- Works completely offline in your browser (no external AI API or model download).

## Refresh, Finance, Back & Modals

- **Refresh** button in Admin Dashboard shows "Refreshing…" feedback and reloads the current tab's data.
- Clicking the **Finance**, **Operations**, or **Administration** group labels opens their panels directly (Finance → Revenue, Operations → Wallet Management, Administration → Staff Management); **Transfer to Bank** modal opens and closes properly.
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
