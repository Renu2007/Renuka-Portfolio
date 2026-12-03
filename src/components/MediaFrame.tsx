import { useState } from 'react';
import { Layers } from 'lucide-react';

interface MediaFrameProps {
  src: string;
  alt: string;
  fallbackTitle: string;
  className?: string;
  imgClassName?: string;
  fit?: 'cover' | 'contain';
}

export function MediaFrame({
  src,
  alt,
  fallbackTitle,
  className = '',
  imgClassName = '',
  fit = 'cover',
}: MediaFrameProps) {
  const [hasError, setHasError] = useState(false);

  if (hasError || !src) {
    return (
      <div
        className={`flex flex-col items-center justify-center bg-gradient-to-br from-[#0B1222] via-[#0F172A] to-[#172554] text-[#CBD5E1] p-8 ${className}`}
        role="img"
        aria-label={alt}
      >
        <div className="w-12 h-12 rounded-xl bg-[#0B1222] border border-white/15 flex items-center justify-center mb-3">
          <Layers className="w-5 h-5 text-[#38BDF8]" aria-hidden="true" />
        </div>
        <p className="text-sm font-medium text-[#F8FAFC] text-center">{fallbackTitle}</p>
      </div>
    );
  }

  const fitClass = fit === 'contain' ? 'object-contain' : 'object-cover';

  return (
    <div className={`overflow-hidden bg-[#0F172A] ${className}`}>
      <img
        src={src}
        alt={alt}
        referrerPolicy="no-referrer"
        onError={() => setHasError(true)}
        className={`w-full h-full ${fitClass} ${imgClassName}`}
      />
    </div>
  );
}
