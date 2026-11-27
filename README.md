# ENGLISH FOR UNIVERSITY — الأكاديمية الجامعية للغة الإنجليزية

**Academic English – From Learning to Professional Communication (Bachelor's Degree Edition)**  
**الإنجليزية للجامعة – من التعلّم إلى التواصل الأكاديمي والمهني (إصدار البكالوريوس)**

---

## نظرة عامة (بالعربية)

تطبيق ويب تعليمي مجاني وتفاعلي مصمم خصيصاً لطلاب البكالوريوس الناطقين بالعربية في مختلف التخصصات الجامعية ومستويات الكفاءة (CEFR A1–C1). يعمل التطبيق بالكامل عبر المتصفح دون خوادم مدفوعة أو اشتراكات، مع دعم العمل دون اتصال (PWA) وحفظ التقدم محلياً في IndexedDB.

### المكونات الرئيسية
- **اختبار تحديد المستوى (Placement Test)**: يقيس الكفاءة العامة والأكاديمية ويولد مساراً دراسياً شخصياً من 10 خطوات.
- **الوحدات التعليمية A – K**: التأسيس العام، المفردات الأكاديمية (14 مجالاً + التكرار المتباعد SM-2)، القواعد الأكاديمية، القراءة النقدية، الاستماع للمحاضرات، التحدث، الكتابة الأكاديمية ومشروع التخرج وتوثيق APA، العروض التقديمية، محو الأمية البحثية، الإنجليزية المهنية، و14 تخصصاً جامعياً.
- **التدريب على الاختبارات الدولية**: مسارات IELTS Academic و TOEFL iBT و Cambridge B2/C1 مع مؤقت وملاحظة عدم الاعتماد الرسمي.
- **الأمانة العلمية**: تدريب على إعادة الصياغة والتوثيق الصحيح وتجنب الانتحال أو تلفيق المراجع.

### التخزين المحلي والنسخ الاحتياطي (IndexedDB)
- تُحفظ جميع البيانات (الملف الشخصي بالاسم المستعار، تقدم الدروس، دفتر المفردات، التقييمات، ومسودات الكتابة) محلياً في المتصفح عبر `IndexedDB`.
- لا يُطلب بريد إلكتروني أو رقم هاتف.
- **مهم**: مسح بيانات المتصفح يزيل التقدم المحلي، ولا توجد مزامنة تلقائية بين الأجهزة في هذا الإصدار؛ لذلك استخدم **تصدير النسخة الاحتياطية (JSON)** من صفحة الملف الشخصي بانتظام.

---

## English Documentation

### 1. Project Setup & Local Development
```bash
npm install
npm run dev
```
Open `http://localhost:3000`.

To run type-checking and build for production:
```bash
npm run lint
npm run build
```

### 2. GitHub Pages Deployment
This repository includes `.github/workflows/deploy.yml` and uses `HashRouter` plus relative asset paths (`VITE_BASE_PATH=./` in `vite.config.ts`) so page refreshes never return 404 errors on repository subpaths.

1. Push the repository to GitHub (`main` branch).
2. In **Settings → Pages**, set **Source** to **GitHub Actions**.
3. Every push to `main` builds `dist/` and deploys automatically at zero cost.

### 3. Progressive Web App (PWA) Installation
- Configured via `vite-plugin-pwa` with precached offline assets, `public/icon.svg`, `pwa-192x192.png`, `pwa-512x512.png`, `pwa-maskable-512x512.png`, and `apple-touch-icon.png`.
- **Android / Desktop Chrome / Edge**: Click the **Install App** button in the sidebar or browser address bar.
- **iPad / iPhone Safari**: Tap **Install on iOS** (or Safari **Share → Add to Home Screen**).

### 4. Adding New Academic Content
All educational materials are decoupled from UI and service logic inside `src/content/`:
- `moduleA.ts`, `moduleC.ts`: Foundation and Academic Grammar lessons
- `moduleB.ts`: Academic Vocabulary items across 14 domains
- `moduleD.ts`: Academic Reading passages
- `moduleE.ts`: Academic Listening lecture tracks
- `moduleF.ts`: Academic Speaking dialogues and prompts
- `moduleG.ts`: 5-level Writing Curriculum & 14-section Graduation Project guide
- `moduleH.ts`, `moduleI.ts`, `moduleJ.ts`: Presentations, Research Literacy, Career English
- `disciplines.ts`: 14 Discipline-Specific packs (expandable by adding objects to `DISCIPLINES_CATALOG`)
- `exams.ts`: Configurable IELTS/TOEFL/Cambridge prep definitions

### 5. Future Cloud Migration Architecture
Business logic is separated from persistence through `src/services/`:
- `StorageAdapter.ts` (`IStorageAdapter` interface implemented by `IndexedDBStorageAdapter`)
- `StudentProfileService`, `StudentProgressService`, `CourseContentService`, `AssessmentService`, `VocabularyService`, `WritingAssessmentService`, `AcademicResourcesService`, `BackupRestoreService`
- `SyncService.ts` (disabled in local-first mode; ready to attach cloud auth/sync endpoints)
- `AnalyticsService.ts` (disabled by default; privacy-conscious event schema with zero PII transmission)

When migrating to a cloud backend (student accounts, cross-device sync, teacher/university dashboards), swap or extend `StorageAdapter` and `SyncService` without rewriting any learning module UI or content files.
