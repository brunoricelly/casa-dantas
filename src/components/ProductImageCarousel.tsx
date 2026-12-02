import { useMemo, useState, type TouchEvent } from 'react';

type Props = {
  images?: string[];
  fallbackImage?: string;
  alt: string;
  clickable?: boolean;
  onOpen?: () => void;
  variant?: 'card' | 'modal';
};

function isCatalogSource(src: string) {
  try {
    const u = new URL(src);
    return u.protocol === 'https:' && u.hostname === 'files.chatwoot.space' && u.pathname.startsWith('/catalogo/');
  } catch {
    return false;
  }
}

function optimizedImageUrl(src: string, width: number, quality: number) {
  if (!isCatalogSource(src)) return src;
  return `/api/image?${new URLSearchParams({ src, w: String(width), q: String(quality) })}`;
}

export default function ProductImageCarousel({
  images = [],
  fallbackImage = '',
  alt,
  clickable = false,
  onOpen,
  variant = 'card',
}: Props) {
  const allImages = useMemo(() => {
    const list = (images || []).filter((s) => s && s !== '/placeholder.jpg');
    if (list.length > 0) return list;
    if (fallbackImage && fallbackImage !== '/placeholder.jpg') return [fallbackImage];
    return [];
  }, [images, fallbackImage]);

  const [idx, setIdx] = useState(0);
  const [broken, setBroken] = useState<Record<number, boolean>>({});
  const [touchX, setTouchX] = useState<number | null>(null);

  const hasImages = allImages.length > 0 && !broken[idx];
  const hasMultiple = allImages.length > 1;
  const w = variant === 'modal' ? 1200 : 640;
  const q = variant === 'modal' ? 78 : 72;

  const goPrev = () => hasMultiple && setIdx((p) => (p === 0 ? allImages.length - 1 : p - 1));
  const goNext = () => hasMultiple && setIdx((p) => (p === allImages.length - 1 ? 0 : p + 1));

  const onTouchStart = (e: TouchEvent<HTMLDivElement>) => setTouchX(e.touches[0]?.clientX ?? null);
  const onTouchEnd = (e: TouchEvent<HTMLDivElement>) => {
    if (touchX === null || !hasMultiple) return;
    const d = touchX - (e.changedTouches[0]?.clientX ?? touchX);
    if (Math.abs(d) > 40) d > 0 ? goNext() : goPrev();
    setTouchX(null);
  };

  return (
    <div className="space-y-3">
      <div
        className="relative aspect-[4/3] overflow-hidden rounded-xl bg-dantas-paper"
        onTouchStart={onTouchStart}
        onTouchEnd={onTouchEnd}
      >
        {hasImages ? (
          <button
            type="button"
            onClick={() => clickable && onOpen?.()}
            className={`block h-full w-full p-3 ${clickable ? 'cursor-zoom-in' : 'cursor-default'}`}
            aria-label={clickable ? `Ver detalhes de ${alt}` : alt}
          >
            <img
              key={allImages[idx]}
              src={optimizedImageUrl(allImages[idx], w, q)}
              alt={alt}
              onError={() => setBroken((b) => ({ ...b, [idx]: true }))}
              className="h-full w-full select-none object-contain transition-transform duration-300 ease-out group-hover:scale-[1.03]"
              loading={variant === "modal" ? "eager" : "lazy"}
              decoding="async"
              draggable={false}
            />
          </button>
        ) : (
          <div className="flex h-full w-full flex-col items-center justify-center gap-1 text-xs font-semibold uppercase tracking-[0.2em] text-dantas-indigo/80">
            <span>Casa Dantas</span>
            <span className="text-[11px] tracking-normal text-dantas-ink/75">Foto disponível no WhatsApp</span>
          </div>
        )}

        {hasMultiple && (
          <>
            <button type="button" onClick={goPrev} aria-label="Imagem anterior" className="absolute left-2 top-1/2 grid h-9 w-9 -translate-y-1/2 place-items-center rounded-full bg-white/90 text-lg font-bold text-dantas-navy shadow-sm">‹</button>
            <button type="button" onClick={goNext} aria-label="Próxima imagem" className="absolute right-2 top-1/2 grid h-9 w-9 -translate-y-1/2 place-items-center rounded-full bg-white/90 text-lg font-bold text-dantas-navy shadow-sm">›</button>
          </>
        )}
      </div>

      {hasMultiple && (
        <div className="flex gap-2 overflow-x-auto pb-1">
          {allImages.map((image, i) => (
            <button
              key={`${image}-${i}`}
              type="button"
              onClick={() => setIdx(i)}
              aria-label={`Selecionar imagem ${i + 1}`}
              className={`h-14 w-14 shrink-0 overflow-hidden rounded-lg border-2 transition ${i === idx ? 'border-dantas-indigo' : 'border-transparent opacity-70 hover:opacity-100'}`}
            >
              <img src={optimizedImageUrl(image, 160, 60)} alt="" className="h-full w-full object-cover" loading={variant === "modal" ? "eager" : "lazy"} decoding="async" />
            </button>
          ))}
        </div>
      )}
    </div>
  );
}
