# the Club. — نظام الهوية البصرية

الموقع التفاعلي لـ the Club. مبني بـ React وVite، ويضم لوحة الألوان وفاحص التباين وسلم المقاسات. شعار SVG لا يحتاج إلى خط مثبت. تستخدم النصوص اللاتينية TeX Gyre Adventor 2.609 بأوجهه الأربعة الأصلية، ويظل العربي IBM Plex Sans Arabic. اقرأ [المصدر والترخيص](public/fonts/tex-gyre-adventor/NOTICE.txt). لا يتضمن المشروع خطوط ITC.

## المعاينة محليًا

يتطلب Node.js 22 أو إصدارًا متوافقًا.

```bash
npm ci
npm run dev
```

## البناء لمسار المستودع

```bash
npm run build -- --base=/the-club/
```

## النشر لاحقًا، باختيارك فقط

الموقع منشور عبر GitHub Pages؛ سير العمل لا ينشر عند الدفع تلقائيًا.

عندما تقرر النشر: ارفع **محتويات** الحزمة، بما فيها مجلد `.github`، إلى جذر فرع `main`. في **Settings → Pages** اختر **GitHub Actions**، ثم من **Actions → Deploy Vite to GitHub Pages** شغّل **Run workflow** على فرع `main`. تحقّق من عنوان الموقع في نتيجة التشغيل.
