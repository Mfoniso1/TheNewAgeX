import { useCallback, useEffect, useRef, useState } from 'react';

interface UseAutoCarouselOptions {
  itemCount: number;
  intervalMs?: number;
  initialIndex?: number;
  paused?: boolean;
  resumeAfterMs?: number | null; // null = stay paused after manual interaction
  onIndexChange?: (index: number) => void;
}

export function useAutoCarousel({
  itemCount,
  intervalMs = 4200,
  initialIndex = 0,
  paused = false,
  resumeAfterMs = 8000,
  onIndexChange,
}: UseAutoCarouselOptions) {
  const containerRef = useRef<HTMLDivElement | null>(null);
  const [activeIndex, setActiveIndex] = useState(initialIndex);
  const [userPaused, setUserPaused] = useState(false);

  const isProgrammaticScroll = useRef(false);
  const scrollTimeoutRef = useRef<number | null>(null);
  const resumeTimeoutRef = useRef<number | null>(null);
  const onIndexChangeRef = useRef(onIndexChange);
  onIndexChangeRef.current = onIndexChange;

  const pauseInteraction = useCallback(() => {
    setUserPaused(true);
    if (resumeTimeoutRef.current) {
      window.clearTimeout(resumeTimeoutRef.current);
      resumeTimeoutRef.current = null;
    }
    if (resumeAfterMs !== null) {
      resumeTimeoutRef.current = window.setTimeout(() => {
        setUserPaused(false);
      }, resumeAfterMs);
    }
  }, [resumeAfterMs]);

  const scrollToIndex = useCallback(
    (index: number, smooth = true) => {
      const safeIndex = ((index % itemCount) + itemCount) % itemCount;
      setActiveIndex(safeIndex);
      onIndexChangeRef.current?.(safeIndex);

      const container = containerRef.current;
      if (!container) return;
      const children = container.children;
      const target = children[safeIndex] as HTMLElement | undefined;
      if (!target) return;

      isProgrammaticScroll.current = true;
      const targetLeft =
        target.offsetLeft - (container.clientWidth - target.clientWidth) / 2;

      container.scrollTo({
        left: Math.max(0, targetLeft),
        behavior: smooth ? 'smooth' : 'auto',
      });

      window.setTimeout(() => {
        isProgrammaticScroll.current = false;
      }, 450);
    },
    [itemCount]
  );

  // Auto-advance only when container is actually horizontally scrollable (mobile)
  useEffect(() => {
    if (paused || userPaused || itemCount <= 1) return;

    const timer = window.setInterval(() => {
      const container = containerRef.current;
      if (!container) return;
      const isScrollable = container.scrollWidth > container.clientWidth + 12;
      if (!isScrollable) return;

      setActiveIndex((prev) => {
        const next = (prev + 1) % itemCount;
        const target = container.children[next] as HTMLElement | undefined;
        if (target) {
          isProgrammaticScroll.current = true;
          const targetLeft =
            target.offsetLeft - (container.clientWidth - target.clientWidth) / 2;
          container.scrollTo({
            left: Math.max(0, targetLeft),
            behavior: 'smooth',
          });
          window.setTimeout(() => {
            isProgrammaticScroll.current = false;
          }, 450);
        }
        onIndexChangeRef.current?.(next);
        return next;
      });
    }, intervalMs);

    return () => window.clearInterval(timer);
  }, [paused, userPaused, itemCount, intervalMs]);

  // Sync activeIndex when user manually swipes
  const handleScroll = useCallback(() => {
    if (isProgrammaticScroll.current) return;
    if (scrollTimeoutRef.current) {
      window.clearTimeout(scrollTimeoutRef.current);
    }
    scrollTimeoutRef.current = window.setTimeout(() => {
      const container = containerRef.current;
      if (!container) return;
      const center = container.scrollLeft + container.clientWidth / 2;
      let closestIdx = 0;
      let minDist = Infinity;

      Array.from(container.children).forEach((child, idx) => {
        const el = child as HTMLElement;
        const elCenter = el.offsetLeft + el.clientWidth / 2;
        const dist = Math.abs(elCenter - center);
        if (dist < minDist) {
          minDist = dist;
          closestIdx = idx;
        }
      });

      setActiveIndex(closestIdx);
      onIndexChangeRef.current?.(closestIdx);
    }, 100);
  }, []);

  useEffect(() => {
    return () => {
      if (scrollTimeoutRef.current) window.clearTimeout(scrollTimeoutRef.current);
      if (resumeTimeoutRef.current) window.clearTimeout(resumeTimeoutRef.current);
    };
  }, []);

  return {
    containerRef,
    activeIndex,
    setActiveIndex,
    scrollToIndex,
    handleScroll,
    pauseInteraction,
    isPaused: paused || userPaused,
  };
}
