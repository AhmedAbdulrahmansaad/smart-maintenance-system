import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useAuth } from '../contexts/AuthContext';
import { useLanguage } from '../contexts/LanguageContext';
import { Card, CardContent, CardHeader, CardTitle } from '../components/ui/card';
import { Button } from '../components/ui/button';
import { Input } from '../components/ui/input';
import { Label } from '../components/ui/label';
import { Textarea } from '../components/ui/textarea';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '../components/ui/select';
import { Alert, AlertDescription } from '../components/ui/alert';
import { AlertCircle, CheckCircle, Upload, FileText } from 'lucide-react';
import { projectId } from '../utils/supabase/info';
import { FileUpload } from '../components/FileUpload';

export function NewRequestPage() {
  const navigate = useNavigate();
  const { accessToken } = useAuth();
  const { t, language } = useLanguage();
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');
  const [success, setSuccess] = useState(false);

  const [formData, setFormData] = useState({
    title: '',
    description: '',
    priority: 'medium',
    location: '',
    asset_type: 'other',
  });
  const [files, setFiles] = useState<File[]>([]);

  const handleChange = (field: string, value: string) => {
    setFormData((prev) => ({ ...prev, [field]: value }));
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError('');
    setSuccess(false);
    setLoading(true);

    try {
      const response = await fetch(
        `https://${projectId}.supabase.co/functions/v1/make-server-ed1f4925/maintenance-requests`,
        {
          method: 'POST',
          headers: {
            'Authorization': `Bearer ${accessToken}`,
            'Content-Type': 'application/json',
          },
          body: JSON.stringify(formData),
        }
      );

      if (!response.ok) {
        const data = await response.json();
        throw new Error(data.error || 'Failed to create request');
      }

      setSuccess(true);
      setTimeout(() => {
        navigate('/requests');
      }, 1500);
    } catch (err: any) {
      setError(err.message || 'Failed to create request');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-[calc(100vh-4rem)] bg-gradient-to-br from-gray-50 to-blue-50 dark:from-gray-900 dark:to-gray-800 py-8">
      <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="mb-8">
          <h1 className="text-3xl md:text-4xl text-gray-900 dark:text-white mb-2">
            {t('requests.createNew')}
          </h1>
          <p className="text-gray-600 dark:text-gray-400">
            {t('requests.details')}
          </p>
        </div>

        <Card className="shadow-2xl">
          <CardHeader className="bg-gradient-to-r from-blue-50 to-purple-50 dark:from-gray-800 dark:to-gray-700">
            <CardTitle className="text-xl">{t('requests.submit')}</CardTitle>
          </CardHeader>
          <CardContent className="pt-6">
            <form onSubmit={handleSubmit} className="space-y-6">
              {error && (
                <Alert variant="destructive">
                  <AlertCircle className="h-4 w-4" />
                  <AlertDescription>{error}</AlertDescription>
                </Alert>
              )}

              {success && (
                <Alert className="bg-green-50 dark:bg-green-900/20 border-green-200 dark:border-green-800">
                  <CheckCircle className="h-4 w-4 text-green-600 dark:text-green-400" />
                  <AlertDescription className="text-green-800 dark:text-green-400">
                    {t('common.success')}! Redirecting...
                  </AlertDescription>
                </Alert>
              )}

              <div className="space-y-2">
                <Label htmlFor="title">{t('requests.requestTitle')}</Label>
                <Input
                  id="title"
                  value={formData.title}
                  onChange={(e) => handleChange('title', e.target.value)}
                  required
                  placeholder={t('requests.requestTitle')}
                />
              </div>

              <div className="space-y-2">
                <Label htmlFor="description">{t('requests.description')}</Label>
                <Textarea
                  id="description"
                  value={formData.description}
                  onChange={(e) => handleChange('description', e.target.value)}
                  required
                  placeholder={t('requests.description')}
                  rows={5}
                />
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div className="space-y-2">
                  <Label htmlFor="priority">{t('requests.priority')}</Label>
                  <Select
                    value={formData.priority}
                    onValueChange={(value) => handleChange('priority', value)}
                  >
                    <SelectTrigger>
                      <SelectValue />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="low">{t('priority.low')}</SelectItem>
                      <SelectItem value="medium">{t('priority.medium')}</SelectItem>
                      <SelectItem value="high">{t('priority.high')}</SelectItem>
                    </SelectContent>
                  </Select>
                </div>

                <div className="space-y-2">
                  <Label htmlFor="asset_type">{t('requests.assetType')}</Label>
                  <Select
                    value={formData.asset_type}
                    onValueChange={(value) => handleChange('asset_type', value)}
                  >
                    <SelectTrigger>
                      <SelectValue />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="electrical">{t('asset.electrical')}</SelectItem>
                      <SelectItem value="plumbing">{t('asset.plumbing')}</SelectItem>
                      <SelectItem value="hvac">{t('asset.hvac')}</SelectItem>
                      <SelectItem value="furniture">{t('asset.furniture')}</SelectItem>
                      <SelectItem value="building">{t('asset.building')}</SelectItem>
                      <SelectItem value="equipment">{t('asset.equipment')}</SelectItem>
                      <SelectItem value="other">{t('asset.other')}</SelectItem>
                    </SelectContent>
                  </Select>
                </div>
              </div>

              <div className="space-y-2">
                <Label htmlFor="location">{t('requests.location')}</Label>
                <Input
                  id="location"
                  value={formData.location}
                  onChange={(e) => handleChange('location', e.target.value)}
                  required
                  placeholder={t('requests.location')}
                />
              </div>

              <div className="space-y-2">
                <Label>
                  <Upload className="h-4 w-4 inline mr-2 rtl:ml-2 rtl:mr-0" />
                  {language === 'ar' ? 'المرفقات (صور/ملفات)' : 'Attachments (Images/Files)'}
                </Label>
                <FileUpload onFilesSelected={setFiles} />
                {files.length > 0 && (
                  <p className="text-sm text-gray-600 dark:text-gray-400">
                    {language === 'ar' 
                      ? `تم اختيار ${files.length} ملف` 
                      : `${files.length} file(s) selected`
                    }
                  </p>
                )}
              </div>

              <div className="flex gap-4 pt-4">
                <Button type="submit" disabled={loading} className="flex-1 h-12 text-lg">
                  {loading ? (
                    <div className="flex items-center justify-center">
                      <div className="animate-spin rounded-full h-5 w-5 border-b-2 border-white mr-2 rtl:ml-2 rtl:mr-0"></div>
                      {t('common.loading')}
                    </div>
                  ) : (
                    t('requests.submit')
                  )}
                </Button>
                <Button
                  type="button"
                  variant="outline"
                  onClick={() => navigate('/requests')}
                  disabled={loading}
                  className="h-12 px-8"
                >
                  {t('requests.cancel')}
                </Button>
              </div>
            </form>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
