import React, { createContext, useContext, useState, useEffect } from 'react';

type Language = 'en' | 'ar';

interface LanguageContextType {
  language: Language;
  setLanguage: (lang: Language) => void;
  t: (key: string) => string;
}

const LanguageContext = createContext<LanguageContextType | undefined>(undefined);

const translations = {
  en: {
    // Navigation
    'nav.home': 'Home',
    'nav.dashboard': 'Dashboard',
    'nav.requests': 'Maintenance Requests',
    'nav.newRequest': 'New Request',
    'nav.reports': 'Reports',
    'nav.login': 'Login',
    'nav.register': 'Register',
    'nav.logout': 'Logout',
    'nav.notifications': 'Notifications',
    
    // Home Page
    'home.title': 'Maintenance Tracking System',
    'home.subtitle': 'King Khalid University - Tanumah Branch',
    'home.description': 'Efficient and modern system for tracking and managing maintenance requests',
    'home.getStarted': 'Get Started',
    'home.learnMore': 'Learn More',
    'home.feature1Title': 'Easy Request Submission',
    'home.feature1Desc': 'Submit maintenance requests quickly and easily',
    'home.feature2Title': 'Real-time Tracking',
    'home.feature2Desc': 'Track the status of your requests in real-time',
    'home.feature3Title': 'Detailed Reports',
    'home.feature3Desc': 'Access comprehensive reports and analytics',
    'home.feature4Title': 'Instant Notifications',
    'home.feature4Desc': 'Receive notifications for request updates',
    'home.teamTitle': 'Project Team',
    'home.supervisor': 'Under the supervision of',
    'home.completedRequests': 'Completed Requests',
    'home.successRate': 'Success Rate',
    'home.support': 'Support',
    
    // Authentication
    'auth.login': 'Login',
    'auth.register': 'Register',
    'auth.email': 'Email',
    'auth.password': 'Password',
    'auth.fullName': 'Full Name',
    'auth.username': 'Username',
    'auth.role': 'Role',
    'auth.signIn': 'Sign In',
    'auth.signUp': 'Sign Up',
    'auth.noAccount': "Don't have an account?",
    'auth.haveAccount': 'Already have an account?',
    'auth.selectRole': 'Select Role',
    'auth.staff': 'Staff',
    'auth.engineer': 'Engineer',
    'auth.manager': 'Manager',
    
    // Dashboard
    'dashboard.title': 'Dashboard',
    'dashboard.welcome': 'Welcome',
    'dashboard.stats': 'Statistics',
    'dashboard.totalRequests': 'Total Requests',
    'dashboard.newRequests': 'New',
    'dashboard.inProgress': 'In Progress',
    'dashboard.completed': 'Completed',
    'dashboard.myRequests': 'My Requests',
    'dashboard.assignedToMe': 'Assigned to Me',
    'dashboard.recentActivity': 'Recent Activity',
    
    // Maintenance Requests
    'requests.title': 'Maintenance Requests',
    'requests.new': 'New Request',
    'requests.all': 'All Requests',
    'requests.id': 'Request ID',
    'requests.requestTitle': 'Title',
    'requests.description': 'Description',
    'requests.status': 'Status',
    'requests.priority': 'Priority',
    'requests.location': 'Location',
    'requests.assetType': 'Asset Type',
    'requests.reportedBy': 'Reported By',
    'requests.assignedTo': 'Assigned To',
    'requests.createdAt': 'Created At',
    'requests.updatedAt': 'Updated At',
    'requests.details': 'Request Details',
    'requests.history': 'History',
    'requests.noRequests': 'No requests found',
    'requests.createNew': 'Create New Request',
    'requests.submit': 'Submit Request',
    'requests.cancel': 'Cancel',
    'requests.assign': 'Assign',
    'requests.updateStatus': 'Update Status',
    'requests.selectEngineer': 'Select Engineer',
    'requests.selectStatus': 'Select Status',
    'requests.addComment': 'Add Comment (optional)',
    'requests.filter': 'Filter',
    'requests.search': 'Search',
    
    // Status
    'status.new': 'New',
    'status.assigned': 'Assigned',
    'status.in_progress': 'In Progress',
    'status.completed': 'Completed',
    
    // Priority
    'priority.low': 'Low',
    'priority.medium': 'Medium',
    'priority.high': 'High',
    
    // Asset Types
    'asset.electrical': 'Electrical',
    'asset.plumbing': 'Plumbing',
    'asset.hvac': 'HVAC',
    'asset.furniture': 'Furniture',
    'asset.building': 'Building',
    'asset.equipment': 'Equipment',
    'asset.other': 'Other',
    
    // Reports
    'reports.title': 'Reports & Analytics',
    'reports.overview': 'Overview',
    'reports.byStatus': 'By Status',
    'reports.byPriority': 'By Priority',
    'reports.byAssetType': 'By Asset Type',
    'reports.byLocation': 'By Location',
    'reports.recentRequests': 'Recent Requests',
    'reports.download': 'Download Report',
    
    // Notifications
    'notif.title': 'Notifications',
    'notif.noNotifications': 'No notifications',
    'notif.markAsRead': 'Mark as Read',
    'notif.markAllRead': 'Mark All as Read',
    'notif.new': 'New',
    
    // Common
    'common.loading': 'Loading...',
    'common.error': 'Error',
    'common.success': 'Success',
    'common.save': 'Save',
    'common.delete': 'Delete',
    'common.edit': 'Edit',
    'common.view': 'View',
    'common.close': 'Close',
    'common.confirm': 'Confirm',
    'common.back': 'Back',
    'common.next': 'Next',
    'common.previous': 'Previous',
    'common.noData': 'No data available',
    
    // Footer
    'footer.rights': '© 2025 King Khalid University. All rights reserved.',
    'footer.contact': 'Contact Us',
    'footer.about': 'About',
    'footer.help': 'Help',
  },
  ar: {
    // Navigation
    'nav.home': 'الرئيسية',
    'nav.dashboard': 'لوحة التحكم',
    'nav.requests': 'طلبات الصيانة',
    'nav.newRequest': 'طلب جديد',
    'nav.reports': 'التقارير',
    'nav.login': 'تسجيل الدخول',
    'nav.register': 'التسجيل',
    'nav.logout': 'تسجيل الخروج',
    'nav.notifications': 'الإشعارات',
    
    // Home Page
    'home.title': 'نظام متابعة الصيانة',
    'home.subtitle': 'جامعة الملك خالد - فرع تنومة',
    'home.description': 'نظام حديث وفعال لتتبع وإدارة طلبات الصيانة',
    'home.getStarted': 'ابدأ الآن',
    'home.learnMore': 'اعرف المزيد',
    'home.feature1Title': 'إرسال الطلبات بسهولة',
    'home.feature1Desc': 'قدم طلبات الصيانة بسرعة وسهولة',
    'home.feature2Title': 'متابعة فورية',
    'home.feature2Desc': 'تابع حالة طلباتك في الوقت الفعلي',
    'home.feature3Title': 'تقارير مفصلة',
    'home.feature3Desc': 'احصل على تقارير وتحليلات شاملة',
    'home.feature4Title': 'إشعارات فورية',
    'home.feature4Desc': 'احصل على إشعارات لتحديثات الطلبات',
    'home.teamTitle': 'فريق المشروع',
    'home.supervisor': 'تحت إشراف',
    'home.completedRequests': 'طلب مكتمل',
    'home.successRate': 'معدل النجاح',
    'home.support': 'دعم فني',
    
    // Authentication
    'auth.login': 'تسجيل الدخول',
    'auth.register': 'التسجيل',
    'auth.email': 'البريد الإلكتروني',
    'auth.password': 'كلمة المرور',
    'auth.fullName': 'الاسم الكامل',
    'auth.username': 'اسم المستخدم',
    'auth.role': 'الدور',
    'auth.signIn': 'دخول',
    'auth.signUp': 'تسجيل',
    'auth.noAccount': 'ليس لديك حساب؟',
    'auth.haveAccount': 'لديك حساب؟',
    'auth.selectRole': 'اختر الدور',
    'auth.staff': 'موظف',
    'auth.engineer': 'مهندس',
    'auth.manager': 'مدير',
    
    // Dashboard
    'dashboard.title': 'لوحة التحكم',
    'dashboard.welcome': 'مرحباً',
    'dashboard.stats': 'الإحصائيات',
    'dashboard.totalRequests': 'إجمالي الطلبات',
    'dashboard.newRequests': 'جديد',
    'dashboard.inProgress': 'قيد التنفيذ',
    'dashboard.completed': 'مكتمل',
    'dashboard.myRequests': 'طلباتي',
    'dashboard.assignedToMe': 'المعينة لي',
    'dashboard.recentActivity': 'النشاط الأخير',
    
    // Maintenance Requests
    'requests.title': 'طلبات الصيانة',
    'requests.new': 'طلب جديد',
    'requests.all': 'جميع الطلبات',
    'requests.id': 'رقم الطلب',
    'requests.requestTitle': 'العنوان',
    'requests.description': 'الوصف',
    'requests.status': 'الحالة',
    'requests.priority': 'الأولوية',
    'requests.location': 'الموقع',
    'requests.assetType': 'نوع الأصل',
    'requests.reportedBy': 'أبلغ بواسطة',
    'requests.assignedTo': 'معين لـ',
    'requests.createdAt': 'تاريخ الإنشاء',
    'requests.updatedAt': 'تاريخ التحديث',
    'requests.details': 'تفاصيل الطلب',
    'requests.history': 'السجل',
    'requests.noRequests': 'لا توجد طلبات',
    'requests.createNew': 'إنشاء طلب جديد',
    'requests.submit': 'إرسال الطلب',
    'requests.cancel': 'إلغاء',
    'requests.assign': 'تعيين',
    'requests.updateStatus': 'تحديث الحالة',
    'requests.selectEngineer': 'اختر مهندس',
    'requests.selectStatus': 'اختر الحالة',
    'requests.addComment': 'أضف تعليق (اختياري)',
    'requests.filter': 'تصفية',
    'requests.search': 'بحث',
    
    // Status
    'status.new': 'جديد',
    'status.assigned': 'معين',
    'status.in_progress': 'قيد التنفيذ',
    'status.completed': 'مكتمل',
    
    // Priority
    'priority.low': 'منخفض',
    'priority.medium': 'متوسط',
    'priority.high': 'عالي',
    
    // Asset Types
    'asset.electrical': 'كهربائي',
    'asset.plumbing': 'سباكة',
    'asset.hvac': 'تكييف',
    'asset.furniture': 'أثاث',
    'asset.building': 'مبنى',
    'asset.equipment': 'معدات',
    'asset.other': 'أخرى',
    
    // Reports
    'reports.title': 'التقارير والتحليلات',
    'reports.overview': 'نظرة عامة',
    'reports.byStatus': 'حسب الحالة',
    'reports.byPriority': 'حسب الأولوية',
    'reports.byAssetType': 'حسب نوع الأصل',
    'reports.byLocation': 'حسب الموقع',
    'reports.recentRequests': 'الطلبات الأخيرة',
    'reports.download': 'تحميل التقرير',
    
    // Notifications
    'notif.title': 'الإشعارات',
    'notif.noNotifications': 'لا توجد إشعارات',
    'notif.markAsRead': 'وضع علامة كمقروء',
    'notif.markAllRead': 'وضع علامة على الكل كمقروء',
    'notif.new': 'جديد',
    
    // Common
    'common.loading': 'جاري التحميل...',
    'common.error': 'خطأ',
    'common.success': 'نجح',
    'common.save': 'حفظ',
    'common.delete': 'حذف',
    'common.edit': 'تعديل',
    'common.view': 'عرض',
    'common.close': 'إغلاق',
    'common.confirm': 'تأكيد',
    'common.back': 'رجوع',
    'common.next': 'التالي',
    'common.previous': 'السابق',
    'common.noData': 'لا توجد بيانات',
    
    // Footer
    'footer.rights': '© 2025 جامعة الملك خالد. جميع الحقوق محفوظة.',
    'footer.contact': 'اتصل بنا',
    'footer.about': 'عن',
    'footer.help': 'مساعدة',
  }
};

export function LanguageProvider({ children }: { children: React.ReactNode }) {
  const [language, setLanguageState] = useState<Language>(() => {
    const saved = localStorage.getItem('language');
    return (saved as Language) || 'ar'; // Default to Arabic
  });

  useEffect(() => {
    localStorage.setItem('language', language);
    document.documentElement.lang = language;
    document.documentElement.dir = language === 'ar' ? 'rtl' : 'ltr';
  }, [language]);

  const setLanguage = (lang: Language) => {
    setLanguageState(lang);
  };

  const t = (key: string): string => {
    return translations[language][key] || key;
  };

  return (
    <LanguageContext.Provider value={{ language, setLanguage, t }}>
      {children}
    </LanguageContext.Provider>
  );
}

export function useLanguage() {
  const context = useContext(LanguageContext);
  if (context === undefined) {
    throw new Error('useLanguage must be used within a LanguageProvider');
  }
  return context;
}
