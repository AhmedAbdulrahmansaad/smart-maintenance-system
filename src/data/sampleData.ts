// بيانات تجريبية واقعية لجامعة الملك خالد - فرع تنومة

export interface MaintenanceRequest {
  id: string;
  title: string;
  description: string;
  status: 'new' | 'assigned' | 'in_progress' | 'completed';
  priority: 'low' | 'medium' | 'high';
  asset_type: 'electrical' | 'plumbing' | 'hvac' | 'furniture' | 'building' | 'equipment' | 'other';
  location: string;
  building: string;
  floor: string;
  room: string;
  reporter_name: string;
  reporter_email: string;
  reporter_role: string;
  engineer_name?: string;
  created_at: string;
  updated_at: string;
  completed_at?: string;
  estimated_completion?: string;
  images: string[];
  comments: Comment[];
  logs: Log[];
  rating?: number;
}

export interface Comment {
  id: string;
  user_name: string;
  user_role: string;
  message: string;
  created_at: string;
}

export interface Log {
  id: string;
  action: string;
  user_name: string;
  details: string;
  created_at: string;
}

// البيانات التجريبية
export const sampleRequests: MaintenanceRequest[] = [
  {
    id: 'REQ-2025-001',
    title: 'عطل في نظام التكييف - قاعة المحاضرات A101',
    description: 'توقف نظام التكييف المركزي في قاعة المحاضرات A101 مما يؤثر على راحة الطلاب. الهواء البارد لا يعمل والحرارة مرتفعة جداً. يحتاج إلى صيانة عاجلة.',
    status: 'in_progress',
    priority: 'high',
    asset_type: 'hvac',
    location: 'مبنى الكليات - الدور الأول',
    building: 'مبنى الكليات (A)',
    floor: 'الدور الأول',
    room: 'قاعة A101',
    reporter_name: 'د. محمد بن عبدالله السلمي',
    reporter_email: 'm.alsulami@kku.edu.sa',
    reporter_role: 'staff',
    engineer_name: 'م. خالد بن سعد القحطاني',
    created_at: '2025-01-15T08:30:00Z',
    updated_at: '2025-01-15T10:15:00Z',
    estimated_completion: '2025-01-16T14:00:00Z',
    images: [
      'https://images.unsplash.com/photo-1596394183255-728c265e24aa?w=800',
      'https://images.unsplash.com/photo-1621905252507-b35492cc74b4?w=800',
    ],
    comments: [
      {
        id: 'c1',
        user_name: 'م. خالد القحطاني',
        user_role: 'engineer',
        message: 'تم فحص النظام. المشكلة في الضاغط الرئيسي. سيتم استبدال القطعة غداً.',
        created_at: '2025-01-15T10:15:00Z',
      },
    ],
    logs: [
      {
        id: 'l1',
        action: 'تم إنشاء الطلب',
        user_name: 'د. محمد السلمي',
        details: 'طلب صيانة عاجل لنظام التكييف',
        created_at: '2025-01-15T08:30:00Z',
      },
      {
        id: 'l2',
        action: 'تم تعيين مهندس',
        user_name: 'أ. فهد المدير',
        details: 'تم تعيين م. خالد القحطاني',
        created_at: '2025-01-15T08:45:00Z',
      },
      {
        id: 'l3',
        action: 'تحديث الحالة إلى قيد التنفيذ',
        user_name: 'م. خالد القحطاني',
        details: 'بدء العمل على الصيانة',
        created_at: '2025-01-15T09:00:00Z',
      },
    ],
  },
  {
    id: 'REQ-2025-002',
    title: 'تسرب مياه في دورة المياه - الدور الثاني',
    description: 'يوجد تسرب مياه واضح في دورة المياه الرجالية بالدور الثاني. التسرب من الصنبور الرئيسي ويسبب هدر كبير للمياه وبرك مائية على الأرض.',
    status: 'completed',
    priority: 'high',
    asset_type: 'plumbing',
    location: 'مبنى الإدارة - الدور الثاني',
    building: 'مبنى الإدارة (B)',
    floor: 'الدور الثاني',
    room: 'دورة المياه الرجالية',
    reporter_name: 'أ. عبدالعزيز بن أحمد الزهراني',
    reporter_email: 'a.alzahrani@kku.edu.sa',
    reporter_role: 'staff',
    engineer_name: 'م. أحمد بن محمد العتيبي',
    created_at: '2025-01-14T09:00:00Z',
    updated_at: '2025-01-14T16:30:00Z',
    completed_at: '2025-01-14T16:30:00Z',
    images: [
      'https://images.unsplash.com/photo-1759692072150-166d6387c616?w=800',
    ],
    comments: [
      {
        id: 'c2',
        user_name: 'م. أحمد العتيبي',
        user_role: 'engineer',
        message: 'تم استبدال الصنبور وإصلاح التسرب. العمل مكتمل.',
        created_at: '2025-01-14T16:30:00Z',
      },
    ],
    logs: [
      {
        id: 'l4',
        action: 'تم إنشاء الطلب',
        user_name: 'أ. عبدالعزيز الزهراني',
        details: 'بلاغ تسرب مياه',
        created_at: '2025-01-14T09:00:00Z',
      },
      {
        id: 'l5',
        action: 'تم تعيين مهندس',
        user_name: 'أ. فهد المدير',
        details: 'تم تعيين م. أحمد العتيبي',
        created_at: '2025-01-14T09:15:00Z',
      },
      {
        id: 'l6',
        action: 'تحديث الحالة إلى مكتمل',
        user_name: 'م. أحمد العتيبي',
        details: 'تم إنجاز العمل بنجاح',
        created_at: '2025-01-14T16:30:00Z',
      },
    ],
    rating: 5,
  },
  {
    id: 'REQ-2025-003',
    title: 'مشكلة كهربائية - انقطاع متكرر للتيار الكهربائي',
    description: 'انقطاع متكرر للتيار الكهربائي في المختبر B203. يحدث الانقطاع بشكل متكرر مما يؤثر على الأجهزة والتجارب المعملية.',
    status: 'assigned',
    priority: 'high',
    asset_type: 'electrical',
    location: 'مبنى المختبرات - الدور الثاني',
    building: 'مبنى المختبرات (C)',
    floor: 'الدور الثاني',
    room: 'مختبر B203',
    reporter_name: 'د. سارة بنت فهد العمري',
    reporter_email: 's.alomari@kku.edu.sa',
    reporter_role: 'staff',
    engineer_name: 'م. سعد بن عبدالله الشهري',
    created_at: '2025-01-16T10:00:00Z',
    updated_at: '2025-01-16T10:30:00Z',
    estimated_completion: '2025-01-17T16:00:00Z',
    images: [
      'https://images.unsplash.com/photo-1760376789482-04d10d87469e?w=800',
    ],
    comments: [],
    logs: [
      {
        id: 'l7',
        action: 'تم إنشاء الطلب',
        user_name: 'د. سارة العمري',
        details: 'بلاغ مشكلة كهربائية',
        created_at: '2025-01-16T10:00:00Z',
      },
      {
        id: 'l8',
        action: 'تم تعيين مهندس',
        user_name: 'أ. فهد المدير',
        details: 'تم تعيين م. سعد الشهري',
        created_at: '2025-01-16T10:30:00Z',
      },
    ],
  },
  {
    id: 'REQ-2025-004',
    title: 'كراسي مكسورة في قاعة الدراسة',
    description: 'عدة كراسي في قاعة الدراسة C105 بحاجة إلى صيانة. بعضها مكسور وبعضها غير ثابت مما يشكل خطراً على الطلاب.',
    status: 'new',
    priority: 'medium',
    asset_type: 'furniture',
    location: 'مبنى الكليات - الدور الأول',
    building: 'مبنى الكليات (A)',
    floor: 'الدور الأول',
    room: 'قاعة C105',
    reporter_name: 'أ. نورة بنت سعد الغامدي',
    reporter_email: 'n.alghamdi@kku.edu.sa',
    reporter_role: 'staff',
    created_at: '2025-01-16T11:00:00Z',
    updated_at: '2025-01-16T11:00:00Z',
    images: [
      'https://images.unsplash.com/photo-1724862873118-d4e2fb62fee0?w=800',
    ],
    comments: [],
    logs: [
      {
        id: 'l9',
        action: 'تم إنشاء الطلب',
        user_name: 'أ. نورة الغامدي',
        details: 'طلب صيانة الأثاث',
        created_at: '2025-01-16T11:00:00Z',
      },
    ],
  },
  {
    id: 'REQ-2025-005',
    title: 'شقوق في جدار المبنى الخارجي',
    description: 'تم ملاحظة شقوق في الجدار الخارجي لمبنى المكتبة. يتطلب فحص إنشائي وصيانة سريعة.',
    status: 'new',
    priority: 'high',
    asset_type: 'building',
    location: 'مبنى المكتبة - الواجهة الشرقية',
    building: 'مبنى المكتبة (D)',
    floor: 'خارجي',
    room: 'الواجهة الشرقية',
    reporter_name: 'م. عبدالرحمن بن خالد الشمري',
    reporter_email: 'a.alshamry@kku.edu.sa',
    reporter_role: 'engineer',
    created_at: '2025-01-16T09:00:00Z',
    updated_at: '2025-01-16T09:00:00Z',
    images: [],
    comments: [],
    logs: [
      {
        id: 'l10',
        action: 'تم إنشاء الطلب',
        user_name: 'م. عبدالرحمن الشمري',
        details: 'بلاغ عن شقوق في المبنى',
        created_at: '2025-01-16T09:00:00Z',
      },
    ],
  },
  {
    id: 'REQ-2025-006',
    title: 'صيانة أجهزة العرض في القاعات',
    description: 'جهاز العرض (Projector) في قاعة المؤتمرات لا يعمل بشكل صحيح. الصورة غير واضحة ويوجد ضوضاء.',
    status: 'completed',
    priority: 'medium',
    asset_type: 'equipment',
    location: 'مبنى الإدارة - قاعة المؤتمرات',
    building: 'مبنى الإدارة (B)',
    floor: 'الدور الأرضي',
    room: 'قاعة المؤتمرات',
    reporter_name: 'أ. فاطمة بنت محمد العنزي',
    reporter_email: 'f.alanzi@kku.edu.sa',
    reporter_role: 'staff',
    engineer_name: 'م. يوسف بن إبراهيم الدوسري',
    created_at: '2025-01-13T14:00:00Z',
    updated_at: '2025-01-13T17:00:00Z',
    completed_at: '2025-01-13T17:00:00Z',
    images: [],
    comments: [
      {
        id: 'c3',
        user_name: 'م. يوسف الدوسري',
        user_role: 'engineer',
        message: 'تم تنظيف العدسات وإعادة ضبط الإعدادات. الجهاز يعمل بكفاءة الآن.',
        created_at: '2025-01-13T17:00:00Z',
      },
    ],
    logs: [
      {
        id: 'l11',
        action: 'تم إنشاء الطلب',
        user_name: 'أ. فاطمة العنزي',
        details: 'طلب صيانة جهاز العرض',
        created_at: '2025-01-13T14:00:00Z',
      },
      {
        id: 'l12',
        action: 'تم تعيين مهندس',
        user_name: 'أ. فهد المدير',
        details: 'تم تعيين م. يوسف الدوسري',
        created_at: '2025-01-13T14:30:00Z',
      },
      {
        id: 'l13',
        action: 'تحديث الحالة إلى مكتمل',
        user_name: 'م. يوسف الدوسري',
        details: 'تم إنجاز الصيانة',
        created_at: '2025-01-13T17:00:00Z',
      },
    ],
    rating: 4,
  },
];

// إحصائيات واقعية
export const realStatistics = {
  overview: {
    total_requests: 156,
    new_requests: 12,
    in_progress: 23,
    completed: 121,
    completion_rate: 77.6,
    average_response_time: '2.5 ساعة',
    average_completion_time: '18 ساعة',
  },
  by_priority: {
    high: 34,
    medium: 78,
    low: 44,
  },
  by_status: {
    new: 12,
    assigned: 15,
    in_progress: 8,
    completed: 121,
  },
  by_asset_type: {
    electrical: 32,
    plumbing: 28,
    hvac: 24,
    furniture: 18,
    building: 15,
    equipment: 22,
    other: 17,
  },
  by_building: {
    'مبنى الكليات (A)': 45,
    'مبنى الإدارة (B)': 38,
    'مبنى المختبرات (C)': 34,
    'مبنى المكتبة (D)': 22,
    'المباني الخدمية': 17,
  },
  monthly_trend: [
    { month: 'يناير', requests: 35, completed: 28 },
    { month: 'ديسمبر', requests: 42, completed: 38 },
    { month: 'نوفمبر', requests: 38, completed: 35 },
    { month: 'أكتوبر', requests: 41, completed: 36 },
  ],
};

// فريق الصيانة
export const maintenanceTeam = [
  {
    id: '1',
    name: 'م. خالد بن سعد القحطاني',
    role: 'مهندس التكييف والتبريد',
    email: 'k.alqahtani@kku.edu.sa',
    phone: '+966 50 123 4567',
    specialization: 'hvac',
    active_requests: 3,
    completed_requests: 45,
    rating: 4.8,
  },
  {
    id: '2',
    name: 'م. أحمد بن محمد العتيبي',
    role: 'مهندس السباكة',
    email: 'a.alotaibi@kku.edu.sa',
    phone: '+966 50 234 5678',
    specialization: 'plumbing',
    active_requests: 2,
    completed_requests: 38,
    rating: 4.9,
  },
  {
    id: '3',
    name: 'م. سعد بن عبدالله الشهري',
    role: 'مهندس كهرباء',
    email: 's.alshehri@kku.edu.sa',
    phone: '+966 50 345 6789',
    specialization: 'electrical',
    active_requests: 4,
    completed_requests: 52,
    rating: 4.7,
  },
  {
    id: '4',
    name: 'م. يوسف بن إبراهيم الدوسري',
    role: 'مهندس الأجهزة والمعدات',
    email: 'y.aldosari@kku.edu.sa',
    phone: '+966 50 456 7890',
    specialization: 'equipment',
    active_requests: 2,
    completed_requests: 31,
    rating: 4.6,
  },
];

// مواقع الجامعة
export const universityLocations = {
  campus: {
    name: 'جامعة الملك خالد - فرع تنومة',
    address: 'تنومة، عسير، المملكة العربية السعودية',
    coordinates: { lat: 18.9167, lng: 42.1333 },
  },
  buildings: [
    {
      id: 'A',
      name: 'مبنى الكليات',
      floors: 3,
      rooms: 45,
      description: 'يضم قاعات المحاضرات والفصول الدراسية',
    },
    {
      id: 'B',
      name: 'مبنى الإدارة',
      floors: 4,
      rooms: 38,
      description: 'يضم المكاتب الإدارية وقاعة المؤتمرات',
    },
    {
      id: 'C',
      name: 'مبنى المختبرات',
      floors: 3,
      rooms: 28,
      description: 'يضم المختبرات العلمية والحاسوبية',
    },
    {
      id: 'D',
      name: 'مبنى المكتبة',
      floors: 2,
      rooms: 15,
      description: 'المكتبة الرئيسية وقاعات الدراسة',
    },
  ],
};
