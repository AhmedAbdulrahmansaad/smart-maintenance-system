# 🚀 دليل النشر والإطلاق - نظام متابعة الصيانة

<div dir="rtl">

## 📋 المتطلبات الأساسية

### البيئة التقنية
- ✅ Node.js (v18 أو أحدث)
- ✅ npm أو yarn
- ✅ Supabase Account
- ✅ Git (اختياري للنسخ)

### الحسابات المطلوبة
1. **Supabase**: حساب مجاني أو مدفوع
2. **Figma Make** (البيئة الحالية): لتشغيل التطبيق

---

## 🔧 إعداد البيئة

### 1. متغيرات البيئة (Environment Variables)

النظام يستخدم المتغيرات التالية (موجودة مسبقاً في Figma Make):

```
SUPABASE_URL=your-supabase-url
SUPABASE_ANON_KEY=your-supabase-anon-key
SUPABASE_SERVICE_ROLE_KEY=your-supabase-service-role-key
SUPABASE_DB_URL=your-database-url
```

**ملاحظة مهمة:** هذه المتغيرات مُعدّة مسبقاً ولا تحتاج تعديل في البيئة الحالية.

### 2. قاعدة البيانات

النظام يستخدم:
- **KV Store**: نظام تخزين مفتاح-قيمة مُدمج
- **Supabase Auth**: نظام المصادقة
- **Edge Functions**: للخدمات الخلفية

لا حاجة لإنشاء جداول إضافية - النظام جاهز للعمل!

---

## 🎯 الوظائف الرئيسية

### Frontend (الواجهة الأمامية)
- ✅ React 18 + TypeScript
- ✅ Tailwind CSS v4
- ✅ React Router v6
- ✅ Shadcn/ui Components
- ✅ Multi-language Support (AR/EN)
- ✅ Dark Mode
- ✅ Responsive Design

### Backend (الخدمات الخلفية)
- ✅ Supabase Edge Functions
- ✅ Hono Web Framework
- ✅ KV Store للبيانات
- ✅ Authentication & Authorization
- ✅ Real-time Notifications

---

## 📦 الصفحات والمكونات

### الصفحات الرئيسية
1. **HomePage** (`/`) - الصفحة الرئيسية
   - بطل مع تدرجات لونية
   - عرض الميزات
   - معلومات الفريق
   - إحصائيات النظام

2. **LoginPage** (`/login`) - تسجيل الدخول
   - نموذج تسجيل دخول محسّن
   - إظهار/إخفاء كلمة المرور
   - تذكرني
   - رسائل الخطأ الواضحة

3. **RegisterPage** (`/register`) - التسجيل
   - نموذج تسجيل شامل
   - اختيار الدور
   - التحقق من البيانات
   - رسائل التوجيه

4. **DashboardPage** (`/dashboard`) - لوحة التحكم
   - بطاقات إحصائية محسّنة
   - لافتة ترحيب
   - الطلبات الأخيرة
   - إجراءات سريعة

5. **RequestsPage** (`/requests`) - قائمة الطلبات
   - جدول الطلبات
   - البحث والفلترة
   - عرض حسب الدور

6. **NewRequestPage** (`/new-request`) - طلب جديد
   - نموذج شامل
   - جميع الحقول المطلوبة
   - التحقق من البيانات

7. **RequestDetailPage** (`/requests/:id`) - تفاصيل الطلب
   - جميع التفاصيل
   - سجل التحديثات
   - التعليقات

8. **ReportsPage** (`/reports`) - التقارير (للمدراء)
   - إحصائيات شاملة
   - رسوم بيانية تفاعلية
   - تحليلات متقدمة

### المكونات الرئيسية
- **Navbar** - شريط تنقل محسّن مع إشعارات
- **Footer** - تذييل شامل مع معلومات الاتصال
- **UI Components** - مكونات Shadcn/ui الكاملة

---

## 🌐 نقاط نهاية API

### المصادقة
```typescript
POST /make-server-ed1f4925/signup
- Body: { email, password, fullName, username, role }
- Returns: { user, profile }

GET /make-server-ed1f4925/profile
- Headers: Authorization: Bearer {accessToken}
- Returns: { profile }
```

### إدارة الطلبات
```typescript
POST /make-server-ed1f4925/maintenance-requests
- Body: { title, description, priority, location, asset_type }
- Returns: { request }

GET /make-server-ed1f4925/maintenance-requests
- Returns: { requests }

GET /make-server-ed1f4925/maintenance-requests/:id
- Returns: { request, logs }

POST /make-server-ed1f4925/assign-request
- Body: { requestId, engineerId }
- Returns: { success }

POST /make-server-ed1f4925/update-status
- Body: { requestId, status, comment }
- Returns: { success }
```

### الإشعارات
```typescript
GET /make-server-ed1f4925/notifications
- Returns: { notifications }

POST /make-server-ed1f4925/notifications/:id/read
- Returns: { success }
```

### التقارير
```typescript
GET /make-server-ed1f4925/reports
- Returns: { stats, byStatus, byPriority, byAsset, byLocation }
```

---

## 🎨 التصميم والألوان

### نظام الألوان
```css
/* Primary Colors */
--blue-600: #2563eb
--purple-600: #8b5cf6

/* Gradients */
gradient-to-br from-blue-600 to-purple-600
gradient-to-r from-blue-50 to-purple-50

/* Status Colors */
--green: Success/Completed
--yellow: In Progress
--red: High Priority
--blue: New/Info
```

### Breakpoints
```css
sm: 640px   /* Mobile Large */
md: 768px   /* Tablet */
lg: 1024px  /* Desktop */
xl: 1280px  /* Desktop Large */
```

---

## ✨ الميزات المتقدمة

### 1. دعم RTL/LTR
```tsx
// تبديل تلقائي حسب اللغة
document.documentElement.dir = language === 'ar' ? 'rtl' : 'ltr';

// Classes مرنة
className="mr-2 rtl:ml-2 rtl:mr-0"
className="space-x-2 rtl:space-x-reverse"
```

### 2. Dark Mode
```tsx
// السياق
const { theme, toggleTheme } = useTheme();

// الفئات
className="dark:bg-gray-900 dark:text-white"
```

### 3. الإشعارات الفورية
```tsx
// جلب الإشعارات
const fetchNotifications = async () => {
  const response = await fetch(
    `${apiUrl}/notifications`,
    { headers: { Authorization: `Bearer ${token}` } }
  );
  const data = await response.json();
  setNotifications(data.notifications);
};
```

### 4. إدارة الحالة
```tsx
// Context API
- AuthContext: إدارة المستخدم والمصادقة
- LanguageContext: إدارة اللغة والترجمة
- ThemeContext: إدارة المظهر

// Local State
- useState: للحالة المحلية
- useEffect: للتأثيرات الجانبية
```

---

## 🔒 الأمان

### المصادقة
- ✅ Supabase Auth مُدمج
- ✅ جلسات آمنة
- ✅ Access Tokens
- ✅ Password Hashing تلقائي

### الترخيص (Authorization)
```tsx
// Protected Routes
<ProtectedRoute>
  <DashboardPage />
</ProtectedRoute>

// Role-based Access
{profile?.role === 'manager' && (
  <Link to="/reports">Reports</Link>
)}
```

### التحقق من الصلاحيات
```tsx
// في السيرفر
const { user, error } = await getUserFromToken(accessToken);
if (!user) {
  return c.json({ error: 'Unauthorized' }, 401);
}
```

---

## 📱 الاستجابة (Responsive)

### Mobile First
```tsx
// الافتراض: تصميم الموبايل
className="flex flex-col"

// ثم إضافة تصاميم أكبر
className="flex flex-col md:flex-row lg:grid lg:grid-cols-3"
```

### الاختبار
اختبر على:
- ✅ iPhone (375px)
- ✅ iPad (768px)
- ✅ Desktop (1280px+)
- ✅ Landscape/Portrait

---

## 🧪 الاختبار

### السيناريوهات الأساسية

#### 1. التسجيل وتسجيل الدخول
```
✓ إنشاء حساب موظف
✓ إنشاء حساب مهندس
✓ إنشاء حساب مدير
✓ تسجيل الدخول
✓ تسجيل الخروج
```

#### 2. إدارة الطلبات
```
✓ إنشاء طلب جديد
✓ عرض قائمة الطلبات
✓ عرض تفاصيل طلب
✓ البحث في الطلبات
✓ فلترة الطلبات
```

#### 3. workflow الكامل
```
1. موظف يُنشئ طلباً
2. مدير يعين مهندساً
3. مهندس يقبل ويبدأ العمل
4. مهندس يُكمل العمل
5. موظف يستلم إشعاراً
```

#### 4. التقارير (للمدراء)
```
✓ عرض الإحصائيات
✓ عرض الرسوم البيانية
✓ فلترة البيانات
```

---

## 🐛 معالجة الأخطاء

### في الواجهة الأمامية
```tsx
try {
  const response = await fetch(url, options);
  if (!response.ok) {
    const data = await response.json();
    throw new Error(data.error || 'Request failed');
  }
  // Success handling
} catch (error) {
  console.error('Error:', error);
  setError(error.message);
}
```

### في السيرفر
```tsx
app.post('/endpoint', async (c) => {
  try {
    // Logic
    return c.json({ success: true });
  } catch (error) {
    console.error('Error:', error);
    return c.json({ error: 'Internal server error' }, 500);
  }
});
```

---

## 📊 مراقبة الأداء

### Metrics مهمة
- ⏱️ زمن تحميل الصفحة: < 2 ثانية
- ⚡ زمن الاستجابة API: < 500ms
- 📦 حجم Bundle: معقول
- 🎯 Lighthouse Score: > 90

### تحسينات
- ✅ Code Splitting
- ✅ Lazy Loading
- ✅ Image Optimization
- ✅ Caching

---

## 🔄 التحديثات المستقبلية

### قريباً
- [ ] رفع الصور
- [ ] إشعارات البريد الإلكتروني
- [ ] تصدير التقارير (PDF/Excel)
- [ ] تطبيق الجوال

### على المدى الطويل
- [ ] نظام المواعيد
- [ ] الصيانة الوقائية
- [ ] التكامل مع أنظمة أخرى
- [ ] Dashboard متقدم

---

## 📞 الدعم والصيانة

### المسؤولون
- **التطوير**: فريق المشروع
- **الإشراف**: د. عبدالعزيز الشاعري
- **الدعم الفني**: قسم تقنية المعلومات

### قنوات التواصل
- 📧 Email: support@kku.edu.sa
- 📞 Phone: +966-XX-XXX-XXXX
- 🏢 Office: KKU Tanumah - IT Department

---

## ✅ قائمة التحقق قبل الإطلاق

### التقنية
- [✓] جميع الصفحات تعمل
- [✓] جميع APIs تعمل
- [✓] المصادقة تعمل
- [✓] الإشعارات تعمل
- [✓] التقارير تعمل
- [✓] Dark Mode يعمل
- [✓] Multi-language يعمل
- [✓] Responsive على جميع الأجهزة

### المحتوى
- [✓] جميع النصوص مترجمة
- [✓] جميع الأخطاء معالجة
- [✓] جميع الرسائل واضحة
- [✓] التوثيق كامل

### الأمان
- [✓] المصادقة آمنة
- [✓] الصلاحيات صحيحة
- [✓] البيانات محمية
- [✓] APIs محمية

### الأداء
- [✓] سرعة التحميل جيدة
- [✓] الاستجابة سريعة
- [✓] لا توجد تسريبات ذاكرة
- [✓] الكود محسّن

---

## 🎉 الإطلاق

النظام جاهز تماماً للإطلاق! جميع الميزات تعمل بكفاءة والتطبيق مُحسّن ومُختبَر.

### خطوات الإطلاق
1. ✅ جميع المتطلبات مستوفاة
2. ✅ الاختبارات النهائية مُنجزة
3. ✅ التوثيق كامل
4. ✅ النظام جاهز للمستخدمين

---

<div align="center">

## 🏆 نجاح المشروع

**نظام متابعة الصيانة**  
جامعة الملك خالد - فرع تنومة

**تم التطوير بواسطة:**
- علي محمد علي الشهري (446819928)
- مهند يحيى الأحمري (446819931)
- محمد الشهري (446809008)

**تحت إشراف:** د. عبدالعزيز الشاعري

© 2025 - جميع الحقوق محفوظة

---

**نظام متكامل • جاهز للإنتاج • عالي الجودة**

</div>

</div>
