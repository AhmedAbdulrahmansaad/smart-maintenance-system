import React from 'react';
import { Link } from 'react-router-dom';
import { useLanguage } from '../contexts/LanguageContext';
import { useAuth } from '../contexts/AuthContext';
import { Button } from '../components/ui/button';
import { Card, CardContent } from '../components/ui/card';
import { Badge } from '../components/ui/badge';
import { ImageWithFallback } from '../components/figma/ImageWithFallback';
import { realStatistics } from '../data/sampleData';
import { 
  CheckCircle, Clock, FileText, Bell, Wrench, BarChart3, Building, Shield, Award,
  ArrowRight, TrendingUp, Users, Zap, Target, Star, MapPin, Phone, Mail
} from 'lucide-react';

export function HomePage() {
  const { t, language } = useLanguage();
  const { user } = useAuth();

  const features = [
    {
      icon: Clock,
      title: language === 'ar' ? 'متابعة آنية' : 'Real-time Tracking',
      description: language === 'ar' 
        ? 'متابعة فورية لحالة طلبات الصيانة وتحديثات لحظية على مدار الساعة'
        : 'Instant tracking of maintenance requests with 24/7 live updates',
      color: 'text-blue-600 dark:text-blue-400',
      bg: 'bg-blue-100 dark:bg-blue-900/30',
      borderColor: 'border-blue-500'
    },
    {
      icon: Bell,
      title: language === 'ar' ? 'إشعارات ذكية' : 'Smart Notifications',
      description: language === 'ar'
        ? 'إشعارات فورية ذكية للفنيين وإدارة الطلبات تلقائياً بتقنية AI'
        : 'Intelligent instant notifications for technicians with AI-powered automation',
      color: 'text-purple-600 dark:text-purple-400',
      bg: 'bg-purple-100 dark:bg-purple-900/30',
      borderColor: 'border-purple-500'
    },
    {
      icon: BarChart3,
      title: language === 'ar' ? 'تحليلات متقدمة' : 'Advanced Analytics',
      description: language === 'ar'
        ? 'تقارير تفاعلية وتحليلات ذكية لأداء الصيانة مع رسوم بيانية'
        : 'Interactive reports and smart analytics with comprehensive charts',
      color: 'text-green-600 dark:text-green-400',
      bg: 'bg-green-100 dark:bg-green-900/30',
      borderColor: 'border-green-500'
    },
    {
      icon: Shield,
      title: language === 'ar' ? 'صيانة استباقية' : 'Predictive Maintenance',
      description: language === 'ar'
        ? 'نظام صيانة استباقية ذكي للحد من الأعطال قبل حدوثها'
        : 'AI-powered predictive maintenance to prevent breakdowns',
      color: 'text-orange-600 dark:text-orange-400',
      bg: 'bg-orange-100 dark:bg-orange-900/30',
      borderColor: 'border-orange-500'
    }
  ];

  const stats = [
    { 
      value: '156+', 
      label: language === 'ar' ? 'طلب صيانة' : 'Maintenance Requests',
      icon: FileText,
      color: 'text-blue-600'
    },
    { 
      value: '77.6%', 
      label: language === 'ar' ? 'معدل الإنجاز' : 'Completion Rate',
      icon: CheckCircle,
      color: 'text-green-600'
    },
    { 
      value: '24/7', 
      label: language === 'ar' ? 'دعم متواصل' : 'Support',
      icon: Clock,
      color: 'text-purple-600'
    },
    { 
      value: '8+', 
      label: language === 'ar' ? 'فريق محترف' : 'Expert Team',
      icon: Users,
      color: 'text-orange-600'
    }
  ];

  const teamMembers = [
    {
      name: 'م. خالد القحطاني',
      role: language === 'ar' ? 'مهندس التكييف والتبريد' : 'HVAC Engineer',
      rating: 4.8,
      completed: 45
    },
    {
      name: 'م. أحمد العتيبي',
      role: language === 'ar' ? 'مهندس السباكة' : 'Plumbing Engineer',
      rating: 4.9,
      completed: 38
    },
    {
      name: 'م. سعد الشهري',
      role: language === 'ar' ? 'مهندس كهرباء' : 'Electrical Engineer',
      rating: 4.7,
      completed: 52
    },
    {
      name: 'م. يوسف الدوسري',
      role: language === 'ar' ? 'مهندس الأجهزة' : 'Equipment Engineer',
      rating: 4.6,
      completed: 31
    }
  ];

  return (
    <div className="min-h-screen">
      
      {/* Hero Section */}
      <section className="relative overflow-hidden bg-gradient-to-br from-blue-600 via-purple-600 to-indigo-700 text-white py-24 md:py-32">
        <div 
          className="absolute inset-0 bg-cover bg-center opacity-15"
          style={{
            backgroundImage: 'url(https://images.unsplash.com/photo-1724436781032-c1645c5783ef?w=1600)',
          }}
        ></div>
        <div className="absolute inset-0 bg-gradient-to-br from-blue-600/90 via-purple-600/90 to-indigo-700/90"></div>
        
        {/* Animated background elements */}
        <div className="absolute top-0 right-0 -mt-20 -mr-20 h-80 w-80 rounded-full bg-white opacity-10 animate-pulse"></div>
        <div className="absolute bottom-0 left-0 -mb-20 -ml-20 h-96 w-96 rounded-full bg-white opacity-10 animate-pulse" style={{ animationDelay: '1s' }}></div>
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 h-64 w-64 rounded-full bg-white opacity-5 animate-pulse" style={{ animationDelay: '2s' }}></div>

        <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-4xl mx-auto">
            
            {/* University Badge */}
            <div className="mb-6 flex justify-center">
              <Badge className="bg-white/20 text-white border-white/30 px-6 py-2 text-base backdrop-blur-sm">
                <Building className="h-4 w-4 mr-2 rtl:ml-2 rtl:mr-0" />
                {language === 'ar' ? 'جامعة الملك خالد - فرع تنومة' : 'King Khalid University - Tanoumah Branch'}
              </Badge>
            </div>

            <h1 className="text-5xl md:text-7xl mb-6 animate-fade-in">
              {language === 'ar' ? (
                <>
                  <span className="block mb-2">نظام إدارة</span>
                  <span className="block bg-gradient-to-r from-yellow-300 to-orange-300 bg-clip-text text-transparent">
                    الصيانة الذكي
                  </span>
                </>
              ) : (
                <>
                  <span className="block mb-2">Smart Maintenance</span>
                  <span className="block bg-gradient-to-r from-yellow-300 to-orange-300 bg-clip-text text-transparent">
                    Management System
                  </span>
                </>
              )}
            </h1>

            <p className="text-xl md:text-2xl text-blue-100 mb-8 max-w-3xl mx-auto leading-relaxed">
              {language === 'ar'
                ? 'منصة متكاملة لإدارة ومتابعة طلبات الصيانة بكفاءة عالية باستخدام أحدث التقنيات'
                : 'Comprehensive platform for efficient maintenance request management using cutting-edge technology'
              }
            </p>

            <div className="flex flex-col sm:flex-row justify-center gap-4 mb-12">
              {user ? (
                <Link to="/dashboard">
                  <Button size="lg" className="bg-white text-blue-600 hover:bg-blue-50 h-14 px-8 text-lg shadow-2xl">
                    <BarChart3 className="h-5 w-5 mr-2 rtl:ml-2 rtl:mr-0" />
                    {language === 'ar' ? 'لوحة التحكم' : 'Dashboard'}
                  </Button>
                </Link>
              ) : (
                <>
                  <Link to="/register">
                    <Button size="lg" className="bg-white text-blue-600 hover:bg-blue-50 h-14 px-8 text-lg shadow-2xl">
                      {language === 'ar' ? 'ابدأ الآن' : 'Get Started'}
                      <ArrowRight className="h-5 w-5 mr-2 rtl:ml-2 rtl:mr-0 rtl:rotate-180" />
                    </Button>
                  </Link>
                  <Link to="/login">
                    <Button size="lg" variant="outline" className="border-2 border-white text-white hover:bg-white/10 h-14 px-8 text-lg backdrop-blur-sm">
                      {language === 'ar' ? 'تسجيل الدخول' : 'Sign In'}
                    </Button>
                  </Link>
                </>
              )}
            </div>

            {/* Stats */}
            <div className="grid grid-cols-2 md:grid-cols-4 gap-6 max-w-4xl mx-auto">
              {stats.map((stat, index) => {
                const Icon = stat.icon;
                return (
                  <div key={index} className="text-center bg-white/10 backdrop-blur-sm rounded-xl p-6 border border-white/20">
                    <Icon className={`h-8 w-8 ${stat.color} mx-auto mb-3 bg-white rounded-lg p-1.5`} />
                    <div className="text-3xl mb-1">{stat.value}</div>
                    <div className="text-sm text-blue-100">{stat.label}</div>
                  </div>
                );
              })}
            </div>

          </div>
        </div>
      </section>

      {/* Features Section */}
      <section className="py-20 bg-gradient-to-br from-gray-50 to-blue-50 dark:from-gray-900 dark:to-gray-800">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <Badge className="mb-4 bg-blue-100 text-blue-800 dark:bg-blue-900/30 dark:text-blue-400 px-4 py-2">
              <Zap className="h-4 w-4 mr-2 rtl:ml-2 rtl:mr-0" />
              {language === 'ar' ? 'الميزات' : 'Features'}
            </Badge>
            <h2 className="text-4xl md:text-5xl text-gray-900 dark:text-white mb-4">
              {language === 'ar' ? 'لماذا نظامنا؟' : 'Why Our System?'}
            </h2>
            <p className="text-xl text-gray-600 dark:text-gray-400 max-w-3xl mx-auto">
              {language === 'ar'
                ? 'نقدم أفضل الحلول التقنية لإدارة الصيانة بكفاءة وفعالية'
                : 'We provide the best technical solutions for efficient maintenance management'
              }
            </p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
            {features.map((feature, index) => {
              const Icon = feature.icon;
              return (
                <Card 
                  key={index} 
                  className={`group hover:shadow-2xl transition-all duration-300 border-t-4 ${feature.borderColor} cursor-pointer transform hover:-translate-y-2`}
                >
                  <CardContent className="p-6 text-center">
                    <div className={`inline-flex p-4 ${feature.bg} rounded-2xl mb-4 group-hover:scale-110 transition-transform`}>
                      <Icon className={`h-8 w-8 ${feature.color}`} />
                    </div>
                    <h3 className="text-xl text-gray-900 dark:text-white mb-3">
                      {feature.title}
                    </h3>
                    <p className="text-gray-600 dark:text-gray-400 leading-relaxed">
                      {feature.description}
                    </p>
                  </CardContent>
                </Card>
              );
            })}
          </div>
        </div>
      </section>

      {/* Team Section */}
      <section className="py-20 bg-white dark:bg-gray-900">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <Badge className="mb-4 bg-purple-100 text-purple-800 dark:bg-purple-900/30 dark:text-purple-400 px-4 py-2">
              <Users className="h-4 w-4 mr-2 rtl:ml-2 rtl:mr-0" />
              {language === 'ar' ? 'الفريق' : 'Our Team'}
            </Badge>
            <h2 className="text-4xl md:text-5xl text-gray-900 dark:text-white mb-4">
              {language === 'ar' ? 'فريق الخبراء' : 'Expert Team'}
            </h2>
            <p className="text-xl text-gray-600 dark:text-gray-400 max-w-3xl mx-auto">
              {language === 'ar'
                ? 'فريق محترف من المهندسين المتخصصين لخدمتكم'
                : 'Professional team of specialized engineers at your service'
              }
            </p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
            {teamMembers.map((member, index) => (
              <Card key={index} className="text-center hover:shadow-xl transition-all">
                <CardContent className="p-6">
                  <div className="w-20 h-20 bg-gradient-to-br from-blue-500 to-purple-600 rounded-full mx-auto mb-4 flex items-center justify-center text-white text-2xl">
                    {member.name.split(' ')[1]?.charAt(0)}
                  </div>
                  <h3 className="text-lg text-gray-900 dark:text-white mb-1">
                    {member.name}
                  </h3>
                  <p className="text-sm text-gray-600 dark:text-gray-400 mb-3">
                    {member.role}
                  </p>
                  <div className="flex items-center justify-center gap-4 text-sm">
                    <div className="flex items-center gap-1">
                      <Star className="h-4 w-4 fill-yellow-400 text-yellow-400" />
                      <span className="text-gray-700 dark:text-gray-300">{member.rating}</span>
                    </div>
                    <div className="flex items-center gap-1">
                      <CheckCircle className="h-4 w-4 text-green-600" />
                      <span className="text-gray-700 dark:text-gray-300">{member.completed}</span>
                    </div>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* University Info Section */}
      <section className="py-20 bg-gradient-to-br from-blue-600 to-purple-700 text-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid md:grid-cols-2 gap-12 items-center">
            <div>
              <Badge className="mb-4 bg-white/20 text-white border-white/30 px-4 py-2">
                <Building className="h-4 w-4 mr-2 rtl:ml-2 rtl:mr-0" />
                {language === 'ar' ? 'عن الجامعة' : 'About University'}
              </Badge>
              <h2 className="text-4xl md:text-5xl mb-6">
                {language === 'ar' ? 'جامعة الملك خالد' : 'King Khalid University'}
              </h2>
              <p className="text-xl text-blue-100 mb-6 leading-relaxed">
                {language === 'ar'
                  ? 'فرع تنومة - مؤسسة تعليمية رائدة تلتزم بتقديم أعلى مستويات الخدمة التعليمية والبنية التحتية الحديثة'
                  : 'Tanoumah Branch - A leading educational institution committed to providing the highest standards of educational services and modern infrastructure'
                }
              </p>
              <div className="space-y-3 mb-6">
                <div className="flex items-center gap-3">
                  <MapPin className="h-5 w-5 text-blue-300" />
                  <span className="text-blue-100">
                    {language === 'ar' ? 'تنومة، عسير، المملكة العربية السعودية' : 'Tanoumah, Asir, Saudi Arabia'}
                  </span>
                </div>
                <div className="flex items-center gap-3">
                  <Phone className="h-5 w-5 text-blue-300" />
                  <span className="text-blue-100" dir="ltr">+966 17 XXXXXXX</span>
                </div>
                <div className="flex items-center gap-3">
                  <Mail className="h-5 w-5 text-blue-300" />
                  <span className="text-blue-100">info@kku.edu.sa</span>
                </div>
              </div>
            </div>
            <div className="relative">
              <div className="rounded-2xl overflow-hidden shadow-2xl border-8 border-white/20">
                <ImageWithFallback 
                  src="https://images.unsplash.com/photo-1660674807706-49e85f121c59?w=800"
                  alt="King Khalid University"
                  className="w-full h-96 object-cover"
                />
              </div>
              <div className="absolute -bottom-6 -right-6 bg-white dark:bg-gray-800 rounded-xl p-6 shadow-2xl">
                <div className="flex items-center gap-4">
                  <Award className="h-12 w-12 text-yellow-500" />
                  <div>
                    <p className="text-2xl text-gray-900 dark:text-white">15+</p>
                    <p className="text-sm text-gray-600 dark:text-gray-400">
                      {language === 'ar' ? 'سنة تميز' : 'Years of Excellence'}
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 bg-gradient-to-br from-gray-50 to-blue-50 dark:from-gray-900 dark:to-gray-800">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <Target className="h-16 w-16 text-blue-600 mx-auto mb-6" />
          <h2 className="text-4xl md:text-5xl text-gray-900 dark:text-white mb-6">
            {language === 'ar' ? 'جاهز للبدء؟' : 'Ready to Get Started?'}
          </h2>
          <p className="text-xl text-gray-600 dark:text-gray-400 mb-8 max-w-2xl mx-auto">
            {language === 'ar'
              ? 'انضم إلى نظام إدارة الصيانة الذكي وابدأ في تحسين كفاءة الصيانة الآن'
              : 'Join our smart maintenance management system and start improving maintenance efficiency now'
            }
          </p>
          {!user && (
            <Link to="/register">
              <Button size="lg" className="bg-gradient-to-r from-blue-600 to-purple-600 hover:from-blue-700 hover:to-purple-700 h-14 px-10 text-lg shadow-xl">
                {language === 'ar' ? 'إنشاء حساب مجاني' : 'Create Free Account'}
                <ArrowRight className="h-5 w-5 mr-2 rtl:ml-2 rtl:mr-0 rtl:rotate-180" />
              </Button>
            </Link>
          )}
        </div>
      </section>

    </div>
  );
}
