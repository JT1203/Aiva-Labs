"use client";

import { useEffect, useRef, useState, type ReactNode } from "react";

interface LazyMountProps {
  children: ReactNode;
  fallback: ReactNode;
  className?: string;
  rootMargin?: string;
  threshold?: number;
}

/**
 * Defers mounting (and therefore fetching) code-split 3D dynamic() chunks
 * until the container comes near the viewport. Keeps fallback visible
 * with zero layout shift and prevents competing network downloads during
 * initial page load.
 */
export function LazyMount({
  children,
  fallback,
  className = "h-full w-full",
  rootMargin = "160px",
  threshold = 0.05,
}: LazyMountProps) {
  const ref = useRef<HTMLDivElement>(null);
  const [shouldLoad, setShouldLoad] = useState(false);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;

    const observer = new IntersectionObserver(
      (entries) => {
        if (entries[0]?.isIntersecting) {
          setShouldLoad(true);
          observer.disconnect();
        }
      },
      { rootMargin, threshold }
    );

    observer.observe(el);
    return () => observer.disconnect();
  }, [rootMargin, threshold]);

  return (
    <div ref={ref} className={className}>
      {shouldLoad ? children : fallback}
    </div>
  );
}
