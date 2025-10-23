import React from 'react';
import { Card, CardContent, CardHeader, CardTitle } from './ui/card';
import { useLanguage } from '../contexts/LanguageContext';
import { 
  TrendingUp, Clock, CheckCircle, AlertTriangle, 
  Users, Building2, Zap, Target 
} from 'lucide-react';
import { Progress } from './ui/progress';

interface StatsCardProps {
  title: string;
  value: string | number;
  subtitle?: string;
  icon: React.ReactNode;
  trend?: 'up' | 'down';
  trendValue?: string;
  color: string;
  progress?: number;
}

function StatsCard({ title, value, subtitle, icon, trend, trendValue, color, progress }: StatsCardProps) {
  return (
    <Card className="hover:shadow-xl transition-all duration-300 border-t-4" style={{ borderTopColor: color }}>
      <CardContent className="p-6">
        <div className="flex items-start justify-between mb-4">
          <div className="flex-1">
            <p className="text-sm text-gray-600 dark:text-gray-400 mb-1">{title}</p>
            <div className="flex items-baseline gap-2">
              <h3 className="text-3xl" style={{ color }}>{value}</h3>
              {trendValue && (
                <span className={`text-sm flex items-center gap-1 ${
                  trend === 'up' ? 'text-green-600' : 'text-red-600'
                }`}>
                  <TrendingUp className={`h-3 w-3 ${trend === 'down' ? 'rotate-180' : ''}`} />
                  {trendValue}
                </span>
              )}
            </div>
            {subtitle && (
              <p className="text-xs text-gray-500 dark:text-gray-400 mt-1">{subtitle}</p>
            )}
          </div>
          <div 
            className="p-3 rounded-xl" 
            style={{ backgroundColor: `${color}15` }}
          >
            {icon}
          </div>
        </div>
        {progress !== undefined && (
          <div className="space-y-1">
            <Progress value={progress} className="h-2" />
            <p className="text-xs text-gray-500 dark:text-gray-400 text-right rtl:text-left">
              {progress.toFixed(1)}%
            </p>
          </div>
        )}
      </CardContent>
    </Card>
  );
}

export function AdvancedStats() {
  const { language } = useLanguage();

  const stats = [
    {
      title: language === 'ar' ? 'إجمالي الطلبات' : 'Total Requests',
      value: '156',
      subtitle: language === 'ar' ? 'هذا الفصل الدراسي' : 'This Semester',
      icon: <Building2 className="h-6 w-6" style={{ color: '#3b82f6' }} />,
      trend: 'up' as const,
      trendValue: '+12%',
      color: '#3b82f6',
    },
    {
      title: language === 'ar' ? 'معدل الإنجاز' : 'Completion Rate',
      value: '77.6%',
      subtitle: language === 'ar' ? '121 طلب مكتمل' : '121 Completed',
      icon: <CheckCircle className="h-6 w-6" style={{ color: '#22c55e' }} />,
      trend: 'up' as const,
      trendValue: '+5%',
      color: '#22c55e',
      progress: 77.6,
    },
    {
      title: language === 'ar' ? 'متوسط وقت الاستجابة' : 'Avg Response Time',
      value: '2.5',
      subtitle: language === 'ar' ? 'ساعة' : 'hours',
      icon: <Clock className="h-6 w-6" style={{ color: '#8b5cf6' }} />,
      trend: 'down' as const,
      trendValue: '-15%',
      color: '#8b5cf6',
    },
    {
      title: language === 'ar' ? 'طلبات عاجلة' : 'Urgent Requests',
      value: '12',
      subtitle: language === 'ar' ? 'تحتاج معالجة فورية' : 'Need immediate action',
      icon: <AlertTriangle className="h-6 w-6" style={{ color: '#ef4444' }} />,
      color: '#ef4444',
    },
    {
      title: language === 'ar' ? 'متوسط وقت الإنجاز' : 'Avg Completion Time',
      value: '18',
      subtitle: language === 'ar' ? 'ساعة' : 'hours',
      icon: <Target className="h-6 w-6" style={{ color: '#f59e0b' }} />,
      trend: 'down' as const,
      trendValue: '-8%',
      color: '#f59e0b',
    },
    {
      title: language === 'ar' ? 'فريق الصيانة' : 'Maintenance Team',
      value: '8',
      subtitle: language === 'ar' ? 'مهندس نشط' : 'Active Engineers',
      icon: <Users className="h-6 w-6" style={{ color: '#06b6d4' }} />,
      color: '#06b6d4',
    },
    {
      title: language === 'ar' ? 'الطلبات النشطة' : 'Active Requests',
      value: '35',
      subtitle: language === 'ar' ? 'قيد المعالجة' : 'In Progress',
      icon: <Zap className="h-6 w-6" style={{ color: '#eab308' }} />,
      color: '#eab308',
      progress: 22.4,
    },
    {
      title: language === 'ar' ? 'معدل الرضا' : 'Satisfaction Rate',
      value: '4.7/5',
      subtitle: language === 'ar' ? 'من تقييمات المستخدمين' : 'From user ratings',
      icon: <TrendingUp className="h-6 w-6" style={{ color: '#10b981' }} />,
      trend: 'up' as const,
      trendValue: '+0.3',
      color: '#10b981',
      progress: 94,
    },
  ];

  return (
    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
      {stats.map((stat, index) => (
        <StatsCard key={index} {...stat} />
      ))}
    </div>
  );
}
