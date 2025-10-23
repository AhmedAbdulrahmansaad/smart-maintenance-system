import React, { useState, useEffect } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { useAuth } from '../contexts/AuthContext';
import { useLanguage } from '../contexts/LanguageContext';
import { Card, CardContent, CardHeader, CardTitle } from '../components/ui/card';
import { Button } from '../components/ui/button';
import { Badge } from '../components/ui/badge';
import { Textarea } from '../components/ui/textarea';
import { Alert, AlertDescription } from '../components/ui/alert';
import { ImageGallery } from '../components/ImageGallery';
import { QRCodeGenerator } from '../components/QRCodeGenerator';
import { RatingSystem } from '../components/RatingSystem';
import { sampleRequests } from '../data/sampleData';
import { 
  ArrowLeft, User, MapPin, Wrench, Calendar, AlertCircle,
  Building2, Clock, MessageSquare, CheckCircle2, FileText,
  Mail, Phone, Star
} from 'lucide-react';

export function RequestDetailPage() {
  const { id } = useParams();
  const navigate = useNavigate();
  const { profile } = useAuth();
  const { t, language } = useLanguage();
  
  // استخدام البيانات التجريبية
  const [request, setRequest] = useState<any>(
    sampleRequests.find(r => r.id === id) || null
  );
  const [comment, setComment] = useState('');

  useEffect(() => {
    const foundRequest = sampleRequests.find(r => r.id === id);
    if (foundRequest) {
      setRequest(foundRequest);
    }
  }, [id]);

  const getStatusColor = (status: string) => {
    const colors: Record<string, string> = {
      new: 'bg-blue-100 text-blue-800 dark:bg-blue-900/30 dark:text-blue-400',
      assigned: 'bg-purple-100 text-purple-800 dark:bg-purple-900/30 dark:text-purple-400',
      in_progress: 'bg-yellow-100 text-yellow-800 dark:bg-yellow-900/30 dark:text-yellow-400',
      completed: 'bg-green-100 text-green-800 dark:bg-green-900/30 dark:text-green-400',
    };
    return colors[status] || colors.new;
  };

  const getPriorityColor = (priority: string) => {
    const colors: Record<string, string> = {
      low: 'bg-gray-100 text-gray-800 dark:bg-gray-800 dark:text-gray-300',
      medium: 'bg-orange-100 text-orange-800 dark:bg-orange-900/30 dark:text-orange-400',
      high: 'bg-red-100 text-red-800 dark:bg-red-900/30 dark:text-red-400',
    };
    return colors[priority] || colors.medium;
  };

  const formatDate = (dateString: string) => {
    const date = new Date(dateString);
    return date.toLocaleString(language === 'ar' ? 'ar-SA' : 'en-US', {
      year: 'numeric',
      month: 'long',
      day: 'numeric',
      hour: '2-digit',
      minute: '2-digit'
    });
  };

  const handleAddComment = () => {
    if (comment.trim()) {
      alert(language === 'ar' ? 'تم إضافة التعليق بنجاح' : 'Comment added successfully');
      setComment('');
    }
  };

  const handleRating = (rating: number, ratingComment: string) => {
    alert(language === 'ar' 
      ? `شكراً لتقييمك: ${rating}/5` 
      : `Thank you for your rating: ${rating}/5`
    );
  };

  if (!request) {
    return (
      <div className="min-h-[calc(100vh-4rem)] flex items-center justify-center p-4">
        <Alert variant="destructive" className="max-w-md">
          <AlertCircle className="h-4 w-4" />
          <AlertDescription>
            {language === 'ar' ? 'الطلب غير موجود' : 'Request not found'}
          </AlertDescription>
        </Alert>
      </div>
    );
  }

  return (
    <div className="min-h-[calc(100vh-4rem)] bg-gradient-to-br from-gray-50 to-blue-50 dark:from-gray-900 dark:to-gray-800 py-8">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Header */}
        <div className="mb-6">
          <Button 
            variant="ghost" 
            onClick={() => navigate('/requests')}
            className="mb-4"
          >
            <ArrowLeft className="h-4 w-4 mr-2 rtl:ml-2 rtl:mr-0 rtl:rotate-180" />
            {language === 'ar' ? 'العودة للطلبات' : 'Back to Requests'}
          </Button>
          
          <div className="flex items-start justify-between flex-wrap gap-4">
            <div>
              <h1 className="text-3xl md:text-4xl text-gray-900 dark:text-white mb-2">
                {request.title}
              </h1>
              <div className="flex items-center gap-3">
                <Badge className={getStatusColor(request.status)}>
                  {t(`status.${request.status}`)}
                </Badge>
                <Badge className={getPriorityColor(request.priority)}>
                  {t(`priority.${request.priority}`)}
                </Badge>
                <span className="text-sm text-gray-500 dark:text-gray-400">
                  {request.id}
                </span>
              </div>
            </div>
          </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          
          {/* Main Content */}
          <div className="lg:col-span-2 space-y-6">
            
            {/* Request Details */}
            <Card className="shadow-xl">
              <CardHeader className="bg-gradient-to-r from-blue-50 to-purple-50 dark:from-gray-800 dark:to-gray-700">
                <CardTitle className="flex items-center gap-2">
                  <FileText className="h-5 w-5 text-blue-600" />
                  {language === 'ar' ? 'تفاصيل الطلب' : 'Request Details'}
                </CardTitle>
              </CardHeader>
              <CardContent className="p-6 space-y-6">
                
                <div>
                  <h3 className="text-sm text-gray-500 dark:text-gray-400 mb-2">
                    {language === 'ar' ? 'الوصف' : 'Description'}
                  </h3>
                  <p className="text-gray-900 dark:text-white leading-relaxed">
                    {request.description}
                  </p>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <div className="space-y-4">
                    <div>
                      <div className="flex items-center gap-2 text-sm text-gray-500 dark:text-gray-400 mb-1">
                        <Building2 className="h-4 w-4" />
                        {language === 'ar' ? 'الموقع' : 'Location'}
                      </div>
                      <p className="text-gray-900 dark:text-white">{request.building}</p>
                      <p className="text-sm text-gray-600 dark:text-gray-400">
                        {request.floor} - {request.room}
                      </p>
                    </div>

                    <div>
                      <div className="flex items-center gap-2 text-sm text-gray-500 dark:text-gray-400 mb-1">
                        <Wrench className="h-4 w-4" />
                        {language === 'ar' ? 'نوع الأصل' : 'Asset Type'}
                      </div>
                      <p className="text-gray-900 dark:text-white">
                        {t(`asset.${request.asset_type}`)}
                      </p>
                    </div>
                  </div>

                  <div className="space-y-4">
                    <div>
                      <div className="flex items-center gap-2 text-sm text-gray-500 dark:text-gray-400 mb-1">
                        <Calendar className="h-4 w-4" />
                        {language === 'ar' ? 'تاريخ الإنشاء' : 'Created At'}
                      </div>
                      <p className="text-gray-900 dark:text-white">
                        {formatDate(request.created_at)}
                      </p>
                    </div>

                    {request.estimated_completion && (
                      <div>
                        <div className="flex items-center gap-2 text-sm text-gray-500 dark:text-gray-400 mb-1">
                          <Clock className="h-4 w-4" />
                          {language === 'ar' ? 'الإنجاز المتوقع' : 'Estimated Completion'}
                        </div>
                        <p className="text-gray-900 dark:text-white">
                          {formatDate(request.estimated_completion)}
                        </p>
                      </div>
                    )}
                  </div>
                </div>
              </CardContent>
            </Card>

            {/* Images Gallery */}
            {request.images && request.images.length > 0 && (
              <Card className="shadow-xl">
                <CardHeader>
                  <CardTitle>
                    {language === 'ar' ? 'الصور والمرفقات' : 'Images & Attachments'}
                  </CardTitle>
                </CardHeader>
                <CardContent>
                  <ImageGallery images={request.images} />
                </CardContent>
              </Card>
            )}

            {/* Timeline */}
            <Card className="shadow-xl">
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <Clock className="h-5 w-5 text-purple-600" />
                  {language === 'ar' ? 'سجل الأحداث' : 'Activity Log'}
                </CardTitle>
              </CardHeader>
              <CardContent>
                <div className="space-y-4">
                  {request.logs.map((log: any, index: number) => (
                    <div key={log.id} className="flex gap-4">
                      <div className="flex flex-col items-center">
                        <div className="w-3 h-3 bg-blue-500 rounded-full"></div>
                        {index < request.logs.length - 1 && (
                          <div className="w-0.5 h-full bg-blue-200 dark:bg-blue-800 mt-2"></div>
                        )}
                      </div>
                      <div className="flex-1 pb-6">
                        <div className="flex items-start justify-between mb-1">
                          <p className="text-gray-900 dark:text-white">{log.action}</p>
                          <span className="text-xs text-gray-500 dark:text-gray-400">
                            {formatDate(log.created_at)}
                          </span>
                        </div>
                        <p className="text-sm text-gray-600 dark:text-gray-400">
                          {log.details}
                        </p>
                        <p className="text-xs text-gray-500 dark:text-gray-400 mt-1">
                          {language === 'ar' ? 'بواسطة:' : 'by'} {log.user_name}
                        </p>
                      </div>
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>

            {/* Comments */}
            <Card className="shadow-xl">
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <MessageSquare className="h-5 w-5 text-green-600" />
                  {language === 'ar' ? 'التعليقات' : 'Comments'}
                </CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                {request.comments && request.comments.length > 0 ? (
                  <div className="space-y-4 mb-4">
                    {request.comments.map((cmt: any) => (
                      <div key={cmt.id} className="bg-gray-50 dark:bg-gray-800 rounded-lg p-4">
                        <div className="flex items-center justify-between mb-2">
                          <div className="flex items-center gap-2">
                            <div className="w-8 h-8 bg-blue-500 rounded-full flex items-center justify-center text-white text-sm">
                              {cmt.user_name.charAt(0)}
                            </div>
                            <div>
                              <p className="text-sm text-gray-900 dark:text-white">
                                {cmt.user_name}
                              </p>
                              <p className="text-xs text-gray-500 dark:text-gray-400">
                                {formatDate(cmt.created_at)}
                              </p>
                            </div>
                          </div>
                          <Badge className="bg-purple-100 text-purple-800 dark:bg-purple-900/30 dark:text-purple-400">
                            {t(`auth.${cmt.user_role}`)}
                          </Badge>
                        </div>
                        <p className="text-gray-700 dark:text-gray-300">
                          {cmt.message}
                        </p>
                      </div>
                    ))}
                  </div>
                ) : (
                  <p className="text-gray-500 dark:text-gray-400 text-center py-4">
                    {language === 'ar' ? 'لا توجد تعليقات بعد' : 'No comments yet'}
                  </p>
                )}

                <div className="space-y-3">
                  <Textarea
                    value={comment}
                    onChange={(e) => setComment(e.target.value)}
                    placeholder={language === 'ar' ? 'أضف تعليقاً...' : 'Add a comment...'}
                    rows={3}
                  />
                  <Button onClick={handleAddComment} disabled={!comment.trim()}>
                    <MessageSquare className="h-4 w-4 mr-2 rtl:ml-2 rtl:mr-0" />
                    {language === 'ar' ? 'إضافة تعليق' : 'Add Comment'}
                  </Button>
                </div>
              </CardContent>
            </Card>

            {/* Rating (for completed requests) */}
            {request.status === 'completed' && (
              <RatingSystem
                requestId={request.id}
                currentRating={request.rating}
                onSubmitRating={handleRating}
                readonly={!!request.rating}
              />
            )}

          </div>

          {/* Sidebar */}
          <div className="space-y-6">
            
            {/* Reporter Info */}
            <Card className="shadow-xl">
              <CardHeader className="bg-gradient-to-r from-blue-50 to-purple-50 dark:from-gray-800 dark:to-gray-700">
                <CardTitle className="flex items-center gap-2 text-base">
                  <User className="h-4 w-4" />
                  {language === 'ar' ? 'معلومات المُبلغ' : 'Reporter Info'}
                </CardTitle>
              </CardHeader>
              <CardContent className="p-4 space-y-3">
                <div>
                  <p className="text-sm text-gray-500 dark:text-gray-400 mb-1">
                    {language === 'ar' ? 'الاسم' : 'Name'}
                  </p>
                  <p className="text-gray-900 dark:text-white">{request.reporter_name}</p>
                </div>
                <div>
                  <div className="flex items-center gap-2 text-sm text-gray-500 dark:text-gray-400 mb-1">
                    <Mail className="h-3 w-3" />
                    {language === 'ar' ? 'البريد الإلكتروني' : 'Email'}
                  </div>
                  <p className="text-gray-900 dark:text-white text-sm break-all">
                    {request.reporter_email}
                  </p>
                </div>
              </CardContent>
            </Card>

            {/* Engineer Info */}
            {request.engineer_name && (
              <Card className="shadow-xl border-l-4 border-purple-500">
                <CardHeader className="bg-gradient-to-r from-purple-50 to-blue-50 dark:from-gray-800 dark:to-gray-700">
                  <CardTitle className="flex items-center gap-2 text-base">
                    <Wrench className="h-4 w-4" />
                    {language === 'ar' ? 'المهندس المسؤول' : 'Assigned Engineer'}
                  </CardTitle>
                </CardHeader>
                <CardContent className="p-4">
                  <p className="text-gray-900 dark:text-white">{request.engineer_name}</p>
                </CardContent>
              </Card>
            )}

            {/* QR Code */}
            <QRCodeGenerator requestId={request.id} size={180} />

            {/* Stats */}
            <Card className="shadow-xl">
              <CardHeader>
                <CardTitle className="text-base">
                  {language === 'ar' ? 'ملخص الطلب' : 'Request Summary'}
                </CardTitle>
              </CardHeader>
              <CardContent className="space-y-3 text-sm">
                <div className="flex justify-between">
                  <span className="text-gray-600 dark:text-gray-400">
                    {language === 'ar' ? 'عدد التعليقات' : 'Comments'}
                  </span>
                  <span className="text-gray-900 dark:text-white">
                    {request.comments?.length || 0}
                  </span>
                </div>
                <div className="flex justify-between">
                  <span className="text-gray-600 dark:text-gray-400">
                    {language === 'ar' ? 'عدد الأحداث' : 'Activity Logs'}
                  </span>
                  <span className="text-gray-900 dark:text-white">
                    {request.logs?.length || 0}
                  </span>
                </div>
                <div className="flex justify-between">
                  <span className="text-gray-600 dark:text-gray-400">
                    {language === 'ar' ? 'الصور' : 'Images'}
                  </span>
                  <span className="text-gray-900 dark:text-white">
                    {request.images?.length || 0}
                  </span>
                </div>
                {request.rating && (
                  <div className="flex justify-between">
                    <span className="text-gray-600 dark:text-gray-400">
                      {language === 'ar' ? 'التقييم' : 'Rating'}
                    </span>
                    <div className="flex items-center gap-1">
                      <Star className="h-4 w-4 fill-yellow-400 text-yellow-400" />
                      <span className="text-gray-900 dark:text-white">
                        {request.rating}/5
                      </span>
                    </div>
                  </div>
                )}
              </CardContent>
            </Card>

          </div>
        </div>
      </div>
    </div>
  );
}
