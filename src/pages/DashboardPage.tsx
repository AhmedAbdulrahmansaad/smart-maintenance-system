import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { useAuth } from '../contexts/AuthContext';
import { useLanguage } from '../contexts/LanguageContext';
import { Card, CardContent, CardHeader, CardTitle } from '../components/ui/card';
import { Badge } from '../components/ui/badge';
import { Button } from '../components/ui/button';
import { AdvancedStats } from '../components/AdvancedStats';
import { projectId } from '../utils/supabase/info';
import { sampleRequests, realStatistics } from '../data/sampleData';
import { 
  FileText, 
  Clock, 
  CheckCircle, 
  AlertCircle, 
  TrendingUp,
  Plus,
  ArrowRight,
  Building2,
  Zap,
  Users
} from 'lucide-react';
import { LineChart, Line, AreaChart, Area, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from 'recharts';

export function DashboardPage() {
  const { profile, accessToken } = useAuth();
  const { t, language } = useLanguage();
  const [requests, setRequests] = useState<any[]>(sampleRequests);
  const [loading, setLoading] = useState(false);
  const [stats] = useState(realStatistics.overview);

  // Get recent requests (last 5)
  const recentRequests = requests.slice(0, 5);

  const getStatusBadge = (status: string) => {
    const variants: Record<string, any> = {
      new: { className: 'bg-blue-100 text-blue-800 dark:bg-blue-900/30 dark:text-blue-400', label: t('status.new') },
      assigned: { className: 'bg-purple-100 text-purple-800 dark:bg-purple-900/30 dark:text-purple-400', label: t('status.assigned') },
      in_progress: { className: 'bg-yellow-100 text-yellow-800 dark:bg-yellow-900/30 dark:text-yellow-400', label: t('status.in_progress') },
      completed: { className: 'bg-green-100 text-green-800 dark:bg-green-900/30 dark:text-green-400', label: t('status.completed') },
    };
    
    const config = variants[status] || variants.new;
    return <Badge className={config.className}>{config.label}</Badge>;
  };

  const getPriorityBadge = (priority: string) => {
    const colors: Record<string, string> = {
      low: 'bg-gray-100 text-gray-800 dark:bg-gray-800 dark:text-gray-300',
      medium: 'bg-orange-100 text-orange-800 dark:bg-orange-900/30 dark:text-orange-400',
      high: 'bg-red-100 text-red-800 dark:bg-red-900/30 dark:text-red-400',
    };
    
    return (
      <Badge className={colors[priority] || colors.medium}>
        {t(`priority.${priority}`)}
      </Badge>
    );
  };

  const formatDate = (dateString: string) => {
    const date = new Date(dateString);
    return date.toLocaleDateString(language === 'ar' ? 'ar-SA' : 'en-US', {
      year: 'numeric',
      month: 'short',
      day: 'numeric',
      hour: '2-digit',
      minute: '2-digit'
    });
  };

  if (loading) {
    return (
      <div className="flex items-center justify-center min-h-[calc(100vh-4rem)]">
        <div className="text-center">
          <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-blue-600 mx-auto mb-4"></div>
          <p className="text-gray-600 dark:text-gray-400">{t('common.loading')}</p>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-[calc(100vh-4rem)] bg-gradient-to-br from-gray-50 via-blue-50 to-purple-50 dark:from-gray-900 dark:via-gray-800 dark:to-gray-900 py-8">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-8">
        
        {/* Welcome Section */}
        <div className="relative overflow-hidden rounded-2xl bg-gradient-to-br from-blue-600 via-purple-600 to-indigo-700 p-8 text-white shadow-2xl">
          <div className="absolute top-0 right-0 -mt-4 -mr-4 h-40 w-40 rounded-full bg-white opacity-10"></div>
          <div className="absolute bottom-0 left-0 -mb-8 -ml-8 h-48 w-48 rounded-full bg-white opacity-10"></div>
          
          <div className="relative z-10">
            <div className="flex items-start justify-between flex-wrap gap-4">
              <div>
                <h1 className="text-3xl md:text-4xl mb-3">
                  {language === 'ar' 
                    ? `مرحباً، ${profile?.full_name}` 
                    : `Welcome, ${profile?.full_name}`
                  }
                </h1>
                <p className="text-blue-100 text-lg mb-4">
                  {language === 'ar' 
                    ? 'نظام إدارة الصيانة الذكي - جامعة الملك خالد فرع تنومة'
                    : 'Smart Maintenance Management System - King Khalid University Tanoumah Branch'
                  }
                </p>
                <div className="flex items-center gap-2 text-sm">
                  <Building2 className="h-4 w-4" />
                  <span>{language === 'ar' ? 'الدور:' : 'Role:'}</span>
                  <Badge className="bg-white/20 text-white border-white/30">
                    {t(`auth.${profile?.role || 'staff'}`)}
                  </Badge>
                </div>
              </div>
              
              <Link to="/new-request">
                <Button size="lg" className="bg-white text-blue-600 hover:bg-blue-50">
                  <Plus className="h-5 w-5 mr-2 rtl:ml-2 rtl:mr-0" />
                  {language === 'ar' ? 'طلب صيانة جديد' : 'New Request'}
                </Button>
              </Link>
            </div>
          </div>
        </div>

        {/* Advanced Statistics */}
        <div>
          <h2 className="text-2xl text-gray-900 dark:text-white mb-6">
            {language === 'ar' ? 'الإحصائيات العامة' : 'General Statistics'}
          </h2>
          <AdvancedStats />
        </div>

        {/* Charts Section */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          {/* Trend Chart */}
          <Card className="shadow-xl">
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <TrendingUp className="h-5 w-5 text-blue-600" />
                {language === 'ar' ? 'اتجاه الطلبات الشهرية' : 'Monthly Request Trend'}
              </CardTitle>
            </CardHeader>
            <CardContent>
              <ResponsiveContainer width="100%" height={250}>
                <AreaChart data={realStatistics.monthly_trend}>
                  <defs>
                    <linearGradient id="colorRequests" x1="0" y1="0" x2="0" y2="1">
                      <stop offset="5%" stopColor="#3b82f6" stopOpacity={0.3}/>
                      <stop offset="95%" stopColor="#3b82f6" stopOpacity={0}/>
                    </linearGradient>
                    <linearGradient id="colorCompleted" x1="0" y1="0" x2="0" y2="1">
                      <stop offset="5%" stopColor="#22c55e" stopOpacity={0.3}/>
                      <stop offset="95%" stopColor="#22c55e" stopOpacity={0}/>
                    </linearGradient>
                  </defs>
                  <CartesianGrid strokeDasharray="3 3" stroke="#e5e7eb" />
                  <XAxis dataKey="month" stroke="#6b7280" />
                  <YAxis stroke="#6b7280" />
                  <Tooltip />
                  <Area 
                    type="monotone" 
                    dataKey="requests" 
                    stroke="#3b82f6" 
                    fillOpacity={1} 
                    fill="url(#colorRequests)" 
                    name={language === 'ar' ? 'الطلبات' : 'Requests'}
                  />
                  <Area 
                    type="monotone" 
                    dataKey="completed" 
                    stroke="#22c55e" 
                    fillOpacity={1} 
                    fill="url(#colorCompleted)"
                    name={language === 'ar' ? 'المكتملة' : 'Completed'}
                  />
                </AreaChart>
              </ResponsiveContainer>
            </CardContent>
          </Card>

          {/* Quick Actions */}
          <Card className="shadow-xl">
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <Zap className="h-5 w-5 text-yellow-600" />
                {language === 'ar' ? 'إجراءات سريعة' : 'Quick Actions'}
              </CardTitle>
            </CardHeader>
            <CardContent className="space-y-3">
              <Link to="/new-request">
                <Button className="w-full justify-start h-12 bg-gradient-to-r from-blue-600 to-purple-600 hover:from-blue-700 hover:to-purple-700">
                  <Plus className="h-5 w-5 mr-2 rtl:ml-2 rtl:mr-0" />
                  {language === 'ar' ? 'طلب صيانة جديد' : 'Create New Request'}
                </Button>
              </Link>
              
              <Link to="/requests">
                <Button variant="outline" className="w-full justify-start h-12">
                  <FileText className="h-5 w-5 mr-2 rtl:ml-2 rtl:mr-0" />
                  {language === 'ar' ? 'جميع الطلبات' : 'All Requests'}
                  <Badge className="mr-auto rtl:ml-auto rtl:mr-0 bg-blue-100 text-blue-800">
                    {requests.length}
                  </Badge>
                </Button>
              </Link>

              {profile?.role === 'manager' && (
                <Link to="/reports">
                  <Button variant="outline" className="w-full justify-start h-12">
                    <TrendingUp className="h-5 w-5 mr-2 rtl:ml-2 rtl:mr-0" />
                    {language === 'ar' ? 'التقارير والتحليلات' : 'Reports & Analytics'}
                  </Button>
                </Link>
              )}

              <Link to="/profile">
                <Button variant="outline" className="w-full justify-start h-12">
                  <Users className="h-5 w-5 mr-2 rtl:ml-2 rtl:mr-0" />
                  {language === 'ar' ? 'الملف الشخصي' : 'My Profile'}
                </Button>
              </Link>
            </CardContent>
          </Card>
        </div>

        {/* Recent Requests */}
        <Card className="shadow-xl">
          <CardHeader className="border-b border-gray-200 dark:border-gray-700">
            <div className="flex items-center justify-between">
              <CardTitle className="flex items-center gap-2">
                <Clock className="h-5 w-5 text-purple-600" />
                {language === 'ar' ? 'الطلبات الأخيرة' : 'Recent Requests'}
              </CardTitle>
              <Link to="/requests">
                <Button variant="ghost" size="sm">
                  {language === 'ar' ? 'عرض الكل' : 'View All'}
                  <ArrowRight className="h-4 w-4 mr-2 rtl:ml-2 rtl:mr-0 rtl:rotate-180" />
                </Button>
              </Link>
            </div>
          </CardHeader>
          <CardContent className="p-0">
            {recentRequests.length === 0 ? (
              <div className="text-center py-12">
                <FileText className="h-12 w-12 text-gray-400 mx-auto mb-4" />
                <p className="text-gray-500 dark:text-gray-400">
                  {language === 'ar' ? 'لا توجد طلبات بعد' : 'No requests yet'}
                </p>
              </div>
            ) : (
              <div className="divide-y divide-gray-200 dark:divide-gray-700">
                {recentRequests.map((request) => (
                  <Link
                    key={request.id}
                    to={`/requests/${request.id}`}
                    className="block hover:bg-gray-50 dark:hover:bg-gray-800 transition-colors"
                  >
                    <div className="p-6">
                      <div className="flex items-start justify-between gap-4 mb-3">
                        <div className="flex-1 min-w-0">
                          <h3 className="text-lg text-gray-900 dark:text-white mb-2 truncate">
                            {request.title}
                          </h3>
                          <p className="text-sm text-gray-600 dark:text-gray-400 line-clamp-2">
                            {request.description}
                          </p>
                        </div>
                        <div className="flex flex-col items-end gap-2 flex-shrink-0">
                          {getStatusBadge(request.status)}
                          {getPriorityBadge(request.priority)}
                        </div>
                      </div>
                      
                      <div className="flex items-center gap-4 text-sm text-gray-500 dark:text-gray-400">
                        <div className="flex items-center gap-1">
                          <Building2 className="h-4 w-4" />
                          <span>{request.building}</span>
                        </div>
                        <div className="flex items-center gap-1">
                          <Clock className="h-4 w-4" />
                          <span>{formatDate(request.created_at)}</span>
                        </div>
                        {request.engineer_name && (
                          <div className="flex items-center gap-1">
                            <Users className="h-4 w-4" />
                            <span>{request.engineer_name}</span>
                          </div>
                        )}
                      </div>
                    </div>
                  </Link>
                ))}
              </div>
            )}
          </CardContent>
        </Card>

      </div>
    </div>
  );
}
