import { useEffect, useState } from 'react';
import { ShieldCheck } from 'lucide-react';

interface ClinicImageProps {
  src: string;
  alt: string;
  className?: string;
  containerClassName?: string;
  fallbackLabel?: string;
  loading?: 'eager' | 'lazy';
}

export function ClinicImage({
  src,
  alt,
  className = 'w-full h-full object-cover',
  containerClassName = '',
  fallbackLabel = 'SmileCare Dental Clinic',
  loading = 'eager',
}: ClinicImageProps) {
  const [hasError, setHasError] = useState(false);

  useEffect(() => {
    setHasError(false);
  }, [src]);

  if (hasError) {
    return (
      <div
        className={`flex flex-col items-center justify-center bg-gradient-to-br from-mint-50 via-mint-100 to-slate-100 text-navy-900 p-6 text-center ${containerClassName}`}
        role="img"
        aria-label={alt}
      >
        <ShieldCheck className="w-10 h-10 text-teal-700 mb-3" aria-hidden="true" />
        <p className="font-display font-semibold text-sm text-navy-900">{fallbackLabel}</p>
        <p className="text-xs text-slate-600 mt-1">Nungambakkam, Chennai</p>
      </div>
    );
  }

  return (
    <div className={`overflow-hidden bg-mint-50 ${containerClassName}`}>
      <img
        src={src}
        alt={alt}
        loading={loading}
        referrerPolicy="no-referrer"
        onError={() => setHasError(true)}
        className={className}
      />
    </div>
  );
}
