# MARHABA · نسخة PWA للتنصيب على الهاتف والكمبيوتر

هذه النسخة تفتح تطبيق Apps Script الحقيقي داخل غلاف PWA قابل للتثبيت. تبقى بيانات Google Sheets وصلاحيات Holcim كما هي، ولا تُخزّن بيانات التطبيق في ذاكرة PWA المؤقتة.

## ما الذي تحتاجه؟

تحتاج إلى مشروع Firebase وحساب Google يسمح لك بالنشر عليه. الغلاف قد يكون متاحاً عبر رابط `web.app`، لكن فتح محتوى التطبيق يبقى خاضعاً لتسجيل الدخول وصلاحيات رابط Apps Script الحالية.

## النشر على Firebase Hosting

1. ثبّت Node.js، ثم شغّل:
   ```bash
   npm install -g firebase-tools
   firebase login
   ```
2. أنشئ مشروعاً من Firebase Console أو استخدم مشروعاً موجوداً.
3. من داخل هذا المجلد شغّل:
   ```bash
   firebase use --add
   ```
   اختر المشروع، واكتب الاسم المختصر `production` عند طلب alias.
4. انشر الملفات:
   ```bash
   firebase deploy --only hosting
   ```
5. ستحصل على رابط مثل:
   ```text
   https://YOUR_PROJECT_ID.web.app
   ```
   أرسل هذا الرابط للمستخدمين، وليس رابط الملفات أو رابط محرر Apps Script.

## التنصيب

- Android: افتح الرابط في Chrome، ثم Install app أو Add to Home screen.
- iPhone/iPad: افتح الرابط في Safari، ثم Share ← Add to Home Screen.
- الكمبيوتر: افتح الرابط في Chrome أو Edge، ثم اضغط Install app أو أيقونة التنصيب في شريط العنوان.

## ملاحظات مهمة

- يلزم اتصال بالإنترنت لعرض البرنامج وجهات الاتصال وبيانات Google Sheets. عند انقطاع الاتصال تظهر شاشة إعادة المحاولة فقط.
- إذا طُلب تسجيل الدخول، استخدم حساب Holcim المخوّل. عند صعوبة تسجيل الدخول داخل النافذة، استخدم Open in browser وسجّل الدخول ثم أعد فتح التطبيق.
- عند تغيير رابط Apps Script، حدّث الرابط في `index.html` في مواضع `href` و`data-src`.
- بعد تعديل ملفات PWA، أعد تشغيل `firebase deploy --only hosting` وحدّث رقم `CACHE` في `sw.js`.
- هذه النسخة مناسبة للتثبيت المباشر. يمكن لاحقاً استخدام رابط PWA نفسه لإنشاء حزمة Android/AAB موثوقة لـGoogle Play.
