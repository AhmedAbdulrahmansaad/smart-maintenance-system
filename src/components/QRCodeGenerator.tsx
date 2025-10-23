import React, { useEffect, useRef } from 'react';
import { Button } from './ui/button';
import { Download, Share2 } from 'lucide-react';
import { useLanguage } from '../contexts/LanguageContext';

interface QRCodeGeneratorProps {
  requestId: string;
  size?: number;
}

export function QRCodeGenerator({ requestId, size = 200 }: QRCodeGeneratorProps) {
  const { language } = useLanguage();
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    generateQRCode();
  }, [requestId]);

  const generateQRCode = () => {
    if (!canvasRef.current) return;

    const canvas = canvasRef.current;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    // Simple QR-like pattern (for demo - in production use a proper QR library)
    const qrSize = size;
    const moduleSize = qrSize / 25;

    canvas.width = qrSize;
    canvas.height = qrSize;

    // Background
    ctx.fillStyle = '#ffffff';
    ctx.fillRect(0, 0, qrSize, qrSize);

    // Generate pattern based on requestId
    ctx.fillStyle = '#000000';
    const seed = requestId.split('').reduce((acc, char) => acc + char.charCodeAt(0), 0);
    
    for (let y = 0; y < 25; y++) {
      for (let x = 0; x < 25; x++) {
        const shouldFill = ((x + y + seed) % 3 === 0) || ((x * y + seed) % 5 === 0);
        if (shouldFill) {
          ctx.fillRect(x * moduleSize, y * moduleSize, moduleSize, moduleSize);
        }
      }
    }

    // Add corners (finder patterns)
    const cornerSize = moduleSize * 7;
    [
      [0, 0],
      [qrSize - cornerSize, 0],
      [0, qrSize - cornerSize],
    ].forEach(([cx, cy]) => {
      ctx.fillStyle = '#000000';
      ctx.fillRect(cx, cy, cornerSize, cornerSize);
      ctx.fillStyle = '#ffffff';
      ctx.fillRect(cx + moduleSize, cy + moduleSize, cornerSize - moduleSize * 2, cornerSize - moduleSize * 2);
      ctx.fillStyle = '#000000';
      ctx.fillRect(cx + moduleSize * 2, cy + moduleSize * 2, cornerSize - moduleSize * 4, cornerSize - moduleSize * 4);
    });

    // Add logo in center
    ctx.fillStyle = '#3b82f6';
    const logoSize = moduleSize * 5;
    const logoX = (qrSize - logoSize) / 2;
    const logoY = (qrSize - logoSize) / 2;
    ctx.fillRect(logoX, logoY, logoSize, logoSize);
    
    ctx.fillStyle = '#ffffff';
    ctx.font = `${moduleSize * 2}px Arial`;
    ctx.textAlign = 'center';
    ctx.textBaseline = 'middle';
    ctx.fillText('KKU', qrSize / 2, qrSize / 2);
  };

  const downloadQRCode = () => {
    if (!canvasRef.current) return;
    const url = canvasRef.current.toDataURL('image/png');
    const link = document.createElement('a');
    link.download = `QR-${requestId}.png`;
    link.href = url;
    link.click();
  };

  const shareQRCode = async () => {
    if (!canvasRef.current) return;
    
    canvasRef.current.toBlob(async (blob) => {
      if (!blob) return;
      
      const file = new File([blob], `QR-${requestId}.png`, { type: 'image/png' });
      
      if (navigator.share) {
        try {
          await navigator.share({
            files: [file],
            title: language === 'ar' ? `رمز QR للطلب ${requestId}` : `QR Code for Request ${requestId}`,
            text: language === 'ar' ? 'مشاركة رمز QR' : 'Share QR Code',
          });
        } catch (err) {
          console.error('Error sharing:', err);
        }
      }
    });
  };

  return (
    <div className="flex flex-col items-center gap-4 p-4 bg-white dark:bg-gray-800 rounded-xl border-2 border-gray-200 dark:border-gray-700">
      <div className="p-4 bg-white rounded-lg">
        <canvas ref={canvasRef} className="rounded" />
      </div>
      <p className="text-sm text-gray-600 dark:text-gray-400 text-center">
        {language === 'ar' 
          ? `رمز QR للطلب: ${requestId}` 
          : `QR Code for Request: ${requestId}`
        }
      </p>
      <div className="flex gap-2">
        <Button onClick={downloadQRCode} variant="outline" size="sm">
          <Download className="h-4 w-4 mr-2 rtl:ml-2 rtl:mr-0" />
          {language === 'ar' ? 'تحميل' : 'Download'}
        </Button>
        {navigator.share && (
          <Button onClick={shareQRCode} variant="outline" size="sm">
            <Share2 className="h-4 w-4 mr-2 rtl:ml-2 rtl:mr-0" />
            {language === 'ar' ? 'مشاركة' : 'Share'}
          </Button>
        )}
      </div>
    </div>
  );
}
