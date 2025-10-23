import React, { useState } from 'react';
import { Star } from 'lucide-react';
import { Button } from './ui/button';
import { Textarea } from './ui/textarea';
import { useLanguage } from '../contexts/LanguageContext';
import { Card, CardContent, CardHeader, CardTitle } from './ui/card';

interface RatingSystemProps {
  requestId: string;
  currentRating?: number;
  onSubmitRating?: (rating: number, comment: string) => void;
  readonly?: boolean;
}

export function RatingSystem({ 
  requestId, 
  currentRating, 
  onSubmitRating,
  readonly = false 
}: RatingSystemProps) {
  const { language } = useLanguage();
  const [rating, setRating] = useState(currentRating || 0);
  const [hoverRating, setHoverRating] = useState(0);
  const [comment, setComment] = useState('');
  const [submitted, setSubmitted] = useState(!!currentRating);

  const handleSubmit = () => {
    if (rating > 0 && onSubmitRating) {
      onSubmitRating(rating, comment);
      setSubmitted(true);
    }
  };

  const ratingLabels = {
    ar: ['سيء جداً', 'سيء', 'مقبول', 'جيد', 'ممتاز'],
    en: ['Very Poor', 'Poor', 'Fair', 'Good', 'Excellent'],
  };

  return (
    <Card>
      <CardHeader>
        <CardTitle className="text-lg">
          {language === 'ar' ? 'تقييم الخدمة' : 'Service Rating'}
        </CardTitle>
      </CardHeader>
      <CardContent>
        {submitted && readonly ? (
          <div className="text-center space-y-4">
            <div className="flex justify-center gap-1">
              {[1, 2, 3, 4, 5].map((star) => (
                <Star
                  key={star}
                  className={`h-8 w-8 ${
                    star <= rating
                      ? 'fill-yellow-400 text-yellow-400'
                      : 'text-gray-300 dark:text-gray-600'
                  }`}
                />
              ))}
            </div>
            <p className="text-gray-600 dark:text-gray-400">
              {language === 'ar' 
                ? `تقييمك: ${rating}/5 - ${ratingLabels.ar[rating - 1]}`
                : `Your rating: ${rating}/5 - ${ratingLabels.en[rating - 1]}`
              }
            </p>
          </div>
        ) : (
          <div className="space-y-6">
            <div className="text-center space-y-4">
              <p className="text-gray-600 dark:text-gray-400">
                {language === 'ar' 
                  ? 'كيف كانت تجربتك مع خدمة الصيانة؟'
                  : 'How was your maintenance service experience?'
                }
              </p>
              
              <div className="flex justify-center gap-2">
                {[1, 2, 3, 4, 5].map((star) => (
                  <button
                    key={star}
                    type="button"
                    onClick={() => !readonly && setRating(star)}
                    onMouseEnter={() => !readonly && setHoverRating(star)}
                    onMouseLeave={() => !readonly && setHoverRating(0)}
                    className="transition-transform hover:scale-110 disabled:cursor-not-allowed"
                    disabled={readonly}
                  >
                    <Star
                      className={`h-10 w-10 transition-colors ${
                        star <= (hoverRating || rating)
                          ? 'fill-yellow-400 text-yellow-400'
                          : 'text-gray-300 dark:text-gray-600'
                      }`}
                    />
                  </button>
                ))}
              </div>

              {(hoverRating || rating) > 0 && (
                <p className="text-lg text-gray-900 dark:text-white animate-fade-in">
                  {language === 'ar' 
                    ? ratingLabels.ar[(hoverRating || rating) - 1]
                    : ratingLabels.en[(hoverRating || rating) - 1]
                  }
                </p>
              )}
            </div>

            {rating > 0 && !readonly && (
              <div className="space-y-4 animate-fade-in">
                <div className="space-y-2">
                  <label className="text-sm text-gray-700 dark:text-gray-300">
                    {language === 'ar' 
                      ? 'تعليقك (اختياري)'
                      : 'Your Comment (Optional)'
                    }
                  </label>
                  <Textarea
                    value={comment}
                    onChange={(e) => setComment(e.target.value)}
                    placeholder={language === 'ar' 
                      ? 'شاركنا رأيك حول الخدمة...'
                      : 'Share your feedback about the service...'
                    }
                    rows={3}
                  />
                </div>

                <Button 
                  onClick={handleSubmit} 
                  className="w-full"
                  disabled={submitted}
                >
                  {language === 'ar' ? 'إرسال التقييم' : 'Submit Rating'}
                </Button>
              </div>
            )}

            {submitted && (
              <div className="bg-green-50 dark:bg-green-900/20 border border-green-200 dark:border-green-800 rounded-lg p-4 text-center">
                <p className="text-green-800 dark:text-green-400">
                  {language === 'ar' 
                    ? 'شكراً لتقييمك! رأيك يهمنا.'
                    : 'Thank you for your rating! Your feedback matters.'
                  }
                </p>
              </div>
            )}
          </div>
        )}
      </CardContent>
    </Card>
  );
}
