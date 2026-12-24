// Horizontal strips (room chips on the map and in the tile feature) that hide
// part of their content must show it and let the user reach it:
//   - a fade on the side where more content waits;
//   - a vertical mouse wheel scrolls them sideways;
//   - the mouse can drag them sideways, like a finger: a press that moves less
//     than DRAG_SLOP stays a click on the chip under it, a longer move scrolls
//     and the click that follows it is swallowed.
// Touch and trackpads already scroll them natively.
//
// Also keeps the page still while a sheet is open, as Home Assistant does with its dialogs.

/** Mouse travel (px) before a press on a strip becomes a drag. */
const DRAG_SLOP = 5;

/** A vertical wheel scrolls a horizontal strip; at either end the page scrolls instead. */
export function wheelToHorizontal(e: WheelEvent) {
  const el = e.currentTarget as HTMLElement;
  if (Math.abs(e.deltaY) <= Math.abs(e.deltaX) || el.scrollWidth <= el.clientWidth) return;
  const max = el.scrollWidth - el.clientWidth;
  const next = Math.max(0, Math.min(max, el.scrollLeft + e.deltaY));
  if (next === el.scrollLeft) return;
  e.preventDefault();
  el.scrollLeft = next;
}

/** Marks the ends of a strip that hide content (data-more-start, data-more-end), for the fade. */
export function updateFade(el: Element | null | undefined) {
  if (!(el instanceof HTMLElement)) return;
  const max = el.scrollWidth - el.clientWidth;
  el.toggleAttribute("data-more-start", el.scrollLeft > 1);
  el.toggleAttribute("data-more-end", el.scrollLeft < max - 1);
}

/** Scroll handler that keeps the fade in step with the strip. */
export const onStripScroll = (e: Event) => updateFade(e.currentTarget as Element);

interface Drag {
  pointerId: number;
  startX: number;
  startLeft: number;
  moved: boolean;
}
const drags = new WeakMap<HTMLElement, Drag>();

/** Mouse press on a strip that can scroll: remember where it started. */
export function onStripPointerDown(e: PointerEvent) {
  if (e.pointerType !== "mouse" || e.button !== 0) return;
  const el = e.currentTarget as HTMLElement;
  if (el.scrollWidth <= el.clientWidth) return;
  drags.set(el, { pointerId: e.pointerId, startX: e.clientX, startLeft: el.scrollLeft, moved: false });
}

/** Past the slop the press becomes a drag: capture the mouse and scroll with it. */
export function onStripPointerMove(e: PointerEvent) {
  const el = e.currentTarget as HTMLElement;
  const drag = drags.get(el);
  if (!drag || drag.pointerId !== e.pointerId) return;
  const dx = e.clientX - drag.startX;
  if (!drag.moved) {
    if (Math.abs(dx) < DRAG_SLOP) return;
    drag.moved = true;
    // Captured only now: a plain click must still reach the chip under the mouse
    el.setPointerCapture(e.pointerId);
    el.setAttribute("data-dragging", "");
  }
  e.preventDefault();
  el.scrollLeft = drag.startLeft - dx;
}

/** End of the press: after a drag, the click that follows must not press a chip. */
export function onStripPointerUp(e: PointerEvent) {
  const el = e.currentTarget as HTMLElement;
  const drag = drags.get(el);
  if (!drag || drag.pointerId !== e.pointerId) return;
  drags.delete(el);
  el.removeAttribute("data-dragging");
  if (!drag.moved) return;
  const swallow = (ev: Event) => {
    ev.stopPropagation();
    ev.preventDefault();
  };
  el.addEventListener("click", swallow, { capture: true, once: true });
  window.setTimeout(() => el.removeEventListener("click", swallow, { capture: true }), 0);
}

/** Cards that need the page still, and the page's own styles to put back after the last one. */
const pageLocks = new Set<object>();
let pageStyles = { overflow: "", scrollbarGutter: "" };

/** Stops the page from scrolling until `owner`, and any other owner, calls unlockPage. */
export function lockPage(owner: object) {
  if (!pageLocks.size) {
    const root = document.documentElement;
    pageStyles = { overflow: root.style.overflow, scrollbarGutter: root.style.scrollbarGutter };
    // Keeps the room of a visible scrollbar, or the page would shift sideways
    if (window.innerWidth > root.clientWidth) root.style.scrollbarGutter = "stable";
    root.style.overflow = "hidden";
  }
  pageLocks.add(owner);
}

/** Lets the page scroll again; does nothing when `owner` holds no lock. */
export function unlockPage(owner: object) {
  if (pageLocks.delete(owner) && !pageLocks.size) Object.assign(document.documentElement.style, pageStyles);
}
