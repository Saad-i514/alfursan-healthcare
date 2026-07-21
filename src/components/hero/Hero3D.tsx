"use client";

import dynamic from "next/dynamic";
import { useEffect, useState } from "react";
import { HeroPoster } from "./HeroPoster";

// 3D never blocks first paint: dynamic, client-only, poster is the loading state.
const Scene3D = dynamic(() => import("./Scene3D"), {
  ssr: false,
  loading: () => <HeroPoster />,
});

function canRender3D(): boolean {
  if (typeof window === "undefined") return false;
  if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return false;
  // Respect Save-Data / low-end hints.
  const nav = navigator as Navigator & { connection?: { saveData?: boolean }; deviceMemory?: number };
  if (nav.connection?.saveData) return false;
  if (typeof nav.deviceMemory === "number" && nav.deviceMemory < 4) return false;
  try {
    const canvas = document.createElement("canvas");
    return !!(canvas.getContext("webgl2") || canvas.getContext("webgl"));
  } catch {
    return false;
  }
}

export function Hero3D() {
  const [enabled, setEnabled] = useState(false);
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    // Capability probe (WebGL/matchMedia/save-data) only exists client-side,
    // so it must run post-mount. This is external-system sync, not derived state.
    // eslint-disable-next-line react-hooks/set-state-in-effect
    setMounted(true);
     
    setEnabled(canRender3D());
  }, []);

  // Poster on the server render and on any incapable/low-end/reduced-motion device.
  if (!mounted || !enabled) return <HeroPoster />;
  return <Scene3D />;
}
