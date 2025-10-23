import React, { useState } from 'react';
import { useAuth } from '../contexts/AuthContext';
import { useLanguage } from '../contexts/LanguageContext';
import { Card, CardContent, CardHeader, CardTitle } from '../components/ui/card';
import { Button } from '../components/ui/button';
import { Input } from '../components/ui/input';
import { Label } from '../components/ui/label';
import { Avatar, AvatarFallback } from '../components/ui/avatar';
import { Badge } from '../components/ui/badge';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '../components/ui/tabs';
import { 
  User, Mail, Briefcase, Calendar, Shield, 
  Edit, Save, X, Key, Bell, Activity 
} from 'lucide-react';

export function ProfilePage() {
  const { profile } = useAuth();
  const { t, language } = useLanguage();
  const [isEditing, setIsEditing] = useState(false);
  const [formData, setFormData] = useState({
    fullName: profile?.full_name || '',
    username: profile?.username || '',
    email: profile?.email || '',
  });

  const handleSave = () => {
    // Save profile logic here
    setIsEditing(false);
  };

  const getRoleColor = (role: string) => {
    const colors = {
      staff: 'bg-blue-100 text-blue-800 dark:bg-blue-900/30 dark:text-blue-400',
      engineer: 'bg-purple-100 text-purple-800 dark:bg-purple-900/30 dark:text-purple-400',
      manager: 'bg-green-100 text-green-800 dark:bg-green-900/30 dark:text-green-400',
    };
    return colors[role as keyof typeof colors] || colors.staff;
  };

  const stats = [
    { 
      label: language === 'ar' ? 'الطلبات المرسلة' : 'Requests Sent', 
      value: '24', 
      icon: Activity,
      color: 'text-blue-600 dark:text-blue-400'
    },
    { 
      label: language === 'ar' ? 'الطلبات المكتملة' : 'Completed', 
      value: '18', 
      icon: Shield,
      color: 'text-green-600 dark:text-green-400'
    },
    { 
      label: language === 'ar' ? 'قيد التنفيذ' : 'In Progress', 
      value: '6', 
      icon: Activity,
      color: 'text-orange-600 dark:text-orange-400'
    },
  ];

  return (
    <div className="min-h-[calc(100vh-4rem)] bg-gradient-to-br from-gray-50 to-blue-50 dark:from-gray-900 dark:to-gray-800 py-8">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header Card */}
        <Card className="mb-6 shadow-xl">
          <CardContent className="p-8">
            <div className="flex flex-col md:flex-row items-center gap-6">
              <Avatar className="h-24 w-24 border-4 border-blue-200 dark:border-blue-800">
                <AvatarFallback className="text-2xl bg-gradient-to-br from-blue-500 to-purple-600 text-white">
                  {profile?.full_name?.charAt(0) || 'U'}
                </AvatarFallback>
              </Avatar>
              
              <div className="flex-1 text-center md:text-right rtl:md:text-left">
                <h1 className="text-3xl text-gray-900 dark:text-white mb-2">
                  {profile?.full_name}
                </h1>
                <p className="text-gray-600 dark:text-gray-400 mb-3">
                  @{profile?.username}
                </p>
                <Badge className={getRoleColor(profile?.role || 'staff')}>
                  {t(`auth.${profile?.role || 'staff'}`)}
                </Badge>
              </div>

              <Button
                variant={isEditing ? "outline" : "default"}
                onClick={() => setIsEditing(!isEditing)}
              >
                {isEditing ? (
                  <>
                    <X className="h-4 w-4 mr-2 rtl:ml-2 rtl:mr-0" />
                    {language === 'ar' ? 'إلغاء' : 'Cancel'}
                  </>
                ) : (
                  <>
                    <Edit className="h-4 w-4 mr-2 rtl:ml-2 rtl:mr-0" />
                    {language === 'ar' ? 'تعديل' : 'Edit'}
                  </>
                )}
              </Button>
            </div>

            {/* Stats */}
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mt-8">
              {stats.map((stat, index) => {
                const Icon = stat.icon;
                return (
                  <div key={index} className="bg-gray-50 dark:bg-gray-800 rounded-xl p-4">
                    <div className="flex items-center justify-between">
                      <div>
                        <p className="text-sm text-gray-600 dark:text-gray-400 mb-1">
                          {stat.label}
                        </p>
                        <p className="text-2xl text-gray-900 dark:text-white">
                          {stat.value}
                        </p>
                      </div>
                      <Icon className={`h-10 w-10 ${stat.color}`} />
                    </div>
                  </div>
                );
              })}
            </div>
          </CardContent>
        </Card>

        {/* Tabs */}
        <Tabs defaultValue="info" className="space-y-6">
          <TabsList className="grid w-full grid-cols-3">
            <TabsTrigger value="info">
              <User className="h-4 w-4 mr-2 rtl:ml-2 rtl:mr-0" />
              {language === 'ar' ? 'المعلومات' : 'Information'}
            </TabsTrigger>
            <TabsTrigger value="security">
              <Key className="h-4 w-4 mr-2 rtl:ml-2 rtl:mr-0" />
              {language === 'ar' ? 'الأمان' : 'Security'}
            </TabsTrigger>
            <TabsTrigger value="notifications">
              <Bell className="h-4 w-4 mr-2 rtl:ml-2 rtl:mr-0" />
              {language === 'ar' ? 'الإشعارات' : 'Notifications'}
            </TabsTrigger>
          </TabsList>

          {/* Personal Information */}
          <TabsContent value="info">
            <Card className="shadow-xl">
              <CardHeader>
                <CardTitle>
                  {language === 'ar' ? 'المعلومات الشخصية' : 'Personal Information'}
                </CardTitle>
              </CardHeader>
              <CardContent className="space-y-6">
                <div className="grid md:grid-cols-2 gap-6">
                  <div className="space-y-2">
                    <Label htmlFor="fullName">
                      {language === 'ar' ? 'الاسم الكامل' : 'Full Name'}
                    </Label>
                    <div className="flex items-center space-x-2 rtl:space-x-reverse">
                      <User className="h-5 w-5 text-gray-400" />
                      <Input
                        id="fullName"
                        value={formData.fullName}
                        onChange={(e) => setFormData({...formData, fullName: e.target.value})}
                        disabled={!isEditing}
                        className="flex-1"
                      />
                    </div>
                  </div>

                  <div className="space-y-2">
                    <Label htmlFor="username">
                      {language === 'ar' ? 'اسم المستخدم' : 'Username'}
                    </Label>
                    <div className="flex items-center space-x-2 rtl:space-x-reverse">
                      <Briefcase className="h-5 w-5 text-gray-400" />
                      <Input
                        id="username"
                        value={formData.username}
                        onChange={(e) => setFormData({...formData, username: e.target.value})}
                        disabled={!isEditing}
                        className="flex-1"
                      />
                    </div>
                  </div>

                  <div className="space-y-2">
                    <Label htmlFor="email">
                      {language === 'ar' ? 'البريد الإلكتروني' : 'Email'}
                    </Label>
                    <div className="flex items-center space-x-2 rtl:space-x-reverse">
                      <Mail className="h-5 w-5 text-gray-400" />
                      <Input
                        id="email"
                        type="email"
                        value={formData.email}
                        disabled
                        className="flex-1"
                      />
                    </div>
                  </div>

                  <div className="space-y-2">
                    <Label>
                      {language === 'ar' ? 'تاريخ الانضمام' : 'Joined Date'}
                    </Label>
                    <div className="flex items-center space-x-2 rtl:space-x-reverse">
                      <Calendar className="h-5 w-5 text-gray-400" />
                      <Input
                        value={new Date(profile?.created_at || '').toLocaleDateString()}
                        disabled
                        className="flex-1"
                      />
                    </div>
                  </div>
                </div>

                {isEditing && (
                  <div className="flex justify-end gap-3">
                    <Button variant="outline" onClick={() => setIsEditing(false)}>
                      {language === 'ar' ? 'إلغاء' : 'Cancel'}
                    </Button>
                    <Button onClick={handleSave}>
                      <Save className="h-4 w-4 mr-2 rtl:ml-2 rtl:mr-0" />
                      {language === 'ar' ? 'حفظ التغييرات' : 'Save Changes'}
                    </Button>
                  </div>
                )}
              </CardContent>
            </Card>
          </TabsContent>

          {/* Security */}
          <TabsContent value="security">
            <Card className="shadow-xl">
              <CardHeader>
                <CardTitle>
                  {language === 'ar' ? 'الأمان وكلمة المرور' : 'Security & Password'}
                </CardTitle>
              </CardHeader>
              <CardContent className="space-y-6">
                <div className="space-y-4">
                  <div className="space-y-2">
                    <Label htmlFor="currentPassword">
                      {language === 'ar' ? 'كلمة المرور الحالية' : 'Current Password'}
                    </Label>
                    <Input id="currentPassword" type="password" />
                  </div>

                  <div className="space-y-2">
                    <Label htmlFor="newPassword">
                      {language === 'ar' ? 'كلمة المرور الجديدة' : 'New Password'}
                    </Label>
                    <Input id="newPassword" type="password" />
                  </div>

                  <div className="space-y-2">
                    <Label htmlFor="confirmPassword">
                      {language === 'ar' ? 'تأكيد كلمة المرور' : 'Confirm Password'}
                    </Label>
                    <Input id="confirmPassword" type="password" />
                  </div>
                </div>

                <Button>
                  <Key className="h-4 w-4 mr-2 rtl:ml-2 rtl:mr-0" />
                  {language === 'ar' ? 'تحديث كلمة المرور' : 'Update Password'}
                </Button>
              </CardContent>
            </Card>
          </TabsContent>

          {/* Notifications */}
          <TabsContent value="notifications">
            <Card className="shadow-xl">
              <CardHeader>
                <CardTitle>
                  {language === 'ar' ? 'إعدادات الإشعارات' : 'Notification Settings'}
                </CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                {[
                  { 
                    label: language === 'ar' ? 'إشعارات الطلبات الجديدة' : 'New Request Notifications',
                    desc: language === 'ar' ? 'احصل على إشعار عند إنشاء طلب جديد' : 'Get notified when a new request is created'
                  },
                  { 
                    label: language === 'ar' ? 'إشعارات التحديثات' : 'Update Notifications',
                    desc: language === 'ar' ? 'احصل على إشعار عند تحديث حالة الطلب' : 'Get notified when request status changes'
                  },
                  { 
                    label: language === 'ar' ? 'إشعارات التعليقات' : 'Comment Notifications',
                    desc: language === 'ar' ? 'احصل على إشعار عند إضافة تعليق' : 'Get notified when someone comments'
                  },
                ].map((item, index) => (
                  <div key={index} className="flex items-center justify-between p-4 bg-gray-50 dark:bg-gray-800 rounded-lg">
                    <div>
                      <p className="text-gray-900 dark:text-white">{item.label}</p>
                      <p className="text-sm text-gray-500 dark:text-gray-400">{item.desc}</p>
                    </div>
                    <input
                      type="checkbox"
                      defaultChecked
                      className="h-5 w-5 text-blue-600 focus:ring-blue-500 border-gray-300 rounded"
                    />
                  </div>
                ))}
              </CardContent>
            </Card>
          </TabsContent>
        </Tabs>
      </div>
    </div>
  );
}
