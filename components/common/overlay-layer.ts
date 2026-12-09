export type OverlayLayer = "content" | "dialog";

export function getOverlayLayerClassName(layer: OverlayLayer = "content") {
  return layer === "dialog" ? "z-[80]" : "z-40";
}
