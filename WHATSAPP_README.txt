AutoAidra — 100% Frontend Website (Koi backend nahi, koi server nahi)
====================================================================

Live link 1 (GitHub Pages): https://tehreem123-says.github.io/autoaidra/
Live link 2 (GitHub Pages mirror): https://tehreem123-says.github.io/autoaidra-mirror/
Surge link: https://autoaidra.surge.sh
  (Surge ne account email verification ke liye pause kiya hai. tehreemramzan14@gmail.com ke inbox mein Surge verification link par click karte hi autoaidra.surge.sh foran live ho jayega — latest v11 files upload kar di gayi hain.)

- Online kholne ke liye upar wala GitHub Pages link use karein (ya mirror link).
- Ya ZIP extract kar ke "index.html" par double-click karein (file:// par bhi chalta hai).
- Na Python, na Node.js, na server.py/server.js, na localhost API chahiye.

1) ADMIN aur MECHANIC — Seedha Button Click (Password nahi lagta)
-----------------------------------------------------------------
- Welcome screen, upar Header, aur Profile page par **Admin** aur **Mechanic** buttons hain.
- Un par click karte hi Admin Dashboard ya Mechanic Dashboard seedha khul jata hai — na login form, na password, na credential box.
- Purana "Demo accounts (saved on this device)" box (admin1234 / mechanic123 / Use Admin login / Use Mechanic login) mukammal DELETE kar diya gaya hai.

2) BOSS / TEAM KO KAISE ACCESS DEIN? (Aapki Gmail ki zaroorat NAHI)
------------------------------------------------------------------
Tareeqa A (Sab se aasan):
- Boss ya team member apne phone/laptop par https://autoaidra.surge.sh khole aur **Admin** button dabaye. Bas, Admin Dashboard khul gaya.

Tareeqa B (Unki apni Gmail se):
- Admin Dashboard -> Staff ("Boss & team access") mein jaayein.
- Team member ka naam aur Gmail (maslan boss@gmail.com), role (Admin / Finance staff / Support staff) aur Finance permission chun kar "Save team member" karein.
- Phir woh shakhs apne device par "Get started" (Sign up) karke usi Gmail aur apne password se account banaye aur Log in kare — use bhi seedha Admin Dashboard milega (Finance tab ki ijazat aapki setting ke mutabiq).
- Access hatana ho to Staff list mein "Remove access" dabayein.

3) FAKE MECHANICS, FAKE PAYMENTS & BOOKINGS — SAB KHATAM (0 RECORDS)
-------------------------------------------------------------------
- 3 fake demo mechanics (Ahmed Motors, City Auto Service, Islamabad Auto Care) remove ho gaye hain — naye data se bhi aur purane browser ke localStorage se bhi (page load par auto-clean).
- Nearby Providers mein sirf asli registered + Admin-approved mechanics aate hain.
- One-click **Mechanic** button sirf aapko Mechanic Dashboard kholta hai — woh Nearby Providers mein fake mechanic ke tor par nazar NAHI aata.
- Jab tak koi asli mechanic register/approved nahi hota:
  - Mechanic bookings = 0
  - Active bookings = 0
  - Pending payments = Rs. 0
  - Revenue / Finance = Rs. 0.00 (0 fee records)
  - Bank transfers = 0 records
- Buy & Sell ke pre-added sample cars/items (Toyota Corolla, Honda Civic, Honda CG 125, Brake pads) mukammal REMOVE kar diye gaye hain — na naye browser mein aate hain na purane localStorage mein rehte hain. Sirf real seller ke listings nazar aati hain.
- Rent a Car mein pre-added cars aur Baraat packages (bp1-bp3) mukammal hata diye gaye hain — Rental service provider khud apni cars aur Baraat packages "Rent a Car" page par forms se banayega aur zaroorat par Remove karega.
- Admin Dashboard bilkul pehle wala original layout hai: 8 original tabs (Overview, Revenue, Bank Transfers, Wallet Management, Marketplace, Mechanic Bookings, Staff Management, Settings) aur plain Finance / Operations / Administration labels (buttons nahi). Mobile par tabs ek line mein horizontal scroll hote hain (koi "Admin section" dropdown nahi, koi 2-column button grid nahi), PC par left sticky sidebar. Original 3 Quick access buttons bhi wapas hain.
- Settlement bilkul Rs. 0 hi rehta hai: purane test ka Rs. 1,355 settlement aur non-zero wallet balance update par ek dafa zero ho jata hai. Shuru mein Wallet balance = Rs. 0.00, Total earned revenue = Rs. 0.00, Available for transfer = Rs. 0.00, Pending settlement = Rs. 0.00. Sirf update ke BAAD ki asli fees revenue/settlement mein jati hain.
- WALLET WAPAS PURANI WEBSITE JAISA HAI:
  - Bottom menu mein 7 items hain: Home, Services, Buy & Sell, Bookings, Messages, Profile, AutoAidra Wallet.
  - Wallet balance (Rs. ...) HAR PAGE ke upar sticky header mein hamesha nazar aata hai — hamburger menu ke andar chhupa nahi hota. Us par tap karne se Wallet khulta hai.
  - Home page par bhi Wallet card hai jisme balance likha hota hai.
  - Wallet page ka order pehle jaisa hai: Available Balance card -> Add money (Bank, EasyPaisa, JazzCash, Card — sab 4 methods kaam karte hain) -> Payment history -> How payment works.
- Language buttons (اردو / English) ab dono consistent hain, saath Urdu mein RTL layout aur right-align bhi mukammal hai.
- Voice message ab fake text nahi karta — real microphone recording kar ke playable audio note save karta hai (HTTPS par mic permission ke saath).
- Sirf asli paid listing fee (Car/Bike/Part sab Rs. 500 flat) aur asli accepted mechanic booking fee (2%, confirmation modal ke baad) Revenue mein count hoti hai.

4) REFRESH, FINANCE, BACK AUR MODAL FIXES
----------------------------------------
- Admin ka **Refresh** button ab data reload karta hai aur "Dashboard refreshed." toast dikhata hai. Page reload (F5) karne par Admin mein hi aur pichle tab mein wapas aata hai.
- Sidebar mein original 8 tabs hain; Bank Transfers tab se Settlements aur Bank Transfers ka modal khulta hai jo X/Close/Back se band hota hai.
- Settings save bina 403 error ke chalta hai.
- Back har jagah kaam karta hai:
  - Har page par "← Back" aur "Home" bar
  - Login/Signup par "← Back" button (Welcome par wapas)
  - Browser / mobile Android Back button (pehle open modal band karta hai)
  - Har modal ka X, Close/Cancel button, bahar click (backdrop), aur Escape key
  - Mobile ☰ menu open/close

5) AI ASSISTANT — SIRF URDU / ENGLISH SAWAAL
-------------------------------------------
- Ab koi Model, Make, Vehicle type, Saved vehicle ya Location field NAHI hai.
- Sirf ek box hai jisme aap Urdu, Roman Urdu ya English mein sawaal pooch sakte hain.
- Jawab bhi usi zubaan mein milta hai (Urdu likhenge to اردو mein jawab).
- Yeh browser ke andar hi offline chalta hai — koi external model ya API key nahi chahiye.

6) BUY & SELL — BIKES BHI SHAMIL
--------------------------------
- Listing type dropdown aur Browse filter dono mein **Bikes** hai.
- Fee: Car Rs. 500 fixed, Bike Rs. 500 fixed, Part bhi Rs. 500 fixed, Rerun bhi Rs. 500 fixed — kahin bhi 3% fee NAHI hai.
- Listing form sirf Sell button dabane par modal mein khulta hai (X / Back / Escape / bahar click se band hota hai).
- Ad OLX ki tarah detail page par khulti hai (photos, price, seller info, Message Seller, Email, Back). Admin approval ke baad ad Browse listings mein live hoti hai aur status saaf likha hota hai.
- Message Seller se buyer-seller chat thread banta hai (same phone/browser par seller apne account se login hokar reply kar sakta hai). Voice note asli mic recording save kar ke <audio> player mein bajta hai.

PAYMENT DEDUCTION KAISE HOTI HAI? (Local demo wallet — asli bank charge nahi)
------------------------------------------------------------------------
1) Add Money (Wallet page): 4 options hain — Bank, EasyPaisa, JazzCash, Card.
   - Bank select karne par receiving bank details + sender form dikhta hai.
   - EasyPaisa / JazzCash par mobile/account number aur sender name fields dikhte hain.
   - Card par card number validate hota hai aur save masked hota hai (**** 1234); CVV kabhi save nahi hota.
   - Ye sab LOCAL DEMO paise add karte hain — aapke asli bank/card se paisay nahi katte.
2) Ad fee deduction: Sell -> form bhar kar Continue to payment -> confirmation modal mein exact hisaab aata hai:
   Wallet balance (pehle) − Rs. 500 fee = Balance after deduction.
   "Confirm & Pay Rs. 500" dabate hi Rs. 500 wallet se kat-ti hai aur ad My ads -> Pending mein chali jati hai.
   Balance kam ho to Add Money page khul jata hai. Admin approve kare to ad Browse listings mein live hoti hai.
3) Mechanic booking fee (2%): Sirf mechanic accept karne ke BAAD aur customer ke confirmation modal ke BAAD kati hai.
4) Logo Blue theme har jagah: Ab poore app mein logo jaisa blue theme hai — deep navy blue background (#051B47), rich blue cards (#0A2B66), electric blue buttons (#0058F8) aur white text. White background kahin nahi hai (purana saved theme ho to bhi blue hi khulta hai). Intro screen par "Welcome to AutoAidra" safed (white) aur saaf nazar aata hai. Mobile Admin mein original horizontal scroll tabs se Staff Management samet har tab aasani se khulta hai (dropdown nahi).
5) MECHANIC APPROVAL, LOGO & PROVIDER FORM (?v=11)
------------------------------------------------------------------------
- Purane 8 Admin tabs wapis hain; mechanic/provider approval **Provider applications (admin)** panel mein hai jahan shop logo, owner Gmail, tagline, area, hours, charges aur filters (All / Pending / Approved / Rejected) dikhte hain. Is tak 3 raste hain: Admin -> Overview mein "Provider applications kholein" link, Services page (Admin ko wahan bhi logo aur Approve/Reject buttons miltay hain), aur Profile -> Provider Applications -> Review.
- Approve karte hi mechanic Nearby Providers / Services aur Book a mechanic dropdown mein aa jata hai. "Book this mechanic" button mechanic ko reliably pre-select karta hai.
- Provider form ke tamam fields (Tagline, Area, Working hours, Availability, description, charges, compressed logo preview) save hote hain. Dobara submit karne par naya duplicate mechanic nahi banta — purani application update hoti hai aur purana data form mein pre-fill hota hai.
- Insufficient balance par confirmation modal ka button "Add Money" banta hai aur ek hi click mein seedha Wallet Add Money par le jata hai (koi doosra modal nahi, koi deduction nahi). Booking fee modal mein repair estimate, fee aur wallet before/after bhi saaf likha aata hai.

LOGIN DETAILS (Sirf form se login karna chaho to — warna one-click button use karein)
--------------------------------------------------------------------------------
- Sign up = Get started (Full Name, Gmail, Password, Confirm Password) -> phir Log in.
- Sirf Gmail + password hai, koi OTP ya email link nahi.
- Owner Admin form login: tehreemramzan14@gmail.com / admin1234
- Seller form login: deals.autoparts@gmail.com / seller123

Important note (Data sync)
--------------------------
Yeh 100% frontend demo hai — har phone/browser ka data usi ke localStorage mein rehta hai.
Is liye ek phone par add kiya gaya mechanic/staff/booking doosre phone par khud-ba-khud nahi aata.
Purana tab open ho to hard refresh zaroor karein (PC par Ctrl+Shift+R, mobile par tab band kar ke link dobara kholein). Build assets ab ?v=11 use karte hain.
