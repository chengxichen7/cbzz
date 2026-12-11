"use client";

import { useEffect } from "react";

/**
 * Interactive 3D product viewer. Drop a .glb into public/models/ and set
 * `model: "/models/xxx.glb"` on the product to enable it.
 * 把 .glb 模型放到 public/models/，在商品里加 model 字段即可拖动旋转。
 */
export function ProductViewer({ src, poster, name }: { src: string; poster?: string; name: string }) {
  useEffect(() => {
    import("@google/model-viewer");
  }, []);

  return (
    // @ts-expect-error — custom element registered by @google/model-viewer
    <model-viewer
      src={src}
      poster={poster}
      alt={`3D view of ${name}`}
      camera-controls
      auto-rotate
      auto-rotate-delay="800"
      rotation-per-second="18deg"
      shadow-intensity="1"
      exposure="0.9"
      interaction-prompt="auto"
      style={{ width: "100%", height: "100%", background: "transparent" }}
    />
  );
}
