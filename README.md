# Pilgrim Smart Autofill Android
Independent WebView form assistant. Select saved pilgrims and fill the official TTD form manually on demand. Uses an asynchronous JavaScript engine, field classification, dynamic rescanning, standard events and result polling. Controls that reject ordinary events remain manual. CAPTCHA, OTP, payment and booking confirmation remain manual. Build with GitHub Actions or Android Studio. Live compatibility unverified.

For authorized private local testing only, an optional `app/src/main/assets/private-filler.js` function expression accepting `{people,focusCaptcha,budgetMs}` can be supplied; it is excluded from Git. Do not distribute third-party code without permission. The public build includes only the independent engine.
