import { useCallback, useEffect, useMemo, useRef, useState, type TouchEvent } from 'react';
import { ChevronLeft, ChevronRight, MessageCircle, Sparkles } from 'lucide-react';
import type { HeroSlide } from '@/data/hero';

type Props = {
  slides: HeroSlide[];
  whatsappLink: string;
};

const FILTER_TABS = [
  { slug: 'todos', label: 'Todos' },
  { slug: 'feminino', label: 'Feminino' },
  { slug: 'rasteiras', label: 'Rasteiras' },
  { slug: 'tamancos', label: 'Tamancos' },
  { slug: 'papetes', label: 'Papetes' },
  { slug: 'scarpins', label: 'Scarpins' },
  { slug: 'esportivo', label: 'Esportivo' },
  { slug: 'infantil', label: 'Infantil' },
];

export default function HeroShowcaseCarousel({ slides, whatsappLink }: Props) {
  const [activeCat, setActiveCat] = useState('todos');
  const filtered = useMemo(
    () => (activeCat === 'todos' ? slides : slides.filter((s) => s.category === activeCat)),
    [activeCat, slides]
  );

  const [index, setIndex] = useState(0);
  const [paused, setPaused] = useState(false);
  const [reducedMotion, setReducedMotion] = useState(false);
  const [dragOffset, setDragOffset] = useState(0);
  const touchStartX = useRef<number | null>(null);
  const touchStartY = useRef<number | null>(null);
  const isHorizontalSwipe = useRef<boolean | null>(null);

  useEffect(() => {
    setIndex(0);
  }, [activeCat]);

  useEffect(() => {
    const mq = window.matchMedia('(prefers-reduced-motion: reduce)');
    setReducedMotion(mq.matches);
    const onChange = () => setReducedMotion(mq.matches);
    mq.addEventListener('change', onChange);
    return () => mq.removeEventListener('change', onChange);
  }, []);

  const total = filtered.length;
  const safeIndex = total > 0 ? ((index % total) + total) % total : 0;
  const current = filtered[safeIndex] ?? slides[0];

  const goNext = useCallback(() => {
    if (total <= 1) return;
    setIndex((i) => (i + 1) % total);
  }, [total]);

  const goPrev = useCallback(() => {
    if (total <= 1) return;
    setIndex((i) => (i - 1 + total) % total);
  }, [total]);

  useEffect(() => {
    if (paused || reducedMotion || total <= 1) return;
    const id = window.setInterval(goNext, 4200);
    return () => window.clearInterval(id);
  }, [paused, reducedMotion, total, goNext]);

  const onTouchStart = (e: TouchEvent<HTMLDivElement>) => {
    touchStartX.current = e.touches[0]?.clientX ?? null;
    touchStartY.current = e.touches[0]?.clientY ?? null;
    isHorizontalSwipe.current = null;
    setPaused(true);
  };

  const onTouchMove = (e: TouchEvent<HTMLDivElement>) => {
    if (touchStartX.current === null || touchStartY.current === null) return;
    const dx = (e.touches[0]?.clientX ?? touchStartX.current) - touchStartX.current;
    const dy = (e.touches[0]?.clientY ?? touchStartY.current) - touchStartY.current;
    if (isHorizontalSwipe.current === null && (Math.abs(dx) > 8 || Math.abs(dy) > 8)) {
      isHorizontalSwipe.current = Math.abs(dx) > Math.abs(dy);
    }
    if (isHorizontalSwipe.current) {
      setDragOffset(Math.max(-90, Math.min(90, dx * 0.45)));
    }
  };

  const onTouchEnd = (e: TouchEvent<HTMLDivElement>) => {
    if (touchStartX.current !== null && isHorizontalSwipe.current) {
      const dx = (e.changedTouches[0]?.clientX ?? touchStartX.current) - touchStartX.current;
      if (dx < -36) goNext();
      else if (dx > 36) goPrev();
    }
    touchStartX.current = null;
    touchStartY.current = null;
    isHorizontalSwipe.current = null;
    setDragOffset(0);
    window.setTimeout(() => setPaused(false), 3500);
  };

  const waMsg = encodeURIComponent(
    `Olá, Casa Dantas! Vi este modelo no carrossel do site:\nRef: ${current.sku} — ${current.name} (${current.brand})\nTem na minha numeração?`
  );

  return (
    <div
      className="relative w-full select-none"
      onMouseEnter={() => setPaused(true)}
      onMouseLeave={() => setPaused(false)}
    >
      {/* Category filter pills — wrap cleanly on desktop, smooth scroll on mobile */}
      <div
        className="no-scrollbar -mx-1 mb-2.5 flex gap-1.5 overflow-x-auto px-1 pb-1 sm:flex-wrap sm:overflow-visible"
        role="tablist"
        aria-label="Filtrar variedade do carrossel"
      >
        {FILTER_TABS.map((tab) => {
          const active = activeCat === tab.slug;
          return (
            <button
              key={tab.slug}
              type="button"
              role="tab"
              aria-selected={active}
              onClick={() => setActiveCat(tab.slug)}
              className={`min-h-9 shrink-0 rounded-full px-2.5 text-[11px] font-bold tracking-wide transition-all duration-200 active:scale-95 ${
                active
                  ? 'bg-dantas-indigo text-white shadow-sm'
                  : 'border border-dantas-indigo/15 bg-white text-dantas-ink/75 hover:border-dantas-indigo/40 hover:text-dantas-indigo'
              }`}
            >
              {tab.label}
            </button>
          );
        })}
      </div>

      {/* 3D Perspective Stage */}
      <div
        className="relative overflow-hidden rounded-3xl border border-dantas-indigo/12 bg-white p-3 shadow-soft sm:p-4"
        style={{ perspective: '1100px' }}
        onTouchStart={onTouchStart}
        onTouchMove={onTouchMove}
        onTouchEnd={onTouchEnd}
      >
        {/* Top bar inside stage */}
        <div className="mb-2 flex items-center justify-between gap-2 px-1">
          <span className="inline-flex items-center gap-1.5 rounded-full bg-dantas-paper px-3 py-1 text-[11px] font-bold uppercase tracking-[0.16em] text-dantas-indigo">
            <Sparkles size={12} className="text-dantas-coral" aria-hidden="true" />
            {current.categoryLabel} · {current.brand}
          </span>
          <span className="text-xs font-bold tabular-nums text-dantas-ink/60">
            {String(safeIndex + 1).padStart(2, '0')} / {String(total).padStart(2, '0')}
          </span>
        </div>

        {/* Stacked 3D Depth Deck */}
        <div className="relative mx-auto aspect-[4/3.1] w-full overflow-hidden rounded-2xl bg-gradient-to-b from-dantas-paper/70 via-white to-dantas-paper/90 sm:aspect-[4/2.85]">
          {filtered.map((slide, i) => {
            let offset = i - safeIndex;
            if (total > 2) {
              if (offset > total / 2) offset -= total;
              if (offset < -total / 2) offset += total;
            }
            const isCurrent = offset === 0;
            const isVisible = Math.abs(offset) <= 1;
            if (!isVisible) return null;

            const tx = offset * 86 + (isCurrent ? dragOffset * 0.35 : 0);
            const scale = isCurrent ? 1 : 0.86;
            const rotY = offset * -14;
            const opacity = isCurrent ? 1 : 0.28;
            const zIndex = isCurrent ? 20 : 10;

            return (
              <a
                key={`${activeCat}-${slide.sku}`}
                href={slide.href}
                tabIndex={isCurrent ? 0 : -1}
                aria-hidden={!isCurrent}
                className="absolute inset-0 flex items-center justify-center p-3 sm:p-5"
                style={{
                  zIndex,
                  opacity,
                  transform: reducedMotion
                    ? `translate3d(${offset * 100}%, 0, 0)`
                    : `translate3d(${tx}%, 0, ${isCurrent ? 0 : -60}px) scale(${scale}) rotateY(${rotY}deg)`,
                  transition:
                    dragOffset !== 0
                      ? 'none'
                      : 'transform 520ms cubic-bezier(0.23, 1, 0.32, 1), opacity 420ms ease',
                  pointerEvents: isCurrent ? 'auto' : 'none',
                }}
              >
                <img
                  src={slide.src}
                  srcSet={`${slide.src} 640w, ${slide.srcLg} 960w`}
                  sizes="(max-width: 640px) 88vw, 480px"
                  alt={isCurrent ? `${slide.name} — ${slide.brand}` : ''}
                  width="640"
                  height="640"
                  loading={i === 0 ? 'eager' : 'lazy'}
                  fetchPriority={i === 0 ? 'high' : 'auto'}
                  decoding="async"
                  draggable={false}
                  className="h-full w-full object-contain drop-shadow-[0_18px_24px_rgba(30,32,87,0.16)] transition-transform duration-500 ease-out"
                />
              </a>
            );
          })}

          {/* Prev / Next touch buttons */}
          {total > 1 && (
            <>
              <button
                type="button"
                onClick={() => {
                  setPaused(true);
                  goPrev();
                }}
                aria-label="Modelo anterior"
                className="absolute left-2 top-1/2 z-30 grid h-11 w-11 -translate-y-1/2 place-items-center rounded-full border border-dantas-indigo/15 bg-white/92 text-dantas-navy shadow-sm backdrop-blur-sm transition active:scale-90"
              >
                <ChevronLeft size={20} />
              </button>
              <button
                type="button"
                onClick={() => {
                  setPaused(true);
                  goNext();
                }}
                aria-label="Próximo modelo"
                className="absolute right-2 top-1/2 z-30 grid h-11 w-11 -translate-y-1/2 place-items-center rounded-full border border-dantas-indigo/15 bg-white/92 text-dantas-navy shadow-sm backdrop-blur-sm transition active:scale-90"
              >
                <ChevronRight size={20} />
              </button>
            </>
          )}
        </div>

        {/* Active product info + direct WhatsApp CTA */}
        <div className="mt-3 flex flex-col gap-3 px-1 sm:flex-row sm:items-center sm:justify-between">
          <div className="min-w-0">
            <p className="text-[11px] font-bold uppercase tracking-[0.18em] text-dantas-terracota">
              Ref. {current.sku}
            </p>
            <a
              href={current.href}
              className="mt-0.5 block truncate font-display text-xl text-dantas-navy hover:text-dantas-coral sm:text-2xl"
            >
              {current.name}
            </a>
          </div>
          <a
            href={`${whatsappLink}?text=${waMsg}`}
            target="_blank"
            rel="noreferrer"
            className="btn-primary !min-h-11 shrink-0 !px-4 !py-2.5 !text-xs"
          >
            <MessageCircle size={15} aria-hidden="true" />
            Consultar este par
          </a>
        </div>

        {/* Thumbnail strip — swipeable on mobile */}
        {total > 1 && (
          <div className="no-scrollbar mt-3 flex gap-2 overflow-x-auto border-t border-dantas-indigo/10 pt-3">
            {filtered.map((slide, i) => {
              const active = i === safeIndex;
              return (
                <button
                  key={`thumb-${activeCat}-${slide.sku}`}
                  type="button"
                  onClick={() => {
                    setPaused(true);
                    setIndex(i);
                  }}
                  aria-label={`Ver ${slide.name}`}
                  aria-current={active ? 'true' : undefined}
                  className={`relative h-14 w-14 shrink-0 overflow-hidden rounded-xl border-2 bg-dantas-paper p-1 transition-all duration-200 active:scale-95 ${
                    active
                      ? 'border-dantas-coral shadow-sm ring-2 ring-dantas-coral/20'
                      : 'border-transparent opacity-65 hover:opacity-100'
                  }`}
                >
                  <img
                    src={slide.thumb}
                    alt=""
                    width="56"
                    height="56"
                    loading="lazy"
                    decoding="async"
                    className="h-full w-full object-contain"
                  />
                </button>
              );
            })}
          </div>
        )}
      </div>
    </div>
  );
}
