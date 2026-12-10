import { useCallback, useEffect, useRef } from "react";

interface ScrollOptions {
  alignToChild?: boolean;
  duration?: number;
}

/**
 * Smoothly scrolls a horizontally overflowing filter bar on mobile viewports (< 640px)
 * so off-screen filter pills slide into view when selected.
 */
export function useMobileFilterScroll() {
  const filterScrollRef = useRef<HTMLDivElement>(null);
  const animFrameRef = useRef<number | null>(null);

  const cancelAnimation = useCallback(() => {
    if (animFrameRef.current !== null) {
      cancelAnimationFrame(animFrameRef.current);
      animFrameRef.current = null;
    }
  }, []);

  useEffect(() => cancelAnimation, [cancelAnimation]);

  const getChildTargetLeft = (container: HTMLDivElement, index: number, maxScroll: number) => {
    if (index < 2) return 0;
    const child = container.children[index] as HTMLElement | undefined;
    if (!child) return null;
    const containerRect = container.getBoundingClientRect();
    const childRect = child.getBoundingClientRect();
    const paddingLeft = parseFloat(getComputedStyle(container).paddingLeft) || 4;
    const rawTarget = container.scrollLeft + (childRect.left - containerRect.left - paddingLeft);
    return Math.max(0, Math.min(rawTarget, maxScroll));
  };

  const smoothSlide = useCallback(
    (targetLeft: number, duration = 650) => {
      const container = filterScrollRef.current;
      if (!container) return;

      cancelAnimation();

      const startLeft = container.scrollLeft;
      const distance = targetLeft - startLeft;
      if (Math.abs(distance) < 2) return;

      const startTime = performance.now();

      const step = (currentTime: number) => {
        const elapsed = currentTime - startTime;
        const progress = Math.min(elapsed / duration, 1);
        const ease = 1 - Math.pow(1 - progress, 3);
        container.scrollLeft = startLeft + distance * ease;

        if (progress < 1) {
          animFrameRef.current = requestAnimationFrame(step);
        } else {
          animFrameRef.current = null;
        }
      };

      animFrameRef.current = requestAnimationFrame(step);
    },
    [cancelAnimation]
  );

  const scrollForSelection = useCallback(
    (index: number, { alignToChild = false, duration = 650 }: ScrollOptions = {}) => {
      if (typeof window === "undefined" || window.innerWidth >= 640) return;
      const container = filterScrollRef.current;
      if (!container) return;

      const maxScroll = container.scrollWidth - container.clientWidth;
      if (maxScroll <= 0) return;

      if (alignToChild) {
        const target = getChildTargetLeft(container, index, maxScroll);
        if (target !== null) smoothSlide(target, duration);
      } else {
        smoothSlide(index >= 2 ? maxScroll : 0, duration);
      }
    },
    [smoothSlide]
  );

  const alignImmediate = useCallback((index: number) => {
    if (typeof window === "undefined" || window.innerWidth >= 640) return;
    const container = filterScrollRef.current;
    if (!container) return;

    const maxScroll = container.scrollWidth - container.clientWidth;
    if (maxScroll <= 0) return;

    const target = getChildTargetLeft(container, index, maxScroll);
    if (target !== null) {
      container.scrollLeft = target;
    }
  }, []);

  return {
    filterScrollRef,
    cancelAnimation,
    scrollForSelection,
    alignImmediate,
  };
}
