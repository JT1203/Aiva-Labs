"use client";

import { useEffect, useState } from "react";
import { computeQualityConfig, type QualityConfig } from "@/lib/webgl";

const DEFAULT_CONFIG: QualityConfig = {
  tier: "balanced",
  dpr: [1, 1.5],
  particleScale: 0.75,
  sphereSegments: 52,
  allowHighResTextures: false,
  reducedMotion: false,
  isTouch: false,
};

export function useQualityTier(): QualityConfig & { ready: boolean } {
  const [state, setState] = useState<QualityConfig & { ready: boolean }>({
    ...DEFAULT_CONFIG,
    ready: false,
  });

  useEffect(() => {
    const update = () => {
      setState({ ...computeQualityConfig(), ready: true });
    };

    update();

    const motionMq = window.matchMedia("(prefers-reduced-motion: reduce)");
    const onResize = () => update();
    motionMq.addEventListener("change", update);
    window.addEventListener("resize", onResize, { passive: true });

    return () => {
      motionMq.removeEventListener("change", update);
      window.removeEventListener("resize", onResize);
    };
  }, []);

  return state;
}

export function usePageVisibility(): boolean {
  const [visible, setVisible] = useState(true);

  useEffect(() => {
    const handle = () => setVisible(!document.hidden);
    handle();
    document.addEventListener("visibilitychange", handle);
    return () => document.removeEventListener("visibilitychange", handle);
  }, []);

  return visible;
}
