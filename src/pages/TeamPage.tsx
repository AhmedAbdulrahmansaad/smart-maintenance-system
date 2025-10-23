import React from 'react';
import { useLanguage } from '../contexts/LanguageContext';
import { motion } from 'motion/react';
import { GraduationCap, Code, Database, Layout, Award, Github, Linkedin, Mail } from 'lucide-react';
import { Card } from '../components/ui/card';
import { Badge } from '../components/ui/badge';
import { ImageWithFallback } from '../components/figma/ImageWithFallback';

const TeamPage: React.FC = () => {
  const { language } = useLanguage();

  const teamMembers = [
    {
      nameAr: 'علي محمد علي الشهري',
      nameEn: 'Ali Mohammed Ali Al-Shehri',
      role: {
        ar: 'قائد الفريق - مطور Full Stack',
        en: 'Team Leader - Full Stack Developer'
      },
      studentId: '446819928',
      major: {
        ar: 'هندسة البرمجيات',
        en: 'Software Engineering'
      },
      specialization: {
        ar: 'تطوير الويب والتطبيقات',
        en: 'Web & App Development'
      },
      responsibilities: {
        ar: ['تصميم معمارية النظام', 'تطوير الواجهة الأمامية', 'إدارة قاعدة البيانات', 'قيادة الفريق'],
        en: ['System Architecture Design', 'Frontend Development', 'Database Management', 'Team Leadership']
      },
      image: 'https://images.unsplash.com/photo-1747835745874-575192028d68?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxzYXVkaSUyMHVuaXZlcnNpdHklMjBzdHVkZW50c3xlbnwxfHx8fDE3NjA5MzMxODV8MA&ixlib=rb-4.1.0&q=80&w=1080',
      github: 'ali-alshehri',
      linkedin: 'ali-alshehri',
      email: 'ali.alshehri@kku.edu.sa'
    },
    {
      nameAr: 'مهند يحيى الأحمري',
      nameEn: 'Muhand Yahya Al-Ahmari',
      role: {
        ar: 'مطور Backend ومهندس قواعد البيانات',
        en: 'Backend Developer & Database Engineer'
      },
      studentId: '446819931',
      major: {
        ar: 'علوم الحاسب',
        en: 'Computer Science'
      },
      specialization: {
        ar: 'الأمن السيبراني وقواعد البيانات',
        en: 'Cybersecurity & Databases'
      },
      responsibilities: {
        ar: ['تطوير APIs', 'أمان النظام', 'تحسين الأداء', 'نظام المصادقة'],
        en: ['API Development', 'System Security', 'Performance Optimization', 'Authentication System']
      },
      image: 'https://images.unsplash.com/photo-1659080907111-7c726e435a28?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxwcm9mZXNzaW9uYWwlMjBncmFkdWF0ZSUyMHN0dWRlbnR8ZW58MXx8fHwxNzYwOTMzMTg1fDA&ixlib=rb-4.1.0&q=80&w=1080',
      github: 'muhand-ahmari',
      linkedin: 'muhand-ahmari',
      email: 'muhand.ahmari@kku.edu.sa'
    },
    {
      nameAr: 'محمد الشهري',
      nameEn: 'Mohammed Al-Shehri',
      role: {
        ar: 'مصمم UI/UX ومطور Frontend',
        en: 'UI/UX Designer & Frontend Developer'
      },
      studentId: '446809008',
      major: {
        ar: 'تقنية المعلومات',
        en: 'Information Technology'
      },
      specialization: {
        ar: 'تصميم وتجربة المستخدم',
        en: 'Design & User Experience'
      },
      responsibilities: {
        ar: ['تصميم الواجهات', 'تطوير Components', 'نظام الثيمات', 'تجربة المستخدم'],
        en: ['Interface Design', 'Component Development', 'Theme System', 'User Experience']
      },
      image: 'https://images.unsplash.com/photo-1663535067514-66386c117b6a?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxjb21wdXRlciUyMHNjaWVuY2UlMjBzdHVkZW50fGVufDF8fHx8MTc2MDkzMzE4NXww&ixlib=rb-4.1.0&q=80&w=1080',
      github: 'mohammed-alshehri',
      linkedin: 'mohammed-alshehri',
      email: 'mohammed.alshehri@kku.edu.sa'
    }
  ];

  const projectInfo = {
    title: {
      ar: 'نظام متابعة الصيانة',
      en: 'Maintenance Tracking System'
    },
    subtitle: {
      ar: 'جامعة الملك خالد - فرع تنومة',
      en: 'King Khalid University - Tanomah Branch'
    },
    description: {
      ar: 'نظام شامل لإدارة ومتابعة طلبات الصيانة مع ميزات متقدمة للتحليل والتقارير',
      en: 'Comprehensive system for managing and tracking maintenance requests with advanced analytics and reporting features'
    },
    year: '2025/2026',
    semester: {
      ar: 'الفصل الدراسي الأول',
      en: 'First Semester'
    }
  };

  const technologies = [
    { name: 'React', icon: '⚛️' },
    { name: 'Next.js', icon: '▲' },
    { name: 'TypeScript', icon: '📘' },
    { name: 'Supabase', icon: '💚' },
    { name: 'Tailwind CSS', icon: '🎨' },
    { name: 'Shadcn/ui', icon: '🎭' }
  ];

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 via-white to-purple-50 dark:from-gray-900 dark:via-gray-800 dark:to-gray-900">
      {/* Hero Section */}
      <div className="relative overflow-hidden bg-gradient-to-r from-blue-600 via-purple-600 to-pink-600 py-20">
        <div className="absolute inset-0 bg-black/20"></div>
        <div className="container mx-auto px-4 relative z-10">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="text-center text-white"
          >
            <div className="flex justify-center mb-6">
              <GraduationCap className="w-20 h-20" />
            </div>
            <h1 className="text-5xl mb-4">
              {language === 'ar' ? 'فريق المشروع' : 'Project Team'}
            </h1>
            <p className="text-xl mb-2 opacity-90">
              {language === 'ar' ? projectInfo.title.ar : projectInfo.title.en}
            </p>
            <p className="text-lg opacity-80">
              {language === 'ar' ? projectInfo.subtitle.ar : projectInfo.subtitle.en}
            </p>
            <div className="flex items-center justify-center gap-4 mt-6">
              <Badge variant="secondary" className="text-lg px-6 py-2">
                <Award className="w-5 h-5 mr-2 inline" />
                {language === 'ar' ? 'مشروع تخرج' : 'Graduation Project'}
              </Badge>
              <Badge variant="secondary" className="text-lg px-6 py-2">
                {projectInfo.year}
              </Badge>
            </div>
          </motion.div>
        </div>
      </div>

      <div className="container mx-auto px-4 py-12">
        {/* Project Description */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.2 }}
          className="mb-16"
        >
          <Card className="p-8 bg-white/80 dark:bg-gray-800/80 backdrop-blur-sm">
            <h2 className="text-3xl mb-4 text-center bg-gradient-to-r from-blue-600 to-purple-600 bg-clip-text text-transparent">
              {language === 'ar' ? 'عن المشروع' : 'About the Project'}
            </h2>
            <p className="text-center text-lg text-gray-700 dark:text-gray-300 mb-8 max-w-3xl mx-auto">
              {language === 'ar' ? projectInfo.description.ar : projectInfo.description.en}
            </p>
            <div className="flex flex-wrap justify-center gap-3">
              {technologies.map((tech, index) => (
                <motion.div
                  key={tech.name}
                  initial={{ opacity: 0, scale: 0.8 }}
                  animate={{ opacity: 1, scale: 1 }}
                  transition={{ delay: 0.3 + index * 0.1 }}
                >
                  <Badge variant="outline" className="text-lg px-4 py-2">
                    <span className="mr-2">{tech.icon}</span>
                    {tech.name}
                  </Badge>
                </motion.div>
              ))}
            </div>
          </Card>
        </motion.div>

        {/* Team Members */}
        <div className="mb-12">
          <h2 className="text-4xl text-center mb-12 bg-gradient-to-r from-blue-600 to-purple-600 bg-clip-text text-transparent">
            {language === 'ar' ? 'أعضاء الفريق' : 'Team Members'}
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 max-w-6xl mx-auto">
            {teamMembers.map((member, index) => (
              <motion.div
                key={member.studentId}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: 0.1 * index }}
              >
                <Card className="overflow-hidden hover:shadow-2xl transition-shadow duration-300 bg-white dark:bg-gray-800">
                  <div className="relative h-64 overflow-hidden bg-gradient-to-br from-blue-500 to-purple-600">
                    <ImageWithFallback
                      src={member.image}
                      alt={language === 'ar' ? member.nameAr : member.nameEn}
                      className="w-full h-full object-cover opacity-90 hover:scale-110 transition-transform duration-300"
                    />
                    <div className="absolute top-4 right-4">
                      <Badge className="bg-white/90 text-gray-800">
                        {member.studentId}
                      </Badge>
                    </div>
                  </div>
                  <div className="p-6">
                    <h3 className="text-2xl mb-2">
                      {language === 'ar' ? member.nameAr : member.nameEn}
                    </h3>
                    <p className="text-purple-600 dark:text-purple-400 mb-4">
                      {language === 'ar' ? member.role.ar : member.role.en}
                    </p>
                    
                    <div className="space-y-3 mb-6">
                      <div className="flex items-start gap-2">
                        <GraduationCap className="w-5 h-5 text-blue-600 mt-1 flex-shrink-0" />
                        <div>
                          <p className="text-sm text-gray-600 dark:text-gray-400">
                            {language === 'ar' ? 'التخصص' : 'Major'}
                          </p>
                          <p>{language === 'ar' ? member.major.ar : member.major.en}</p>
                        </div>
                      </div>
                      <div className="flex items-start gap-2">
                        <Code className="w-5 h-5 text-purple-600 mt-1 flex-shrink-0" />
                        <div>
                          <p className="text-sm text-gray-600 dark:text-gray-400">
                            {language === 'ar' ? 'التخصص الدقيق' : 'Specialization'}
                          </p>
                          <p>{language === 'ar' ? member.specialization.ar : member.specialization.en}</p>
                        </div>
                      </div>
                    </div>

                    <div className="mb-6">
                      <p className="text-sm text-gray-600 dark:text-gray-400 mb-2">
                        {language === 'ar' ? 'المهام والمسؤوليات:' : 'Responsibilities:'}
                      </p>
                      <div className="flex flex-wrap gap-2">
                        {(language === 'ar' ? member.responsibilities.ar : member.responsibilities.en).map((resp, idx) => (
                          <Badge key={idx} variant="secondary" className="text-xs">
                            {resp}
                          </Badge>
                        ))}
                      </div>
                    </div>

                    <div className="flex gap-4 pt-4 border-t dark:border-gray-700">
                      <a
                        href={`https://github.com/${member.github}`}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="flex items-center gap-2 text-gray-600 dark:text-gray-400 hover:text-blue-600 dark:hover:text-blue-400 transition-colors"
                      >
                        <Github className="w-5 h-5" />
                      </a>
                      <a
                        href={`https://linkedin.com/in/${member.linkedin}`}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="flex items-center gap-2 text-gray-600 dark:text-gray-400 hover:text-blue-600 dark:hover:text-blue-400 transition-colors"
                      >
                        <Linkedin className="w-5 h-5" />
                      </a>
                      <a
                        href={`mailto:${member.email}`}
                        className="flex items-center gap-2 text-gray-600 dark:text-gray-400 hover:text-blue-600 dark:hover:text-blue-400 transition-colors"
                      >
                        <Mail className="w-5 h-5" />
                      </a>
                    </div>
                  </div>
                </Card>
              </motion.div>
            ))}
          </div>
        </div>

        {/* Acknowledgments */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.8 }}
        >
          <Card className="p-8 bg-gradient-to-r from-blue-600 to-purple-600 text-white">
            <div className="text-center">
              <h3 className="text-3xl mb-4">
                {language === 'ar' ? 'شكر وتقدير' : 'Acknowledgments'}
              </h3>
              <p className="text-lg opacity-90 mb-6 max-w-2xl mx-auto">
                {language === 'ar'
                  ? 'نتقدم بخالص الشكر والتقدير لجامعة الملك خالد وجميع الأساتذة والمشرفين الذين ساهموا في إنجاح هذا المشروع'
                  : 'We extend our sincere thanks and appreciation to King Khalid University and all professors and supervisors who contributed to the success of this project'}
              </p>
              <div className="flex items-center justify-center gap-2">
                <Award className="w-8 h-8" />
                <span className="text-xl">
                  {language === 'ar' ? 'مشروع تخرج متميز' : 'Distinguished Graduation Project'}
                </span>
              </div>
            </div>
          </Card>
        </motion.div>
      </div>
    </div>
  );
};

export default TeamPage;
