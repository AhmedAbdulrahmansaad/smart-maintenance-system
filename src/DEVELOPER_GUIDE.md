# دليل المطور - نظام متابعة الصيانة

<div dir="rtl">

## 🛠️ دليل التطوير والإضافات

هذا الدليل موجه للمطورين الذين يرغبون في فهم البنية التقنية وإضافة ميزات جديدة للنظام.

---

## 📐 البنية المعمارية

النظام يتبع معمارية Three-Tier Architecture:

```
Frontend (React) ←→ Server (Supabase Edge Functions) ←→ Database (KV Store)
```

### 1. الطبقة الأمامية (Frontend)
- **React 18** مع TypeScript
- **Context API** لإدارة الحالة
- **React Router** للتنقل
- **Tailwind CSS** للتصميم

### 2. طبقة الخادم (Server Layer)
- **Supabase Edge Functions** مع Deno
- **Hono Framework** لإدارة المسارات
- **KV Store** لتخزين البيانات

### 3. طبقة البيانات (Data Layer)
- **Supabase KV Store** (Key-Value)
- بنية مفاتيح منظمة
- فهرسة للاستعلام السريع

---

## 🔑 بنية المفاتيح في KV Store

### مفاتيح البيانات الأساسية

```typescript
// الملفات الشخصية
"profile:{userId}" → {
  id: string,
  username: string,
  full_name: string,
  role: 'staff' | 'engineer' | 'manager',
  created_at: string
}

// طلبات الصيانة
"maintenance_request:{requestId}" → {
  id: string,
  title: string,
  description: string,
  status: 'new' | 'assigned' | 'in_progress' | 'completed',
  priority: 'low' | 'medium' | 'high',
  location: string,
  asset_type: string,
  reported_by: string,
  assigned_to: string | null,
  created_at: string,
  updated_at: string
}

// سجلات النشاط
"maintenance_log:{logId}" → {
  id: string,
  request_id: string,
  action: string,
  old_status: string | null,
  new_status: string,
  comment?: string,
  performed_by: string,
  created_at: string
}

// الإشعارات
"notification:{notificationId}" → {
  id: string,
  user_id: string,
  title: string,
  message: string,
  read: boolean,
  created_at: string
}
```

### مفاتيح الفهرسة

```typescript
"all_profiles" → string[]  // قائمة بجميع معرفات المستخدمين
"all_maintenance_requests" → string[]  // قائمة بجميع معرفات الطلبات
"user_requests:{userId}" → string[]  // طلبات مستخدم محدد
"user_notifications:{userId}" → string[]  // إشعارات مستخدم محدد
"request_logs:{requestId}" → string[]  // سجلات طلب محدد
```

---

## 🔧 إضافة ميزة جديدة

### مثال: إضافة نظام التعليقات

#### 1. إضافة نقطة نهاية API جديدة

في `/supabase/functions/server/index.tsx`:

```typescript
// إضافة تعليق على طلب
app.post('/make-server-ed1f4925/requests/:id/comments', async (c) => {
  try {
    const accessToken = c.req.header('Authorization')?.split(' ')[1];
    const { user, error } = await getUserFromToken(accessToken);

    if (error || !user) {
      return c.json({ error: 'Unauthorized' }, 401);
    }

    const requestId = c.req.param('id');
    const { comment } = await c.req.json();

    const commentId = generateId();
    const newComment = {
      id: commentId,
      request_id: requestId,
      user_id: user.id,
      comment: comment,
      created_at: new Date().toISOString()
    };

    // حفظ التعليق
    await kv.set(`comment:${commentId}`, newComment);

    // إضافة للفهرس
    const requestComments = await kv.get(`request_comments:${requestId}`) || [];
    requestComments.push(commentId);
    await kv.set(`request_comments:${requestId}`, requestComments);

    return c.json({ comment: newComment }, 201);
  } catch (error) {
    console.log('Error adding comment:', error);
    return c.json({ error: 'Internal server error' }, 500);
  }
});

// الحصول على تعليقات طلب
app.get('/make-server-ed1f4925/requests/:id/comments', async (c) => {
  try {
    const accessToken = c.req.header('Authorization')?.split(' ')[1];
    const { user, error } = await getUserFromToken(accessToken);

    if (error || !user) {
      return c.json({ error: 'Unauthorized' }, 401);
    }

    const requestId = c.req.param('id');
    const commentIds = await kv.get(`request_comments:${requestId}`) || [];
    
    const comments = [];
    for (const commentId of commentIds) {
      const comment = await kv.get(`comment:${commentId}`);
      if (comment) {
        // إضافة معلومات المستخدم
        const userProfile = await kv.get(`profile:${comment.user_id}`);
        comment.user = userProfile;
        comments.push(comment);
      }
    }

    // ترتيب حسب التاريخ
    comments.sort((a, b) => 
      new Date(b.created_at).getTime() - new Date(a.created_at).getTime()
    );

    return c.json({ comments });
  } catch (error) {
    console.log('Error fetching comments:', error);
    return c.json({ error: 'Internal server error' }, 500);
  }
});
```

#### 2. إضافة مكون React للتعليقات

في `/components/CommentsSection.tsx`:

```typescript
import React, { useState, useEffect } from 'react';
import { useAuth } from '../contexts/AuthContext';
import { useLanguage } from '../contexts/LanguageContext';
import { Button } from './ui/button';
import { Textarea } from './ui/textarea';
import { Card, CardContent } from './ui/card';
import { projectId } from '../utils/supabase/info';

interface Comment {
  id: string;
  comment: string;
  user: {
    full_name: string;
  };
  created_at: string;
}

interface CommentsSectionProps {
  requestId: string;
}

export function CommentsSection({ requestId }: CommentsSectionProps) {
  const { accessToken } = useAuth();
  const { t } = useLanguage();
  const [comments, setComments] = useState<Comment[]>([]);
  const [newComment, setNewComment] = useState('');
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    fetchComments();
  }, [requestId]);

  const fetchComments = async () => {
    try {
      const response = await fetch(
        `https://${projectId}.supabase.co/functions/v1/make-server-ed1f4925/requests/${requestId}/comments`,
        {
          headers: {
            'Authorization': `Bearer ${accessToken}`,
          },
        }
      );

      if (response.ok) {
        const data = await response.json();
        setComments(data.comments);
      }
    } catch (error) {
      console.error('Error fetching comments:', error);
    }
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!newComment.trim()) return;

    setLoading(true);
    try {
      const response = await fetch(
        `https://${projectId}.supabase.co/functions/v1/make-server-ed1f4925/requests/${requestId}/comments`,
        {
          method: 'POST',
          headers: {
            'Authorization': `Bearer ${accessToken}`,
            'Content-Type': 'application/json',
          },
          body: JSON.stringify({ comment: newComment }),
        }
      );

      if (response.ok) {
        setNewComment('');
        await fetchComments();
      }
    } catch (error) {
      console.error('Error adding comment:', error);
    } finally {
      setLoading(false);
    }
  };

  return (
    <Card>
      <CardContent className="p-6">
        <h3 className="text-xl mb-4">{t('comments.title')}</h3>
        
        {/* نموذج إضافة تعليق */}
        <form onSubmit={handleSubmit} className="mb-6">
          <Textarea
            value={newComment}
            onChange={(e) => setNewComment(e.target.value)}
            placeholder={t('comments.placeholder')}
            rows={3}
            className="mb-2"
          />
          <Button type="submit" disabled={loading || !newComment.trim()}>
            {loading ? t('common.loading') : t('comments.add')}
          </Button>
        </form>

        {/* قائمة التعليقات */}
        <div className="space-y-4">
          {comments.length === 0 ? (
            <p className="text-center text-gray-500 py-4">
              {t('comments.noComments')}
            </p>
          ) : (
            comments.map((comment) => (
              <div
                key={comment.id}
                className="bg-gray-50 dark:bg-gray-800 rounded-lg p-4"
              >
                <div className="flex items-start justify-between mb-2">
                  <span className="font-semibold">
                    {comment.user.full_name}
                  </span>
                  <span className="text-sm text-gray-500">
                    {new Date(comment.created_at).toLocaleString()}
                  </span>
                </div>
                <p className="text-gray-700 dark:text-gray-300">
                  {comment.comment}
                </p>
              </div>
            ))
          )}
        </div>
      </CardContent>
    </Card>
  );
}
```

#### 3. إضافة الترجمات

في `/contexts/LanguageContext.tsx`:

```typescript
// في القسم الإنجليزي
'comments.title': 'Comments',
'comments.add': 'Add Comment',
'comments.placeholder': 'Write a comment...',
'comments.noComments': 'No comments yet',

// في القسم العربي
'comments.title': 'التعليقات',
'comments.add': 'إضافة تعليق',
'comments.placeholder': 'اكتب تعليق...',
'comments.noComments': 'لا توجد تعليقات بعد',
```

#### 4. استخدام المكون في صفحة التفاصيل

في `/pages/RequestDetailPage.tsx`:

```typescript
import { CommentsSection } from '../components/CommentsSection';

// داخل المكون، أضف:
<CommentsSection requestId={id!} />
```

---

## 🎨 إضافة مكون UI جديد

### مثال: إنشاء مكون StatusBadge قابل لإعادة الاستخدام

في `/components/StatusBadge.tsx`:

```typescript
import React from 'react';
import { Badge } from './ui/badge';
import { useLanguage } from '../contexts/LanguageContext';

interface StatusBadgeProps {
  status: 'new' | 'assigned' | 'in_progress' | 'completed';
  size?: 'sm' | 'md' | 'lg';
}

export function StatusBadge({ status, size = 'md' }: StatusBadgeProps) {
  const { t } = useLanguage();

  const colors = {
    new: 'bg-blue-100 text-blue-800 dark:bg-blue-900/30 dark:text-blue-400',
    assigned: 'bg-purple-100 text-purple-800 dark:bg-purple-900/30 dark:text-purple-400',
    in_progress: 'bg-yellow-100 text-yellow-800 dark:bg-yellow-900/30 dark:text-yellow-400',
    completed: 'bg-green-100 text-green-800 dark:bg-green-900/30 dark:text-green-400',
  };

  const sizes = {
    sm: 'text-xs px-2 py-0.5',
    md: 'text-sm px-2.5 py-0.5',
    lg: 'text-base px-3 py-1',
  };

  return (
    <Badge className={`${colors[status]} ${sizes[size]}`}>
      {t(`status.${status}`)}
    </Badge>
  );
}
```

الاستخدام:

```typescript
<StatusBadge status="in_progress" size="md" />
```

---

## 🌐 إضافة ترجمة جديدة

### الخطوات:

1. افتح `/contexts/LanguageContext.tsx`
2. أضف المفتاح في كلا القسمين (en و ar)
3. استخدم `t('your.key')` في المكونات

مثال:

```typescript
// في translations.en
'feature.newFeature': 'New Feature',

// في translations.ar
'feature.newFeature': 'ميزة جديدة',

// في المكون
const { t } = useLanguage();
<h1>{t('feature.newFeature')}</h1>
```

---

## 🔐 إضافة صلاحية جديدة

### مثال: إضافة دور "Super Admin"

1. تحديث نوع Role:

```typescript
type Role = 'staff' | 'engineer' | 'manager' | 'super_admin';
```

2. تحديث فحص الصلاحيات في الخادم:

```typescript
const isSuperAdmin = profile.role === 'super_admin';
if (!isSuperAdmin) {
  return c.json({ error: 'Unauthorized' }, 403);
}
```

3. تحديث واجهة المستخدم:

```typescript
{profile?.role === 'super_admin' && (
  <Button>Admin Action</Button>
)}
```

---

## 📊 إضافة نوع تقرير جديد

### مثال: تقرير المهندسين الأكثر نشاطاً

في `/supabase/functions/server/index.tsx`:

```typescript
app.get('/make-server-ed1f4925/reports/top-engineers', async (c) => {
  // فحص الصلاحيات
  const { user, error } = await getUserFromToken(accessToken);
  const profile = await kv.get(`profile:${user.id}`);
  
  if (profile.role !== 'manager') {
    return c.json({ error: 'Unauthorized' }, 403);
  }

  // حساب الإحصائيات
  const allRequests = await getAllRequests();
  const engineerStats = {};

  allRequests.forEach(request => {
    if (request.assigned_to) {
      if (!engineerStats[request.assigned_to]) {
        engineerStats[request.assigned_to] = {
          total: 0,
          completed: 0,
        };
      }
      engineerStats[request.assigned_to].total++;
      if (request.status === 'completed') {
        engineerStats[request.assigned_to].completed++;
      }
    }
  });

  return c.json({ engineerStats });
});
```

---

## 🧪 اختبار الميزات الجديدة

### 1. اختبار API

استخدم curl أو Postman:

```bash
curl -X POST \
  https://YOUR_PROJECT_ID.supabase.co/functions/v1/make-server-ed1f4925/YOUR_ENDPOINT \
  -H "Authorization: Bearer YOUR_TOKEN" \
  -H "Content-Type: application/json" \
  -d '{"key": "value"}'
```

### 2. اختبار واجهة المستخدم

- تحقق من جميع الحالات (loading, error, success)
- اختبر في الوضع الليلي والنهاري
- اختبر في كلا اللغتين
- اختبر على أحجام شاشات مختلفة

---

## 🐛 تتبع الأخطاء وإصلاحها

### سجلات الخادم

في الخادم، استخدم `console.log` بشكل وصفي:

```typescript
console.log('Creating maintenance request:', {
  userId: user.id,
  requestData: formData
});
```

### سجلات المتصفح

في الواجهة، استخدم:

```typescript
console.error('Error fetching data:', error);
```

### أخطاء شائعة وحلولها

#### 1. خطأ CORS
```typescript
// تأكد من إضافة CORS في الخادم
app.use('*', cors());
```

#### 2. خطأ 401 Unauthorized
```typescript
// تحقق من صحة access_token
console.log('Access token:', accessToken);
```

#### 3. خطأ في الترجمة
```typescript
// تأكد من وجود المفتاح في كلا اللغتين
console.log('Missing translation key:', key);
```

---

## 📚 موارد إضافية

- [React Documentation](https://react.dev)
- [TypeScript Handbook](https://www.typescriptlang.org/docs/)
- [Tailwind CSS](https://tailwindcss.com/docs)
- [Supabase Documentation](https://supabase.com/docs)
- [Recharts Documentation](https://recharts.org)

---

## 💡 نصائح للتطوير

1. **استخدم TypeScript**: يساعد في اكتشاف الأخطاء مبكراً
2. **كتابة كود نظيف**: اتبع معايير Clean Code
3. **التعليقات**: اكتب تعليقات واضحة باللغة العربية
4. **الاختبار**: اختبر كل ميزة قبل نشرها
5. **الأمان**: لا تشارك المفاتيح السرية
6. **الأداء**: استخدم React.memo للمكونات الثقيلة
7. **التوثيق**: وثق كل ميزة جديدة

---

</div>
