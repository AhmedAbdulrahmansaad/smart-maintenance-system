# 🚀 دليل النشر الشامل - نظام إدارة الصيانة الذكي
## Smart Maintenance Management System - Complete Deployment Guide

<div dir="rtl">

---

## 📋 معلومات المشروع

### تفاصيل النظام
- **اسم المشروع**: نظام متابعة الصيانة الذكي
- **المؤسسة**: جامعة الملك خالد - فرع تنومة
- **التقنيات**: React + Supabase + Tailwind CSS
- **البيئة**: Figma Make (Production Ready)

### فريق التطوير
- علي محمد علي الشهري (446819928)
- مهند يحيى الأحمري (446819931)
- محمد الشهري (446809008)
- **الدفعة**: 2025/2026
- **إشراف**: د. عبدالعزيز الشاعري

---

## 🌐 معلومات الاتصال بـ Supabase

### تفاصيل المشروع الحالي
```
Project ID: tpzqizxoazdfmhhxgwml
Project URL: https://tpzqizxoazdfmhhxgwml.supabase.co
Status: ✅ Active & Connected
```

### معلومات الاتصال
```javascript
// الموجودة في /utils/supabase/info.tsx
projectId: "tpzqizxoazdfmhhxgwml"
publicAnonKey: "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9..."
Supabase URL: https://tpzqizxoazdfmhhxgwml.supabase.co
```

**ملاحظة هامة**: جميع الاتصالات مُعدّة مسبقاً ولا تحتاج إلى تعديل!

---

## ✅ الحالة الحالية للنظام

### الميزات المكتملة 100%

#### 🔐 نظام المصادقة
- ✅ تسجيل الدخول (Email + Password)
- ✅ إنشاء حساب جديد
- ✅ تسجيل الخروج
- ✅ حفظ الجلسة
- ✅ توزيع الأدوار (موظف، مهندس، مدير)

#### 📱 الصفحات الرئيسية
1. **الصفحة الرئيسية** (`/`)
   - عرض تقديمي جذاب
   - معلومات النظام
   - إحصائيات سريعة
   
2. **تسجيل الدخول** (`/login`)
   - نموذج آمن ومحسّن
   - معالجة الأخطاء
   
3. **إنشاء حساب** (`/register`)
   - تسجيل بجميع الأدوار
   - التحقق من البيانات
   
4. **لوحة التحكم** (`/dashboard`)
   - إحصائيات شاملة
   - طلبات حديثة
   - إجراءات سريعة
   
5. **الطلبات** (`/requests`)
   - قائمة جميع الطلبات
   - بحث وفلترة
   
6. **طلب جديد** (`/new-request`)
   - نموذج شامل
   - جميع الحقول المطلوبة
   
7. **تفاصيل الطلب** (`/requests/:id`)
   - تفاصيل كاملة
   - سجل التحديثات
   
8. **التقارير** (`/reports`) - للمدراء فقط
   - إحصائيات متقدمة
   - رسوم بيانية تفاعلية
   
9. **الملف الشخصي** (`/profile`)
   - معلومات المستخدم
   - تعديل البيانات
   
10. **صفحة الفريق** (`/team`)
    - معلومات المطورين
    - تفاصيل المشروع

#### 🌍 الميزات المتقدمة
- ✅ دعم اللغتين (عربي/إنجليزي)
- ✅ الوضع الليلي/النهاري
- ✅ تصميم متجاوب (موبايل/تابلت/ديسكتوب)
- ✅ إشعارات فورية
- ✅ نظام الصلاحيات
- ✅ تحديثات الحالة في الوقت الفعلي

---

## 🔌 كيفية عمل النظام

### البنية التقنية

```
┌─────────────────────────────────────────────┐
│         Frontend (React App)                │
│   - React Router للتنقل                    │
│   - Context API لإدارة الحالة             │
│   - Tailwind CSS للتصميم                   │
└──────────────┬──────────────────────────────┘
               │
               │ HTTPS Requests
               ▼
┌─────────────────────────────────────────────┐
│    Supabase Edge Functions (Server)         │
│   - Hono Web Framework                       │
│   - /make-server-ed1f4925/* routes          │
└──────────────┬──────────────────────────────┘
               │
               │ Data Access
               ▼
┌─────────────────────────────────────────────┐
│         Supabase Services                    │
│   - Auth: المصادقة والجلسات                │
│   - KV Store: قاعدة البيانات               │
│   - Realtime: الإشعارات الفورية            │
└─────────────────────────────────────────────┘
```

### مسار البيانات

```javascript
// 1. المستخدم يسجل الدخول
LoginPage → AuthContext → Supabase Auth → Session Created

// 2. جلب البيانات
Dashboard → API Request → Edge Function → KV Store → Response

// 3. إنشاء طلب صيانة
NewRequestPage → API Request → Edge Function → KV Store → Notification Sent
```

---

## 🧪 اختبار النظام

### الخطوة 1: تسجيل حساب جديد

1. **افتح الصفحة الرئيسية** في Figma Make
2. **اضغط على "إنشاء حساب"** أو `/register`
3. **أدخل البيانات**:
   ```
   الاسم الكامل: أحمد محمد
   اسم المستخدم: ahmad.mohamed
   البريد الإلكتروني: ahmad@kku.edu.sa
   كلمة المرور: Test@123456
   الدور: موظف / مهندس / مدير
   ```
4. **اضغط "تسجيل"**
5. **انتظر رسالة النجاح** ✅

### الخطوة 2: تسجيل الدخول

1. **اذهب إلى صفحة تسجيل الدخول** `/login`
2. **أدخل البيانات**:
   ```
   البريد الإلكتروني: ahmad@kku.edu.sa
   كلمة المرور: Test@123456
   ```
3. **اضغط "تسجيل الدخول"**
4. **سيتم توجيهك تلقائياً** إلى لوحة التحكم

### الخطوة 3: إنشاء طلب صيانة

1. **من لوحة التحكم** اضغط "طلب جديد"
2. **املأ النموذج**:
   ```
   العنوان: تعطل مكيف في المكتب 203
   الوصف: المكيف لا يعمل منذ صباح اليوم
   الأولوية: عالية
   الموقع: مبنى الإدارة - الدور الثاني
   نوع الأصل: مكيف هواء
   ```
3. **اضغط "إرسال الطلب"**
4. **سترى رسالة نجاح** وسيتم إضافة الطلب للقائمة

### الخطوة 4: عرض الطلبات

1. **اذهب إلى صفحة الطلبات** `/requests`
2. **ستجد جميع الطلبات** مع إمكانية:
   - البحث بالعنوان
   - الفلترة حسب الحالة
   - الفلترة حسب الأولوية
   - عرض التفاصيل

### الخطوة 5: اختبار التقارير (للمدير فقط)

1. **سجل الدخول بحساب مدير**
2. **اذهب إلى `/reports`**
3. **ستجد**:
   - إحصائيات شاملة
   - رسوم بيانية
   - تحليلات متقدمة

### الخطوة 6: اختبار تبديل اللغة

1. **من أي صفحة** اضغط على زر اللغة في الـ Navbar
2. **سيتغير كل المحتوى** من عربي لإنجليزي أو العكس
3. **التصميم سيتكيف** تلقائياً (RTL/LTR)

### الخطوة 7: اختبار الوضع الليلي

1. **اضغط على أيقونة القمر/الشمس** في الـ Navbar
2. **سيتحول التصميم** بين الوضع الليلي والنهاري
3. **جميع الصفحات** ستتأثر بالتغيير

---

## 📊 نقاط نهاية API (Endpoints)

### المصادقة

```javascript
// 1. إنشاء حساب
POST /make-server-ed1f4925/signup
Body: {
  email: "ahmad@kku.edu.sa",
  password: "Test@123456",
  fullName: "أحمد محمد",
  username: "ahmad.mohamed",
  role: "staff" // أو "engineer" أو "manager"
}
Response: {
  user: { id, email },
  profile: { id, username, full_name, role }
}

// 2. جلب الملف الشخصي
GET /make-server-ed1f4925/profile
Headers: { Authorization: "Bearer {accessToken}" }
Response: {
  profile: { id, username, full_name, role, created_at }
}

// 3. جلب قائمة المهندسين
GET /make-server-ed1f4925/engineers
Headers: { Authorization: "Bearer {accessToken}" }
Response: {
  engineers: [...]
}
```

### إدارة الطلبات

```javascript
// 1. إنشاء طلب صيانة
POST /make-server-ed1f4925/maintenance-requests
Headers: { Authorization: "Bearer {accessToken}" }
Body: {
  title: "تعطل مكيف",
  description: "المكيف لا يعمل",
  priority: "high", // أو "medium" أو "low"
  location: "مبنى الإدارة",
  asset_type: "مكيف هواء"
}
Response: {
  request: { id, title, status, ... }
}

// 2. جلب جميع الطلبات
GET /make-server-ed1f4925/maintenance-requests
Headers: { Authorization: "Bearer {accessToken}" }
Response: {
  requests: [...]
}

// 3. جلب تفاصيل طلب
GET /make-server-ed1f4925/maintenance-requests/{id}
Headers: { Authorization: "Bearer {accessToken}" }
Response: {
  request: {...},
  logs: [...]
}

// 4. تعيين مهندس للطلب
POST /make-server-ed1f4925/assign-request
Headers: { Authorization: "Bearer {accessToken}" }
Body: {
  requestId: "uuid",
  engineerId: "uuid"
}
Response: {
  success: true
}

// 5. تحديث حالة الطلب
POST /make-server-ed1f4925/update-status
Headers: { Authorization: "Bearer {accessToken}" }
Body: {
  requestId: "uuid",
  status: "in_progress", // أو "completed" أو "cancelled"
  comment: "تم بدء العمل"
}
Response: {
  success: true
}
```

### الإشعارات

```javascript
// 1. جلب الإشعارات
GET /make-server-ed1f4925/notifications
Headers: { Authorization: "Bearer {accessToken}" }
Response: {
  notifications: [...]
}

// 2. تحديد الإشعار كمقروء
POST /make-server-ed1f4925/notifications/{id}/read
Headers: { Authorization: "Bearer {accessToken}" }
Response: {
  success: true
}
```

### التقارير

```javascript
// جلب التقارير والإحصائيات (للمدراء فقط)
GET /make-server-ed1f4925/reports
Headers: { Authorization: "Bearer {accessToken}" }
Response: {
  stats: {
    total: 150,
    new: 15,
    in_progress: 45,
    completed: 85,
    cancelled: 5
  },
  byStatus: [...],
  byPriority: [...],
  byAsset: [...],
  byLocation: [...]
}
```

---

## 🔒 نظام الصلاحيات

### الأدوار الثلاثة

#### 1. موظف (Staff)
**الصلاحيات**:
- ✅ إنشاء طلبات صيانة جديدة
- ✅ عرض طلباته الخاصة
- ✅ تتبع حالة الطلبات
- ✅ استقبال الإشعارات
- ✅ تعديل ملفه الشخصي
- ❌ لا يستطيع تعيين المهندسين
- ❌ لا يستطيع عرض التقارير

#### 2. مهندس (Engineer)
**الصلاحيات**:
- ✅ عرض الطلبات المعينة له
- ✅ تحديث حالة الطلبات
- ✅ إضافة تعليقات وملاحظات
- ✅ إنشاء طلبات (كموظف)
- ✅ استقبال إشعارات التعيين
- ❌ لا يستطيع تعيين مهندسين آخرين
- ❌ لا يستطيع عرض التقارير الكاملة

#### 3. مدير (Manager)
**الصلاحيات**:
- ✅ عرض جميع الطلبات
- ✅ تعيين المهندسين للطلبات
- ✅ عرض التقارير والإحصائيات
- ✅ تصدير التقارير
- ✅ إدارة المستخدمين
- ✅ جميع صلاحيات المهندس والموظف

### مثال على التحكم بالصلاحيات

```typescript
// في الواجهة الأمامية
{profile?.role === 'manager' && (
  <Link to="/reports">
    <Button>التقارير</Button>
  </Link>
)}

// في السيرفر
if (currentUserRole !== 'manager') {
  return c.json({ error: 'Unauthorized access' }, 403);
}
```

---

## 🎨 التصميم والواجهة

### نظام الألوان

```css
/* الألوان الأساسية */
Primary: من #2563eb (أزرق) إلى #8b5cf6 (بنفسجي)
Success: #10b981 (أخضر)
Warning: #f59e0b (برتقالي)
Danger: #ef4444 (أحمر)
Info: #3b82f6 (أزرق فاتح)

/* الوضع النهاري */
Background: #ffffff
Text: #1f2937

/* الوضع الليلي */
Background: #111827
Text: #f9fafb
```

### التدرجات اللونية

```css
/* التدرج الأساسي */
.gradient-primary {
  background: linear-gradient(135deg, #2563eb 0%, #8b5cf6 100%);
}

/* خلفيات خفيفة */
.gradient-light {
  background: linear-gradient(135deg, #dbeafe 0%, #ede9fe 100%);
}

/* تأثيرات الأزرار */
.button-gradient {
  background: linear-gradient(90deg, #2563eb 0%, #7c3aed 100%);
}
```

### الاستجابية (Responsive)

```css
/* Mobile First Approach */
.container {
  /* Mobile: 320px - 640px */
  padding: 1rem;
  
  /* Tablet: 640px+ */
  @media (min-width: 640px) {
    padding: 2rem;
  }
  
  /* Desktop: 1024px+ */
  @media (min-width: 1024px) {
    padding: 3rem;
  }
}
```

---

## 🌍 دعم اللغات المتعددة

### كيفية العمل

```typescript
// LanguageContext.tsx
export const translations = {
  ar: {
    dashboard: "لوحة التحكم",
    newRequest: "طلب جديد",
    logout: "تسجيل الخروج",
    // ... المزيد
  },
  en: {
    dashboard: "Dashboard",
    newRequest: "New Request",
    logout: "Logout",
    // ... المزيد
  }
};

// الاستخدام في المكونات
const { t, language } = useLanguage();
<h1>{t('dashboard')}</h1>
```

### تبديل الاتجاه (RTL/LTR)

```typescript
// تلقائياً عند تغيير اللغة
useEffect(() => {
  document.documentElement.dir = language === 'ar' ? 'rtl' : 'ltr';
  document.documentElement.lang = language;
}, [language]);
```

### CSS للاتجاهين

```css
/* المسافات */
.mr-4 { margin-right: 1rem; }
.rtl\:ml-4:where([dir="rtl"] *) { margin-left: 1rem; margin-right: 0; }

/* المحاذاة */
.text-left { text-align: left; }
.rtl\:text-right:where([dir="rtl"] *) { text-align: right; }
```

---

## 🚀 نشر النظام على الإنترنت

### ⚠️ معلومة هامة جداً

**النظام الحالي مبني على Figma Make وليس Next.js**

هذا يعني:
- ❌ لا يمكن نشره على Vercel/Netlify بالطريقة التقليدية
- ✅ يعمل بالفعل على بيئة Figma Make
- ✅ متصل بالفعل بـ Supabase
- ✅ جاهز للاستخدام الفوري

### الخيارات المتاحة للنشر

#### الخيار 1: استخدام Figma Make (الحالي) ✅ موصى به
```
✅ لا حاجة لأي إعداد
✅ يعمل مباشرة
✅ متصل بـ Supabase
✅ جميع الميزات تعمل
```

**كيفية الوصول**:
- النظام يعمل بالفعل في Figma Make
- يمكن اختباره مباشرة
- جميع الوظائف متاحة

#### الخيار 2: تحويل المشروع إلى تطبيق مستقل

إذا كنت تريد نشر المشروع على استضافة خاصة، ستحتاج إلى:

**أ. إعداد المشروع كتطبيق React عادي**

```bash
# 1. إنشاء مشروع React جديد
npx create-react-app smart-maintenance-kku --template typescript

# 2. نسخ الملفات
cp -r components pages contexts utils styles ./smart-maintenance-kku/src/

# 3. تثبيت المكتبات
cd smart-maintenance-kku
npm install @supabase/supabase-js react-router-dom
npm install tailwindcss @tailwindcss/forms
npm install lucide-react recharts
npm install @radix-ui/react-*  # جميع مكونات Shadcn
```

**ب. تحديث ملفات التكوين**

```javascript
// .env.local
REACT_APP_SUPABASE_URL=https://tpzqizxoazdfmhhxgwml.supabase.co
REACT_APP_SUPABASE_ANON_KEY=eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9...
```

**ج. تحديث ملف الاتصال**

```typescript
// src/utils/supabase/client.ts
import { createClient } from '@supabase/supabase-js';

export const supabase = createClient(
  process.env.REACT_APP_SUPABASE_URL!,
  process.env.REACT_APP_SUPABASE_ANON_KEY!
);
```

**د. النشر على Netlify**

```bash
# 1. بناء المشروع
npm run build

# 2. تثبيت Netlify CLI
npm install -g netlify-cli

# 3. تسجيل الدخول
netlify login

# 4. النشر
netlify deploy --prod

# 5. إعداد المتغيرات
# اذهب إلى: Site Settings > Build & Deploy > Environment
# أضف: REACT_APP_SUPABASE_URL و REACT_APP_SUPABASE_ANON_KEY
```

**هـ. النشر على Vercel**

```bash
# 1. تثبيت Vercel CLI
npm install -g vercel

# 2. تسجيل الدخول
vercel login

# 3. النشر
vercel --prod

# 4. إعداد المتغيرات
# من لوحة Vercel > Settings > Environment Variables
```

#### الخيار 3: إنشاء مستودع GitHub

```bash
# 1. إنشاء مستودع جديد على GitHub
# اسم المستودع: smart-maintenance-kku

# 2. في مجلد المشروع
git init
git add .
git commit -m "Initial commit: Smart Maintenance System"
git branch -M main
git remote add origin https://github.com/your-username/smart-maintenance-kku.git
git push -u origin main

# 3. ربط مع Vercel/Netlify
# - اذهب إلى Vercel.com أو Netlify.com
# - اختر "Import Git Repository"
# - اختر smart-maintenance-kku
# - أضف المتغيرات البيئية
# - اضغط Deploy
```

---

## 📋 قائمة التحقق النهائية

### قبل النشر

#### الوظائف الأساسية
- [✅] تسجيل الدخول يعمل
- [✅] إنشاء حساب يعمل
- [✅] لوحة التحكم تظهر البيانات
- [✅] إنشاء طلب صيانة يعمل
- [✅] عرض الطلبات يعمل
- [✅] تفاصيل الطلب تظهر
- [✅] التقارير تعمل (للمدراء)
- [✅] الإشعارات تعمل

#### الواجهة والتصميم
- [✅] الوضع الليلي يعمل
- [✅] تبديل اللغة يعمل
- [✅] التصميم responsive على الموبايل
- [✅] التصميم responsive على التابلت
- [✅] التصميم responsive على الديسكتوب
- [✅] جميع الأيقونات تظهر
- [✅] التدرجات اللونية تعمل
- [✅] الـ RTL/LTR يعمل بشكل صحيح

#### الأمان
- [✅] المصادقة آمنة
- [✅] الصلاحيات تعمل بشكل صحيح
- [✅] الـ Protected Routes تعمل
- [✅] الـ API محمية بـ Access Tokens
- [✅] معالجة الأخطاء موجودة

#### الأداء
- [✅] التحميل سريع
- [✅] لا توجد أخطاء في Console
- [✅] الاستجابة سريعة
- [✅] لا توجد تسريبات ذاكرة

---

## 🔧 استكشاف الأخطاء

### مشكلة: لا يمكن تسجيل الدخول

**الحل**:
```javascript
// 1. تأكد من أن البريد الإلكتروني وكلمة المرور صحيحة
// 2. تحقق من Console للأخطاء
// 3. تأكد من اتصال Supabase:
console.log('Supabase URL:', `https://${projectId}.supabase.co`);
console.log('Has Anon Key:', !!publicAnonKey);
```

### مشكلة: الطلبات لا تظهر

**الحل**:
```javascript
// 1. تحقق من أنك مسجل الدخول
// 2. تحقق من Access Token:
const { data: { session } } = await supabase.auth.getSession();
console.log('Session:', session);

// 3. تحقق من الـ API Response:
// افتح Network Tab في Dev Tools
// ابحث عن طلب /maintenance-requests
// تحقق من الـ Response
```

### مشكلة: الوضع الليلي لا يعمل

**الحل**:
```javascript
// 1. تحقق من ThemeContext
const { theme } = useTheme();
console.log('Current theme:', theme);

// 2. تحقق من class في HTML:
console.log('HTML class:', document.documentElement.className);

// 3. أعد تحميل الصفحة
```

### مشكلة: اللغة لا تتغير

**الحل**:
```javascript
// 1. تحقق من LanguageContext
const { language } = useLanguage();
console.log('Current language:', language);

// 2. تحقق من localStorage:
console.log('Stored language:', localStorage.getItem('language'));

// 3. امسح الـ cache وأعد التحميل
```

---

## 📞 الدعم والتواصل

### فريق التطوير

**علي محمد علي الشهري**
- الرقم الجامعي: 446819928
- الدور: Full Stack Developer

**مهند يحيى الأحمري**
- الرقم الجامعي: 446819931
- الدور: Frontend Developer

**محمد الشهري**
- الرقم الجامعي: 446809008
- الدور: Backend Developer

### الإشراف الأكاديمي
- **المشرف**: د. عبدالعزيز الشاعري
- **المؤسسة**: جامعة الملك خالد - فرع تنومة
- **القسم**: تقنية المعلومات
- **السنة الأكاديمية**: 2025/2026

### للاستفسارات
📧 **البريد الإلكتروني**: support@kku.edu.sa
📞 **الهاتف**: +966-XX-XXX-XXXX
🏢 **المكتب**: جامعة الملك خالد - تنومة - قسم تقنية المعلومات

---

## 📚 موارد إضافية

### التوثيق التقني
- [React Documentation](https://react.dev)
- [Supabase Documentation](https://supabase.com/docs)
- [Tailwind CSS](https://tailwindcss.com/docs)
- [Shadcn/ui](https://ui.shadcn.com)

### أدلة المستخدم
- `USER_GUIDE_AR.md` - دليل المستخدم بالعربية
- `DEVELOPER_GUIDE.md` - دليل المطورين
- `QUICK_START.md` - البداية السريعة

### ملفات المشروع
- `PROJECT_STATUS.md` - حالة المشروع
- `COMPLETE_FEATURES.md` - الميزات الكاملة
- `SYSTEM_INFO.md` - معلومات النظام

---

## 🎯 الخلاصة

### النظام جاهز 100% ✅

1. **جميع الصفحات تعمل** - 10 صفحات كاملة
2. **جميع الميزات مفعلة** - مصادقة، صلاحيات، إشعارات
3. **التصميم احترافي** - responsive، dark mode، multi-language
4. **متصل بـ Supabase** - قاعدة بيانات حية
5. **جاهز للاستخدام** - بدون أي إعداد إضافي

### الاستخدام الفوري

النظام يعمل الآن في Figma Make:
- ✅ افتح التطبيق
- ✅ سجل حساب جديد
- ✅ ابدأ باستخدام النظام
- ✅ جميع الوظائف متاحة

### للنشر على الإنترنت

اتبع خطوات "تحويل المشروع إلى تطبيق مستقل" أعلاه

---

<div align="center">

## 🏆 نظام متكامل • جاهز للإنتاج • عالي الجودة

**نظام متابعة الصيانة الذكي**  
جامعة الملك خالد - فرع تنومة

© 2025 - جميع الحقوق محفوظة

---

**بُني بـ ❤️ باستخدام React و Supabase و Tailwind CSS**

</div>

</div>
