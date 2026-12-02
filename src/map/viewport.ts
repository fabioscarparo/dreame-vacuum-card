// Viewport math for the map: pure functions, no DOM.
//
// Pan and zoom math. "Content" is the map's own coordinates, "world" is content
// rotated clockwise by the map rotation (what the SVG viewBox is expressed in),
// "screen" is CSS pixels inside the map element. The view always has the
// element's aspect ratio, so one scale factor maps world to screen.

import type { Box, Vec } from "./model";

export interface View {
  x: number;
  y: number;
  w: number;
  h: number;
}

/** Rotates a point clockwise (screen axes) by a multiple of 90 degrees. */
export function rotate([x, y]: Vec, deg: number): Vec {
  switch (((deg % 360) + 360) % 360) {
    case 90:
      return [-y, x];
    case 180:
      return [-x, -y];
    case 270:
      return [y, -x];
    default:
      return [x, y];
  }
}

/** Bounding box of a content box after rotation. */
export function worldBox(b: Box, rot: number): Box {
  const pts = [rotate([b.minX, b.minY], rot), rotate([b.maxX, b.minY], rot), rotate([b.maxX, b.maxY], rot), rotate([b.minX, b.maxY], rot)];
  return {
    minX: Math.min(...pts.map((p) => p[0])),
    minY: Math.min(...pts.map((p) => p[1])),
    maxX: Math.max(...pts.map((p) => p[0])),
    maxY: Math.max(...pts.map((p) => p[1])),
  };
}

/** The whole world box, padded, with the element's aspect ratio. */
export function fitView(world: Box, width: number, height: number, pad = 0.04): View {
  const ww = Math.max(1, world.maxX - world.minX);
  const wh = Math.max(1, world.maxY - world.minY);
  const cx = (world.minX + world.maxX) / 2;
  const cy = (world.minY + world.maxY) / 2;
  const aspect = width > 0 && height > 0 ? width / height : ww / wh;
  let w = ww * (1 + pad * 2);
  let h = wh * (1 + pad * 2);
  if (w / h > aspect) h = w / aspect;
  else w = h * aspect;
  return { x: cx - w / 2, y: cy - h / 2, w, h };
}

/** Screen pixels per world unit. */
export const scaleOf = (view: View, width: number) => (width > 0 ? width / view.w : 1);

/** World point -> screen point. */
export function toScreen(view: View, width: number, p: Vec): Vec {
  const s = scaleOf(view, width);
  return [(p[0] - view.x) * s, (p[1] - view.y) * s];
}

/** Screen point -> world point. */
export function toWorld(view: View, width: number, p: Vec): Vec {
  const s = scaleOf(view, width);
  return [p[0] / s + view.x, p[1] / s + view.y];
}

/** Zooms by `factor` (>1 zooms in) keeping the world point under `anchor` (screen) still. */
export function zoomAt(view: View, width: number, factor: number, anchor: Vec, minW: number, maxW: number): View {
  const w = Math.min(maxW, Math.max(minW, view.w / factor));
  const k = w / view.w;
  const a = toWorld(view, width, anchor);
  return { x: a[0] - (a[0] - view.x) * k, y: a[1] - (a[1] - view.y) * k, w, h: view.h * k };
}

/** Moves the view by a screen delta. */
export function panBy(view: View, width: number, dx: number, dy: number): View {
  const s = scaleOf(view, width);
  return { ...view, x: view.x - dx / s, y: view.y - dy / s };
}

/** Keeps the centre of the view inside the world box. */
export function clampView(view: View, world: Box): View {
  const cx = Math.min(world.maxX, Math.max(world.minX, view.x + view.w / 2));
  const cy = Math.min(world.maxY, Math.max(world.minY, view.y + view.h / 2));
  return { ...view, x: cx - view.w / 2, y: cy - view.h / 2 };
}

/** New element size: keep the centre and the horizontal extent. */
export function resizeView(view: View, width: number, height: number): View {
  if (!(width > 0 && height > 0)) return view;
  const h = view.w * (height / width);
  const cy = view.y + view.h / 2;
  return { ...view, y: cy - h / 2, h };
}
