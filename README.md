**Live Website:** https://tehreem123-says.github.io/autoaidra/

# AutoAidra — Frontend-Only Website

AutoAidra is now a **100% frontend static website**. There is **no backend**, no database server, no Python/Node requirement, and no local server needed.

## How to run

1. Extract the ZIP completely (right-click → **Extract All...** on Windows so all files stay in one folder).
2. Double-click **`index.html`** to open it in Chrome, Edge, Firefox or Safari.
   - Works directly from `file://` — nothing to install and nothing to start.
   - You can also upload this folder as-is to any static host (Netlify, Vercel, GitHub Pages, cPanel, etc.).

## Demo accounts

Login uses **Gmail + password only** (no OTP, no verification email, no email link). You can also click **Get started** on the welcome screen to create your own new Gmail account, then choose your account type.

Quick-fill buttons for Admin and Mechanic are shown right on the login screen.

| Role | Gmail | Password | Where it opens |
|---|---|---|---|
| **Admin** | `tehreemramzan14@gmail.com` | `admin1234` | Admin Dashboard (8 tabs) |
| **Mechanic / Provider** (pre-approved) | `ahmed.motors@gmail.com` | `mechanic123` | Service Provider workspace |
| Mechanic 2 (pre-approved) | `cityautoservice@gmail.com` | `mechanic123` | Service Provider workspace |
| Mechanic 3 (pre-approved) | `islamabadgarage@gmail.com` | `mechanic123` | Service Provider workspace |
| **Seller** (pre-loaded with sample active ads) | `deals.autoparts@gmail.com` | `seller123` | Seller Dashboard |

To test the full booking loop on one computer: log in as a customer and book a mechanic (e.g. Ahmed Motors Workshop) → sign out → log in as `ahmed.motors@gmail.com` (`mechanic123`) and **Accept** the request → sign out → log back in as the customer and **Pay fee** (2%) from the wallet.

## How data & payments work (frontend demo)

- All data (users, sessions, vehicles, wallet balance and transactions, bookings, marketplace ads, provider applications, rental requests, admin settings) is saved in your browser's **`localStorage`** under this device/browser.
- Accounts created or actions taken in one browser profile are visible to the other logins **in that same browser profile**. Different devices or different browsers keep their own separate demo data.
- **Demo wallet only:** "Add Money" adds demo balance without charging any real card or bank account. Bank transfers, settlements and payouts in the Admin dashboard are demo records — no real money moves and nothing is paid out externally.
- Fees (editable by Admin in **Admin → Settings**):
  - **Car ad:** Rs. 500 fixed
  - **Car Part ad:** 3% of listed price
  - **Ad rerun:** 3% of listed price (for expired ads)
  - **Mechanic booking fee:** 2% of estimated repair amount — charged **only after** the mechanic accepts **and** the customer confirms payment in the on-screen confirmation modal (never a browser popup).
- Marketplace ads go live publicly only after **fee paid + admin approval**.
- Homepage shows the 4 main services: **Car Repair & Maintenance**, **Roadside Assistance**, **Buy & Sell**, and **Rent a Car** (Regular Rentals + Baraat Packages are tabs inside Rent a Car).
- English / اردو (Urdu RTL) and Light / Dark mode are supported and remembered on the device.

## Files included

- `index.html` — all pages, auth screens and modals
- `style.css` — AutoAidra styling, responsive layout, dark theme and RTL support
- `local-api.js` — browser-side data layer (`localStorage` database, auth, wallet, fees, bookings, marketplace, rentals, admin)
- `script.js` — UI logic and rendering
- `assets/` — AutoAidra logos
- `package.json` — metadata only (no dependencies, no start server script)
