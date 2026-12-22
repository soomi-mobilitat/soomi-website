import { useEffect, useRef, useState } from 'react';
import { useIsMobile } from '@/hooks/use-mobile';
import { cn } from '@/lib/utils';

const INTERVAL_MS = 10000;
// A swipe this long, mostly sideways, changes the page
const SWIPE_PX = 40;
// Sideways trackpad scrolling needed to change the page, and how long one gesture lasts: its
// momentum keeps sending wheel events after the page has changed
const WHEEL_PX = 60;
const WHEEL_GESTURE_MS = 700;

// Pick by screen density rather than layout width: small UI text in the captures needs about 2x
// the displayed pixels to stay sharp (≈260px wide), so 1x screens get the 540w file and denser ones
// the full 720w `name.webp`
const srcSetFor = (src: string) => `${src.replace(/\.webp$/, '-540w.webp')} 1x, ${src} 2x`;

type Screenshot = { src: string; alt: string };

const ScreenshotCarousel = ({ screenshots }: { screenshots: Screenshot[] }) => {
  const isMobile = useIsMobile();
  const visible = isMobile ? 1 : 2;
  const pages = Math.ceil(screenshots.length / visible);
  const [page, setPage] = useState(0);

  // Keep the page in range when switching between one and two screenshots
  const currentPage = page % pages;
  const goBy = (step: number) => setPage((currentPage + step + pages) % pages);

  const swipeStart = useRef<{ x: number; y: number } | null>(null);
  const onPointerDown = (e: React.PointerEvent) => {
    swipeStart.current = { x: e.clientX, y: e.clientY };
  };
  const onPointerUp = (e: React.PointerEvent) => {
    const start = swipeStart.current;
    swipeStart.current = null;
    if (!start) return;
    const dx = e.clientX - start.x;
    const dy = e.clientY - start.y;
    if (Math.abs(dx) >= SWIPE_PX && Math.abs(dx) > Math.abs(dy)) goBy(dx < 0 ? 1 : -1);
  };

  const wheel = useRef({ dx: 0, lockedUntil: 0 });
  const onWheel = (e: React.WheelEvent) => {
    // Vertical scrolling stays the page's
    if (Math.abs(e.deltaX) <= Math.abs(e.deltaY)) return;
    const w = wheel.current;
    if (e.timeStamp < w.lockedUntil) {
      w.lockedUntil = e.timeStamp + WHEEL_GESTURE_MS;
      return;
    }
    w.dx += e.deltaX;
    if (Math.abs(w.dx) < WHEEL_PX) return;
    goBy(w.dx > 0 ? 1 : -1);
    w.dx = 0;
    w.lockedUntil = e.timeStamp + WHEEL_GESTURE_MS;
  };

  useEffect(() => {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    const id = setInterval(() => setPage((p) => (p + 1) % pages), INTERVAL_MS);
    return () => clearInterval(id);
  }, [pages, page]); // restart the timer after a manual change

  return (
    <div className="relative z-10 flex flex-col items-center">
      <div
        // pan-y: the browser keeps vertical scrolling, the sideways swipe is ours.
        // overscroll-x-contain: a sideways trackpad scroll doesn't go back in history
        className="flex gap-4 lg:gap-6 touch-pan-y overscroll-x-contain select-none"
        onPointerDown={onPointerDown}
        onPointerUp={onPointerUp}
        onPointerCancel={() => (swipeStart.current = null)}
        onWheel={onWheel}
      >
        {Array.from({ length: visible }, (_, slot) => {
          const active = (currentPage * visible + slot) % screenshots.length;
          return (
            <div
              key={slot}
              // The prerendered HTML has two slots: hide the second one on phones until hydration removes it
              className={cn(
                'relative aspect-[1206/2622] w-[260px] sm:w-[280px] md:w-[220px] lg:w-[230px] xl:w-[260px] overflow-hidden rounded-[11%/5.1%] shadow-xl',
                slot === 1 && 'hidden md:block'
              )}
            >
              {screenshots.map((shot, i) => (
                <img
                  key={shot.src}
                  src={shot.src}
                  srcSet={srcSetFor(shot.src)}
                  alt={shot.alt}
                  // A mouse swipe would drag the image instead
                  draggable={false}
                  width={720}
                  height={1565}
                  aria-hidden={i !== active}
                  // Only the shown screenshot competes for bandwidth on load
                  loading={i === active ? undefined : 'lazy'}
                  fetchPriority={i === active ? undefined : 'low'}
                  className={cn(
                    'absolute inset-0 w-full h-full transition-opacity duration-700',
                    slot === 1 && 'delay-150',
                    i === active ? 'opacity-100' : 'opacity-0'
                  )}
                />
              ))}
            </div>
          );
        })}
      </div>

      {/* Page indicators */}
      <div className="flex mt-4">
        {Array.from({ length: pages }, (_, i) => (
          <button
            key={i}
            type="button"
            aria-label={`Captura ${i + 1} de ${pages}`}
            aria-current={i === currentPage}
            onClick={() => setPage(i)}
            className="group p-2" // padding gives a comfortable tap target around the small dot
          >
            <span
              className={cn(
                'block h-2 rounded-full transition-all',
                i === currentPage ? 'w-6 bg-soomi-500' : 'w-2 bg-gray-300 group-hover:bg-gray-400'
              )}
            />
          </button>
        ))}
      </div>
    </div>
  );
};

export default ScreenshotCarousel;
