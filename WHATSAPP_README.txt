AutoAidra — Frontend-only website (koi backend nahi chahiye)
==============================================================

Is ZIP ko extract karein aur seedha "index.html" par double-click karein.
- Koi Python, Node.js, server ya start.bat nahi chahiye.
- Koi localhost port nahi lagta. File seedha browser mein khulti hai.
- Internet hosting par bhi jaisay-hai upload ki ja sakti hai (static website).

Login (sirf Gmail + password — koi OTP ya verification link nahi):
- Naya account banane ke liye: "Get started" -> Full Name, Gmail, Password,
  Confirm Password -> Create Account -> phir usi Gmail aur password se Log in karein.
- Account type chunain: Customer (I Want a Service), Mechanic, ya Seller.
  Har role ka apna dashboard khulta hai.

Ready-made demo accounts (login screen par "Use ... login" button bhi maujood hai):
- Admin:    tehreemramzan14@gmail.com  /  admin1234
- Mechanic: ahmed.motors@gmail.com     /  mechanic123   (pehle se approved, 3 test mechanics maujood hain)
- Seller:   deals.autoparts@gmail.com  /  seller123     (sample active ads ke saath)

Booking test ka tareeqa (ek hi browser mein):
1. Customer account bana kar login karein, Wallet mein "Add Money" se demo paisay add karein,
   phir Book a Service se mechanic (maslan Ahmed Motors Workshop) ko request bhejein.
2. Sign out kar ke mechanic (ahmed.motors@gmail.com / mechanic123) se login karein aur booking "Accept" karein.
3. Dobara customer se login karein aur "Pay fee" par confirm karein — tabhi 2% booking fee wallet se kategi.

Fees (Admin -> Settings se badli ja sakti hain):
- Car ad: Rs. 500 fixed | Car Part ad: 3% | Ad rerun: 3% | Mechanic booking fee: 2% (sirf acceptance + confirmation ke baad)
- Ad tabhi public "Browse active listings" mein aata hai jab fee paid ho aur Admin ne approve kare.

Zaroori baat (Frontend Demo):
- Saara data isi browser ke localStorage mein save hota hai (koi online database nahi).
  Is liye ek hi browser mein alag-alag accounts login kar ke poora system test kar sakte hain.
  Doosre mobile/PC ya doosre browser mein data alag rahega.
- Wallet top-up, bank transfer aur payout sab demo hain — koi asli payment ya bank payout nahi hota.
- Homepage par sirf 4 main services hain: Car Repair & Maintenance, Roadside Assistance,
  Buy & Sell, Rent a Car (Regular aur Baraat packages Rentals ke andar tabs hain).
- Urdu (RTL) aur Dark Mode dono support kiye gaye hain.
