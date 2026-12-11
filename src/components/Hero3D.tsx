"use client";

import dynamic from "next/dynamic";

const HeroScene = dynamic(() => import("@/components/HeroScene"), {
  ssr: false,
  loading: () => <div className="h-full w-full" aria-hidden />,
});

export function Hero3D() {
  return (
    <div className="relative h-full w-full" aria-hidden>
      <HeroScene />
    </div>
  );
}
