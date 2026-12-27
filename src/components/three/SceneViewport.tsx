"use client";

import React, { useEffect, useRef, useState } from "react";
import { usePageVisibility, useQualityTier } from "@/hooks/useQualityTier";

interface ErrorBoundaryState {
  hasError: boolean;
}

class SceneErrorBoundary extends React.Component<
  { fallback: React.ReactNode; children: React.ReactNode },
  ErrorBoundaryState
> {
  constructor(props: { fallback: React.ReactNode; children: React.ReactNode }) {
    super(props);
    this.state = { hasError: false };
  }

  static getDerivedStateFromError(): ErrorBoundaryState {
    return { hasError: true };
  }

  componentDidCatch() {
    // Gracefully degrade to visual fallback without crashing the page
  }

  render() {
    if (this.state.hasError) {
      return this.props.fallback;
    }
    return this.props.children;
  }
}

interface SceneViewportProps {
  className?: string;
  eager?: boolean;
  rootMargin?: string;
  fallback: React.ReactNode;
  children: (ctx: {
    active: boolean;
    dpr: [number, number];
    particleScale: number;
    sphereSegments: number;
    allowHighResTextures: boolean;
    reducedMotion: boolean;
    tier: "high" | "balanced" | "low";
  }) => React.ReactNode;
}

export function SceneViewport({
  className = "",
  eager = false,
  rootMargin = "360px",
  fallback,
  children,
}: SceneViewportProps) {
  const containerRef = useRef<HTMLDivElement>(null);
  const [mounted, setMounted] = useState(eager);
  const [inView, setInView] = useState(eager);
  const pageVisible = usePageVisibility();
  const quality = useQualityTier();

  useEffect(() => {
    const el = containerRef.current;
    if (!el) return;

    const mountObserver = new IntersectionObserver(
      (entries) => {
        const entry = entries[0];
        if (!entry) return;
        // Mount only when near viewport and unmount far off-screen to avoid
        // keeping 5 simultaneous WebGL2 contexts competing for GPU memory/FPS.
        setMounted(entry.isIntersecting);
      },
      { rootMargin, threshold: 0.01 }
    );

    const activeObserver = new IntersectionObserver(
      (entries) => {
        const entry = entries[0];
        if (!entry) return;
        setInView(entry.isIntersecting);
      },
      { rootMargin: "40px", threshold: 0.01 }
    );

    mountObserver.observe(el);
    activeObserver.observe(el);
    return () => {
      mountObserver.disconnect();
      activeObserver.disconnect();
    };
  }, [rootMargin]);

  const shouldRenderCanvas =
    quality.ready && quality.tier !== "fallback" && mounted;

  return (
    <div ref={containerRef} className={`relative ${className}`}>
      {shouldRenderCanvas ? (
        <SceneErrorBoundary fallback={fallback}>
          {children({
            active: inView && pageVisible,
            dpr: quality.dpr,
            particleScale: quality.particleScale,
            sphereSegments: quality.sphereSegments,
            allowHighResTextures: quality.allowHighResTextures,
            reducedMotion: quality.reducedMotion,
            tier:
              quality.tier === "fallback" ? "low" : quality.tier,
          })}
        </SceneErrorBoundary>
      ) : (
        fallback
      )}
    </div>
  );
}
