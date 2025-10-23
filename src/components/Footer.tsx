import React from 'react';
import { useLanguage } from '../contexts/LanguageContext';
import { Mail, Phone, MapPin, Facebook, Twitter, Instagram } from 'lucide-react';

export function Footer() {
  const { t, language } = useLanguage();

  return (
    <footer className="bg-gradient-to-br from-gray-900 to-gray-800 dark:from-gray-950 dark:to-gray-900 text-white mt-auto">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
          {/* Logo and Description */}
          <div className="md:col-span-2">
            <div className="flex items-center space-x-3 rtl:space-x-reverse mb-4">
              <div className="w-12 h-12 bg-gradient-to-br from-blue-600 to-purple-600 rounded-xl flex items-center justify-center shadow-lg">
                <span className="text-white text-lg">KKU</span>
              </div>
              <div>
                <div className="text-xl">
                  {language === 'ar' ? 'نظام متابعة الصيانة' : 'Maintenance Tracking System'}
                </div>
                <div className="text-sm text-gray-400">
                  {language === 'ar' ? 'جامعة الملك خالد - تنومة' : 'King Khalid University - Tanumah'}
                </div>
              </div>
            </div>
            <p className="text-gray-400 text-sm max-w-md">
              {language === 'ar' 
                ? 'نظام حديث وفعال لإدارة ومتابعة طلبات الصيانة في جامعة الملك خالد - فرع تنومة'
                : 'Modern and efficient system for managing and tracking maintenance requests at King Khalid University - Tanumah Branch'
              }
            </p>
          </div>

          {/* Quick Links */}
          <div>
            <h3 className="mb-4">
              {language === 'ar' ? 'روابط سريعة' : 'Quick Links'}
            </h3>
            <ul className="space-y-2 text-sm text-gray-400">
              <li>
                <a href="#" className="hover:text-blue-400 transition-colors">
                  {t('footer.about')}
                </a>
              </li>
              <li>
                <a href="#" className="hover:text-blue-400 transition-colors">
                  {t('footer.contact')}
                </a>
              </li>
              <li>
                <a href="#" className="hover:text-blue-400 transition-colors">
                  {t('footer.help')}
                </a>
              </li>
              <li>
                <a href="#" className="hover:text-blue-400 transition-colors">
                  {language === 'ar' ? 'سياسة الخصوصية' : 'Privacy Policy'}
                </a>
              </li>
            </ul>
          </div>

          {/* Contact Info */}
          <div>
            <h3 className="mb-4">
              {language === 'ar' ? 'تواصل معنا' : 'Contact Us'}
            </h3>
            <ul className="space-y-3 text-sm text-gray-400">
              <li className="flex items-center space-x-2 rtl:space-x-reverse">
                <Mail className="h-4 w-4 text-blue-400" />
                <span>info@kku.edu.sa</span>
              </li>
              <li className="flex items-center space-x-2 rtl:space-x-reverse">
                <Phone className="h-4 w-4 text-blue-400" />
                <span dir="ltr">+966 XX XXX XXXX</span>
              </li>
              <li className="flex items-start space-x-2 rtl:space-x-reverse">
                <MapPin className="h-4 w-4 text-blue-400 mt-1" />
                <span>
                  {language === 'ar' 
                    ? 'جامعة الملك خالد - فرع تنومة' 
                    : 'King Khalid University - Tanumah Branch'
                  }
                </span>
              </li>
            </ul>

            {/* Social Media */}
            <div className="flex space-x-4 rtl:space-x-reverse mt-4">
              <a href="#" className="text-gray-400 hover:text-blue-400 transition-colors">
                <Facebook className="h-5 w-5" />
              </a>
              <a href="#" className="text-gray-400 hover:text-blue-400 transition-colors">
                <Twitter className="h-5 w-5" />
              </a>
              <a href="#" className="text-gray-400 hover:text-blue-400 transition-colors">
                <Instagram className="h-5 w-5" />
              </a>
            </div>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="border-t border-gray-700 mt-8 pt-8">
          <div className="flex flex-col items-center text-sm text-gray-400 space-y-3">
            <div className="text-center">
              <p className="mb-2">
                {language === 'ar' ? 'مشروع تخرج - 2025/2026' : 'Graduation Project - 2025/2026'}
              </p>
              <p className="text-xs text-gray-500">
                {language === 'ar' 
                  ? 'تم التطوير بواسطة: علي الشهري • مهند الأحمري • محمد الشهري'
                  : 'Developed by: Ali Al-Shehri • Muhand Al-Ahmari • Mohammed Al-Shehri'
                }
              </p>
            </div>
            <p>{t('footer.rights')}</p>
            <p className="text-xs">
              {language === 'ar' 
                ? 'تحت إشراف د. عبدالعزيز الشاعري' 
                : 'Under the supervision of Dr. Abdulaziz Al-Shaeri'
              }
            </p>
          </div>
        </div>
      </div>
    </footer>
  );
}
