AutoAidra — 100% Frontend Website (Koi backend nahi, koi server nahi)
====================================================================

Live link (Primary): https://autoaidra.surge.sh
Mirror link (GitHub Pages): https://tehreem123-says.github.io/autoaidra/

- Online kholne ke liye upar wala Surge link use karein.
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
- Rent a Car mein bhi pre-added cars (Corolla, Civic, Alto, Hiace) hata diye gaye hain — jab tak koi real car add na ho list khali rahegi.
- Operations aur Administration sidebar labels bhi clickable buttons hain (Operations -> Wallet Management, Administration -> Staff Management).
- Language buttons (اردو / English) ab dono consistent hain, saath Urdu mein RTL layout aur right-align bhi mukammal hai.
- Voice message ab fake text nahi karta — real microphone recording kar ke playable audio note save karta hai (HTTPS par mic permission ke saath).
- Sirf asli paid listing fee (Car/Bike Rs. 500, Part 3%) aur asli accepted mechanic booking fee (2%, confirmation modal ke baad) Revenue mein count hoti hai.

4) REFRESH, FINANCE, BACK AUR MODAL FIXES
----------------------------------------
- Admin ka **Refresh** button ab data reload karta hai aur "Dashboard refreshed." toast dikhata hai. Page reload (F5) karne par Admin mein hi aur pichle tab mein wapas aata hai.
- Sidebar ka **Finance** label ab click hone par Revenue/Finance kholta hai. Bank Transfers ka modal bhi khulta aur X/Close/Back se band hota hai.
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
- Fee: Car Rs. 500 fixed, Bike Rs. 500 fixed, Part 3%, Rerun 3%.
- Fee AutoAidra demo wallet se confirm modal ke baad kati hai (pehle Wallet -> Add money se demo top-up kar sakte hain).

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
Purana tab open ho to ek dafa refresh (pull-to-refresh ya reload) zaroor karein.
