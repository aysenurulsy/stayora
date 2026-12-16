import { useState, useEffect, useRef } from 'react';

const SAFE_BACKUP_PHOTO =
  'https://images.unsplash.com/photo-1566073771259-6a8506099945?auto=format&fit=crop&w=1200&h=800&q=85';

function buildFallbackSvg(label = 'Stayora') {
  const safeLabel = String(label).slice(0, 32).replace(/[<>&"']/g, '');
  const svg = `
    <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 800 520" width="800" height="520">
      <defs>
        <linearGradient id="bg" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stop-color="#183B35"/>
          <stop offset="60%" stop-color="#224E46"/>
          <stop offset="100%" stop-color="#14302B"/>
        </linearGradient>
      </defs>
      <rect width="800" height="520" fill="url(#bg)"/>
      <circle cx="670" cy="100" r="140" fill="none" stroke="#D6B98C" stroke-opacity="0.18" stroke-width="1.5"/>
      <circle cx="670" cy="100" r="95" fill="none" stroke="#D6B98C" stroke-opacity="0.22" stroke-width="1.5"/>
      <g transform="translate(340, 165)" fill="none" stroke="#D6B98C" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round">
        <path d="M10 95V42L60 8L110 42V95"/>
        <path d="M40 95V58H80V95"/>
        <circle cx="60" cy="34" r="5" fill="#D6B98C"/>
      </g>
      <text x="400" y="315" text-anchor="middle" font-family="Georgia, serif" font-size="28" fill="#F7F5F0" letter-spacing="1.5">STAYORA</text>
      <text x="400" y="348" text-anchor="middle" font-family="sans-serif" font-size="16" fill="#D6B98C" opacity="0.92">${safeLabel}</text>
      <text x="400" y="382" text-anchor="middle" font-family="sans-serif" font-size="13" fill="#F7F5F0" opacity="0.65">Seçkin Konaklama</text>
    </svg>
  `.trim();
  return `data:image/svg+xml;charset=utf-8,${encodeURIComponent(svg)}`;
}

export default function SmartImage({
  src,
  fallbackSrc,
  alt,
  fallbackLabel,
  className = '',
  eager = false,
}) {
  const imgRef = useRef(null);
  const [currentSrc, setCurrentSrc] = useState(src || fallbackSrc || SAFE_BACKUP_PHOTO);
  const [stage, setStage] = useState(0); // 0 = primary, 1 = fallbackSrc, 2 = SAFE_BACKUP_PHOTO, 3 = svg
  const [loaded, setLoaded] = useState(false);

  useEffect(() => {
    const nextSrc = src || fallbackSrc || SAFE_BACKUP_PHOTO;
    setCurrentSrc(nextSrc);
    setStage(0);
    if (imgRef.current && imgRef.current.complete && imgRef.current.naturalWidth > 0 && imgRef.current.src === nextSrc) {
      setLoaded(true);
    } else {
      setLoaded(false);
    }
  }, [src, fallbackSrc]);

  const handleError = () => {
    if (stage === 0 && fallbackSrc && fallbackSrc !== currentSrc) {
      setStage(1);
      setCurrentSrc(fallbackSrc);
    } else if (stage <= 1 && SAFE_BACKUP_PHOTO !== currentSrc) {
      setStage(2);
      setCurrentSrc(SAFE_BACKUP_PHOTO);
    } else if (stage < 3) {
      setStage(3);
      setCurrentSrc(buildFallbackSvg(fallbackLabel || alt || 'Stayora'));
      setLoaded(true);
    }
  };

  return (
    <div className={`smart-image ${loaded ? 'is-loaded' : ''} ${className}`}>
      <img
        ref={imgRef}
        src={currentSrc}
        alt={alt}
        loading={eager ? 'eager' : 'lazy'}
        decoding="async"
        referrerPolicy="no-referrer"
        onLoad={() => setLoaded(true)}
        onError={handleError}
      />
    </div>
  );
}
