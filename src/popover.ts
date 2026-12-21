// Popover: a Lit controller for the small menus and panels that open next to an
// element (the option list of a select, the photo of an obstacle).
//
// It uses the Popover API (popover="auto"), so the panel sits in the top layer:
// above the card, above an open sheet dialog, and it closes by itself on Esc or
// on a tap outside. The controller adds what the browser doesn't do:
//   - placing the panel under its anchor, or above it when there is more room;
//   - focusing the selected option on open, and arrow keys between options;
//   - closing when the page scrolls away from the anchor or the window resizes;
//   - giving focus back to the anchor after keyboard use only, so a mouse or
//     touch pick never leaves a focus ring behind.
// One host can hold several popovers: each has its own CSS class.

import { html, nothing, type ReactiveController, type ReactiveControllerHost, type TemplateResult } from "lit";

/** True where the Popover API exists; without it, callers fall back to native controls. */
export const HAS_POPOVER = typeof HTMLElement !== "undefined" && "showPopover" in HTMLElement.prototype;

type Host = ReactiveControllerHost & HTMLElement & { renderRoot: HTMLElement | DocumentFragment };

/** Places `panel` under `anchor` (or above it when there is more room), inside the viewport. */
export function placePopover(panel: HTMLElement, anchor: HTMLElement, minWidth: number) {
  const r = anchor.getBoundingClientRect();
  const margin = 8;
  const gap = 4;
  const width = Math.min(Math.max(r.width, minWidth), window.innerWidth - margin * 2);
  const left = Math.min(Math.max(margin, r.right - width), window.innerWidth - width - margin);
  const below = window.innerHeight - r.bottom - gap - margin;
  const above = r.top - gap - margin;
  panel.style.left = `${Math.max(margin, Math.min(left, r.left))}px`;
  panel.style.width = `${width}px`;
  if (panel.scrollHeight <= below || below >= above) {
    panel.style.top = `${r.bottom + gap}px`;
    panel.style.bottom = "auto";
    panel.style.maxHeight = `${Math.max(120, below)}px`;
  } else {
    panel.style.top = "auto";
    panel.style.bottom = `${window.innerHeight - r.top + gap}px`;
    panel.style.maxHeight = `${Math.max(120, above)}px`;
  }
}

export class Popover implements ReactiveController {
  /** What the popover is open for (an entity id, an obstacle id), or undefined when closed. */
  key?: string;
  /** When it last closed: a tap that closes it must not also act on what is under it. */
  closedAt = 0;
  private anchor?: HTMLElement;
  private keyboard = false;
  private shownKey?: string;
  private shownAnchor?: HTMLElement;

  constructor(private host: Host, readonly cls: string, private minWidth = 260) {
    host.addController(this);
  }

  /** The popover element in the host's shadow root. */
  private get el(): HTMLElement | null {
    return this.host.renderRoot?.querySelector<HTMLElement>(`.${this.cls}`) ?? null;
  }

  /** Opens for `key` next to `anchor`; opening the same key again closes it. */
  open(key: string, anchor: HTMLElement, keyboard: boolean) {
    if (this.key === key) {
      this.close();
      return;
    }
    this.key = key;
    this.anchor = anchor;
    this.keyboard = keyboard;
    this.host.requestUpdate();
  }

  /** Closes and clears the state at once (the toggle event comes later, asynchronously). */
  close() {
    const el = this.el;
    if (el?.matches(":popover-open")) el.hidePopover();
    if (this.key) this.closed();
  }

  /** After each render: show and place the panel when it should be open, hide it when not. */
  hostUpdated() {
    const el = this.el;
    if (!el || !HAS_POPOVER) return;
    if (!this.key) {
      if (el.matches(":popover-open")) el.hidePopover();
      return;
    }
    if (!this.anchor?.isConnected) {
      this.close();
      return;
    }
    const isOpen = el.matches(":popover-open");
    const needsRefresh = this.shownKey !== this.key || this.shownAnchor !== this.anchor;
    if (!isOpen) {
      el.showPopover();
      window.addEventListener("scroll", this.onScroll, true);
      window.addEventListener("resize", this.onResize);
    }
    if (!isOpen || needsRefresh) {
      placePopover(el, this.anchor, this.minWidth);
      const first = el.querySelector<HTMLElement>('[aria-selected="true"]') ?? el.querySelector<HTMLElement>('[role="option"]');
      first?.focus({ preventScroll: true });
      first?.scrollIntoView({ block: "nearest" });
      this.shownKey = this.key;
      this.shownAnchor = this.anchor;
    }
  }

  hostDisconnected() {
    this.close();
  }

  /** The popover element around `content`; nothing without the Popover API. */
  render(content: unknown, role: string, label: string): TemplateResult | typeof nothing {
    if (!HAS_POPOVER) return nothing;
    return html`<div class=${this.cls} popover="auto" role=${role} aria-label=${label} @toggle=${this.onToggle} @keydown=${this.onKey}>${content}</div>`;
  }

  /** Closed by the browser (Esc, tap outside): clear the state if close() didn't already. */
  private onToggle = (e: Event) => {
    if ((e as ToggleEvent).newState === "closed" && this.key) this.closed();
  };

  /** The page scrolled away from the anchor: close (scrolling inside the panel is fine). */
  private onScroll = (e: Event) => {
    const el = this.el;
    if (el && e.composedPath().includes(el)) return;
    this.close();
  };

  private onResize = () => this.close();

  /** Arrow keys, Home and End move between options; Tab closes. */
  private onKey = (e: KeyboardEvent) => {
    this.keyboard = true;
    const items = [...(e.currentTarget as HTMLElement).querySelectorAll<HTMLElement>('[role="option"]')];
    const i = items.indexOf((this.host.renderRoot as ShadowRoot).activeElement as HTMLElement);
    let next = -1;
    if (e.key === "ArrowDown") next = (i + 1) % items.length;
    else if (e.key === "ArrowUp") next = (i - 1 + items.length) % items.length;
    else if (e.key === "Home") next = 0;
    else if (e.key === "End") next = items.length - 1;
    else if (e.key === "Tab") this.close();
    if (next >= 0 && items.length) {
      e.preventDefault();
      items[next].focus();
    }
  };

  /** Clears the state; after keyboard use, focus goes back to the anchor, otherwise nowhere. */
  private closed() {
    window.removeEventListener("scroll", this.onScroll, true);
    window.removeEventListener("resize", this.onResize);
    const anchor = this.anchor;
    const root = this.host.renderRoot as ShadowRoot;
    const inside = !!root.activeElement?.closest?.(`.${this.cls}`);
    this.key = undefined;
    this.anchor = undefined;
    this.shownKey = undefined;
    this.shownAnchor = undefined;
    this.closedAt = Date.now();
    this.host.requestUpdate();
    if (inside && this.keyboard && anchor?.isConnected) anchor.focus({ preventScroll: true });
    else if (inside) (root.activeElement as HTMLElement).blur();
  }
}
