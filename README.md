# פרויקט L09 — אתר סטטי, Cloudflare Worker ומנהרה מקומית

פרויקט זה כולל אתר סטטי ב-Cloudflare Pages/Workers (כרטיס סוכן ותפריט מסעדה אינטראקטיבי לבדיקת אלרגן אגוזים), שרת API מבוסס Cloudflare Worker, ובדיקת חשיפה של שרת מקומי באמצעות מנהרה (tunnel).

## קישורים לאפליקציה ול-API

- **אתר סטטי (Cloudflare Pages/Workers):** [https://cold-fog-a90f.inbalehre1.workers.dev](https://cold-fog-a90f.inbalehre1.workers.dev)
- **Cloudflare Worker API:** [https://inbal-l09-chef.inbalehre1.workers.dev](https://inbal-l09-chef.inbalehre1.workers.dev)
  - לדוגמה, בדיקת מנה ספציפית: `https://inbal-l09-chef.inbalehre1.workers.dev/?dish=1`
- **תיעוד נוסף במאגר:** [diagram.md](diagram.md) · [ai-usage.md](ai-usage.md)

## בדיקת המנהרה (Tunnel Test)

כחלק מהתרגיל נבדקה חשיפה של שרת HTTP מקומי הפועל על פורט `8080` ומגיש את הקובץ [local/hello.html](local/hello.html) (המציג את הכותרת `Hello from Inbal's tunnel!`). המטרה הייתה לאפשר גישה חיצונית מאובטחת (HTTPS) אל השירות המקומי מהדפדפן בלי לפתוח פורטים בנתב או ב-firewall המקומי.

## תקלות שנתקלתי בהן והפתרון

- **חסימת פורט 7844 ברשת האוניברסיטה:** בעת ניסיון להפעיל מנהרה עם `cloudflared`, החיבור נכשל מכיוון ש-Wi-Fi של האוניברסיטה חסם תעבורה יוצאת (outbound) לפורט `7844`.
- **שגיאת DNS ב-`trycloudflare.com`:** בנוסף, כתובת המנהרה של `trycloudflare.com` החזירה את השגיאה `DNS_PROBE_FINISHED_NXDOMAIN` גם כאשר בוצעה בדיקה מול שרת ה-DNS הציבורי `1.1.1.1`.
- **פתרון:** עברתי לשימוש במנהרת SSH חלופית דרך השירות `localhost.run`, שאפשרה לחשוף את פורט `8080` המקומי ללא תלות בפורט `7844` או ב-`trycloudflare.com`.

## אבטחה

לעולם לא אחשוף דרך מנהרה ציבורית סיסמאות, מפתחות API, קבצים פרטיים או מסדי נתונים ללא אימות.

## צילומי מסך (`screens/`)

להלן הפניות ל-5 צילומי המסך בתיקיית `screens/` (נכון לעכשיו רק צילומי מסך 2 ו-3 קיימים בפועל בתיקייה):

1. **צילום מסך 1 — האתר הסטטי / פריסה:** *(להשלמה — הקובץ עדיין לא הועלה לתיקיית `screens/`)*
2. **צילום מסך 2 — תגובת ה-JSON מה-Worker:** [screens/2-worker-json.png.png](screens/2-worker-json.png.png)
   ![תגובת JSON מה-Worker](screens/2-worker-json.png.png)
3. **צילום מסך 3 — כפתור הבדיקה עובד באתר מול ה-API:** [screens/3-button-works.png.jpeg](screens/3-button-works.png.jpeg)
   ![כפתור בדיקת אגוזים עובד באתר](screens/3-button-works.png.jpeg)
4. **צילום מסך 4 — בדיקת המנהרה (`hello.html`):** *(להשלמה — הקובץ עדיין לא הועלה לתיקיית `screens/`)*
5. **צילום מסך 5 — צילום מסך משלים (שגיאה / פתרון / בדיקה נוספת):** *(להשלמה — הקובץ עדיין לא הועלה לתיקיית `screens/`)*
