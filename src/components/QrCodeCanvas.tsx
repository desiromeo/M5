import { useEffect, useState } from 'react';
import QRCode from 'qrcode';

interface QrCodeCanvasProps {
  value: string;
  onDataUrlReady?: (dataUrl: string) => void;
}

export function QrCodeCanvas({ value, onDataUrlReady }: QrCodeCanvasProps) {
  const [dataUrl, setDataUrl] = useState<string>('');

  useEffect(() => {
    let active = true;
    QRCode.toDataURL(value, {
      width: 280,
      margin: 0,
      color: {
        dark: '#140E0B',
        light: '#D6C2AE',
      },
      errorCorrectionLevel: 'M',
    })
      .then((url) => {
        if (!active) return;
        setDataUrl(url);
        onDataUrlReady?.(url);
      })
      .catch(() => {
        if (!active) return;
        setDataUrl('');
      });

    return () => {
      active = false;
    };
  }, [value, onDataUrlReady]);

  return (
    <div className="w-24 h-24 sm:w-28 sm:h-28 shrink-0 rounded-lg bg-[#D6C2AE] flex items-center justify-center overflow-hidden">
      {dataUrl ? (
        <img
          src={dataUrl}
          alt="Code QR d’entrée personnel"
          className="w-full h-full object-contain"
        />
      ) : (
        <span className="text-xs font-mono text-[#140E0B]">QR</span>
      )}
    </div>
  );
}
