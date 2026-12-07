چطور متن‌ها یا دامنه را عوض کنیم
1) Node.js را از nodejs.org نصب کنید (یک بار).
2) فایل build/content.js را ویرایش کنید (SITE_URL = دامنه واقعی، شماره‌ها و متن‌ها).
3) در ترمینال VS Code داخل همین پوشه بزنید:  node build/build.js
4) صفحه‌های fa/ en/ tr/ ar/ ckb/ و sitemap.xml دوباره ساخته می‌شوند.
تلفن، ایمیل و لینک شبکه‌ها: در build/build.js بخش footer (جستجوی USERNAME).
عکس‌ها: images/README.txt
فایل‌های داخل پوشه‌های fa، en، tr، ar، ckb و sitemap.xml را دستی ویرایش نکنید؛ با هر بار build بازنویسی می‌شوند.
