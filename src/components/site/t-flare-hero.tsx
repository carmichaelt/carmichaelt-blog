"use client";

import { useEffect, useState } from "react";
import dynamic from "next/dynamic";

import { TFlareFallback } from "@/components/t-flare/fallback";

const TFlare = dynamic(() => import("@/components/t-flare").then((module) => module.TFlare), {
  ssr: false,
  loading: () => <TFlareFallback />,
});

export function TFlareHero() {
  const [animate, setAnimate] = useState(false);

  useEffect(() => {
    const motion = window.matchMedia("(prefers-reduced-motion: no-preference)");
    const update = () => setAnimate(motion.matches && "gpu" in navigator);
    update();
    motion.addEventListener("change", update);
    return () => motion.removeEventListener("change", update);
  }, []);

  return <div className="absolute inset-0">{animate ? <TFlare /> : <TFlareFallback />}</div>;
}
