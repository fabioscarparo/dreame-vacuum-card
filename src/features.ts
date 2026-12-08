// Tile card features for Dreame robots: rows that go under Home Assistant's own
// tile card of the vacuum (Edit card > Features > Add feature > Dreame ...).
//
//   dreame-card-rooms-feature    room chips: tap them in the order to clean, then play
//   dreame-card-setting-feature  one cleaning setting (mode, suction, route...) as a
//                                select row with Home Assistant's menu look
//   dreame-card-station-feature  the station's actions (wash, dry, empty...)
//
// Like the card, each one finds the robot's entities from the tile's vacuum
// entity through the entity registry, by translation_key. They follow the
// native features: 42 px high, rounded like --feature-border-radius, neutral
// fill, the tile's --feature-color as accent, and they redraw only when an
// entity of the robot changes.

import { LitElement, css, html, nothing, type PropertyValues } from "lit";
import { DOMAIN, entityLabel, floorOf, hasValue, isUsable, listRooms, resolve, RUNNING, type Resolved, type RoomInfo } from "./entities";
import { t } from "./localize";
import { HAS_POPOVER, Popover } from "./popover";
import { STATION_ACTIONS } from "./sheets";
import { menuStyles } from "./styles";
import { onStripPointerDown, onStripPointerMove, onStripPointerUp, onStripScroll, updateFade, wheelToHorizontal } from "./scroll";
import type { HassEntity, HomeAssistant } from "./types";

export const FEATURE_ROOMS = "dreame-card-rooms-feature";
export const FEATURE_SETTING = "dreame-card-setting-feature";
export const FEATURE_STATION = "dreame-card-station-feature";
export const FEATURE_SETTING_EDITOR = "dreame-card-setting-feature-editor";
export const FEATURE_STATION_EDITOR = "dreame-card-station-feature-editor";

/** Settings the setting feature can show: select keys without the domain. */
export const SETTING_KEYS = [
  "cleaning_mode", "suction_level", "cleangenius", "cleaning_route", "mop_pad_humidity", "mop_pressure",
  "water_temperature", "washing_mode", "drying_time", "auto_empty_mode", "self_clean_frequency", "carpet_cleaning",
  "selected_map",
];

interface FeatureConfig {
  type: string;
  /** Setting feature: which select ("cleaning_mode"...). */
  setting?: string;
  /** Station feature: which buttons, as translation keys ("self_clean"...); default the first four available. */
  actions?: string[];
}

const baseStyles = css`
  :host {
    display: flex;
    align-items: center;
    gap: var(--ha-space-2, 8px);
    height: var(--feature-height, 42px);
    --accent: var(--feature-color, var(--state-vacuum-active-color, var(--teal-color, #009688)));
    --radius: var(--feature-border-radius, var(--ha-border-radius-lg, 12px));
    font-family: var(--ha-font-family-body, Roboto, Noto, sans-serif);
    color: var(--primary-text-color);
    -webkit-font-smoothing: antialiased;
  }
  button {
    font: inherit;
    color: inherit;
    background: none;
    border: none;
    margin: 0;
    padding: 0;
    cursor: pointer;
  }
  button:disabled {
    cursor: not-allowed;
    color: var(--disabled-text-color, #bdbdbd);
  }
  button:focus-visible {
    outline: 2px solid var(--accent);
    outline-offset: 2px;
  }
  /* Neutral fill of the native features: --disabled-color at 0.2 */
  .tinted {
    position: relative;
    overflow: hidden;
  }
  .tinted::before {
    content: "";
    position: absolute;
    inset: 0;
    border-radius: inherit;
    background: var(--disabled-color, #bdbdbd);
    opacity: 0.2;
    transition: opacity 180ms ease-in-out;
    pointer-events: none;
  }
  .tinted:hover:not(:disabled)::before {
    opacity: 0.3;
  }
  .tinted > * {
    position: relative;
  }
`;

/** What every feature shares: the tile's entity, the robot's entities, formatting and service calls. */
abstract class DreameFeature extends LitElement {
  static properties = {
    hass: { attribute: false },
    context: { attribute: false },
    stateObj: { attribute: false },
    _config: { state: true },
  };

  declare hass?: HomeAssistant;
  /** The tile's entity in current Home Assistant... */
  declare context?: { entity_id?: string };
  /** ...and in older releases. */
  declare stateObj?: HassEntity;
  declare _config?: FeatureConfig;
  private _res?: Resolved;
  private _resKey: unknown[] = [];

  setConfig(config: FeatureConfig) {
    if (!config) throw new Error("Invalid configuration");
    this._config = config;
  }

  /** The vacuum entity of the tile card. */
  get entityId(): string | undefined {
    return this.context?.entity_id ?? this.stateObj?.entity_id;
  }

  /** The robot's entities, rebuilt only when the registry or the tile's entity changes. */
  get res(): Resolved {
    const h = this.hass!;
    const key = [h.entities, h.devices, this.entityId];
    if (!this._res || key.some((k, i) => k !== this._resKey[i])) {
      this._res = resolve(h, { type: "custom:dreame-card", entity: this.entityId });
      this._resKey = key;
    }
    return this._res;
  }

  st(id?: string) {
    return id ? this.hass?.states[id] : undefined;
  }

  eid(key: string) {
    return this.res.global.get(key);
  }

  fmt(st: HassEntity, state?: string) {
    try {
      return this.hass?.formatEntityState?.(st, state) ?? state ?? st.state;
    } catch {
      return state ?? st.state;
    }
  }

  /** Calls a service; failures go to Home Assistant's toast. */
  async call(domain: string, service: string, data: Record<string, unknown>) {
    try {
      await this.hass?.callService(domain, service, data);
    } catch (err: any) {
      this.dispatchEvent(new CustomEvent("hass-notification", { detail: { message: t(this.hass, "error.service", { msg: err?.message ?? String(err) }) }, bubbles: true, composed: true }));
    }
  }

  /** A new hass alone redraws only when the robot's entities, the registry or the language changed. */
  protected shouldUpdate(changed: PropertyValues): boolean {
    if (!this.hass || !this.entityId) return false;
    if (changed.size !== 1 || !changed.has("hass")) return true;
    const old = changed.get("hass") as HomeAssistant | undefined;
    if (!old || old.entities !== this.hass.entities || old.locale !== this.hass.locale || old.language !== this.hass.language) return true;
    const r = this.res;
    return [r.vacuum, ...r.all].some((id) => !!id && old.states[id] !== this.hass!.states[id]);
  }
}

/** Room chips: tap them in the order to clean, then play. */
export class DreameRoomsFeature extends DreameFeature {
  static properties = { ...DreameFeature.properties, _selected: { state: true } };
  declare _selected: number[];
  /** The floor the rooms were picked on (see floorOf). */
  private _floor?: string;

  constructor() {
    super();
    this._selected = [];
  }

  static getStubConfig() {
    return { type: `custom:${FEATURE_ROOMS}` };
  }

  /** Room ids repeat on every floor: forget the pick when the robot's map changes. */
  protected willUpdate() {
    const floor = this.hass && this.entityId ? floorOf(this.st(this.res.vacuum)) : undefined;
    if (floor === undefined) return;
    if (this._floor !== undefined && floor !== this._floor) this._selected = [];
    this._floor = floor;
  }

  /** Keeps the fade of the chip strip in step with its content. */
  protected updated() {
    updateFade(this.renderRoot.querySelector(".rooms"));
  }

  private toggle(id: number) {
    this._selected = this._selected.includes(id) ? this._selected.filter((r) => r !== id) : [...this._selected, id];
  }

  /** Cleans the picked rooms in the order they were tapped, then clears the pick. */
  private clean() {
    if (!this._selected.length || !this.res.vacuum) return;
    this.call(DOMAIN, "vacuum_clean_segment", { entity_id: this.res.vacuum, segments: this._selected });
    this._selected = [];
  }

  render() {
    const rooms: RoomInfo[] = listRooms(this.hass!, this.res).filter((r) => !r.hidden);
    if (!rooms.length) return nothing;
    const n = this._selected.length;
    const label = n === 1 ? t(this.hass, "action.clean_room") : n ? t(this.hass, "action.clean_rooms", { n }) : t(this.hass, "hint.rooms");
    return html`
      <div class="rooms" role="group" aria-label=${t(this.hass, "mode.rooms")} @wheel=${wheelToHorizontal} @scroll=${onStripScroll}
        @pointerdown=${onStripPointerDown} @pointermove=${onStripPointerMove} @pointerup=${onStripPointerUp} @pointercancel=${onStripPointerUp}>
        ${rooms.map((r) => {
          const i = this._selected.indexOf(r.id);
          return html`<button class="room tinted ${i >= 0 ? "on" : ""}" aria-pressed=${i >= 0 ? "true" : "false"} @click=${() => this.toggle(r.id)}>
            ${i >= 0 ? html`<span class="order">${i + 1}</span>` : html`<ha-icon icon=${r.icon || "mdi:home-outline"}></ha-icon>`}<span>${r.name}</span>
          </button>`;
        })}
      </div>
      <button class="play" ?disabled=${!n} aria-label=${label} title=${label} @click=${() => this.clean()}><ha-icon icon="mdi:play"></ha-icon></button>
    `;
  }

  static styles = [
    baseStyles,
    css`
      .rooms {
        flex: 1;
        min-width: 0;
        height: 100%;
        display: flex;
        gap: var(--ha-space-2, 8px);
        overflow-x: auto;
        scrollbar-width: none;
        overscroll-behavior-x: contain;
        /* Fade only on the sides that hide chips (see scroll.ts) */
        --fade-start: 0px;
        --fade-end: 0px;
        -webkit-mask-image: linear-gradient(to right, transparent 0, #000 var(--fade-start), #000 calc(100% - var(--fade-end)), transparent 100%);
        mask-image: linear-gradient(to right, transparent 0, #000 var(--fade-start), #000 calc(100% - var(--fade-end)), transparent 100%);
      }
      /* Mouse drag (see scroll.ts): no text selection, a closed hand while dragging */
      .rooms {
        user-select: none;
        -webkit-user-select: none;
      }
      .rooms[data-dragging],
      .rooms[data-dragging] * {
        cursor: grabbing;
      }
      .rooms[data-more-start] {
        --fade-start: 32px;
      }
      .rooms[data-more-end] {
        --fade-end: 32px;
      }
      .rooms::-webkit-scrollbar {
        display: none;
      }
      .room {
        flex: none;
        height: 100%;
        display: inline-flex;
        align-items: center;
        gap: 6px;
        padding: 0 12px 0 10px;
        border-radius: var(--radius);
        font-size: var(--ha-font-size-m, 14px);
        font-weight: var(--ha-font-weight-medium, 500);
        white-space: nowrap;
        --mdc-icon-size: 18px;
      }
      .room ha-icon {
        color: var(--secondary-text-color);
      }
      .room.on {
        color: var(--text-primary-color, #fff);
      }
      .room.on::before {
        background: var(--accent);
        opacity: 1;
      }
      .order {
        min-width: 18px;
        height: 18px;
        border-radius: 9px;
        background: var(--text-primary-color, #fff);
        color: var(--accent);
        font-size: var(--ha-font-size-xs, 10px);
        line-height: 18px;
        text-align: center;
      }
      .play {
        flex: none;
        width: 42px;
        height: 100%;
        border-radius: var(--radius);
        display: flex;
        align-items: center;
        justify-content: center;
        background: var(--accent);
        color: var(--text-primary-color, #fff);
        --mdc-icon-size: 22px;
      }
      .play:disabled {
        background: color-mix(in srgb, var(--disabled-color, #bdbdbd) 35%, transparent);
        color: var(--disabled-text-color, #bdbdbd);
      }
    `,
  ];
}

/** One cleaning setting as a select row, with the option menu of the card. */
export class DreameSettingFeature extends DreameFeature {
  private _menu = new Popover(this, "select-menu");

  static getStubConfig() {
    return { type: `custom:${FEATURE_SETTING}`, setting: "cleaning_mode" };
  }

  static getConfigElement() {
    return document.createElement(FEATURE_SETTING_EDITOR);
  }

  /** The select entity of the configured setting. */
  private get entity(): HassEntity | undefined {
    return this.st(this.eid(`select.${this._config?.setting || "cleaning_mode"}`));
  }

  render() {
    const st = this.entity;
    // The current mode doesn't use this setting (or the robot lacks it): nothing to show
    if (!isUsable(st)) return nothing;
    const name = entityLabel(st, this.res.deviceName);
    const options: string[] = st.attributes.options ?? [];
    // The robot keeps its map (floor) until the run ends
    const locked = this._config?.setting === "selected_map" && RUNNING.has(this.st(this.res.vacuum)?.state ?? "");
    const pick = (o: string) => {
      if (o !== st.state) this.call("select", "select_option", { entity_id: st.entity_id, option: o });
      this._menu.close();
    };
    const head = html`<ha-state-icon .hass=${this.hass} .stateObj=${st}></ha-state-icon><span class="name">${name}</span><span class="value">${this.fmt(st)}</span><ha-icon class="chevron" icon="mdi:menu-down"></ha-icon>`;
    if (!HAS_POPOVER) {
      return html`<label class="select tinted">${head}<select aria-label=${name} ?disabled=${locked} .value=${st.state} @change=${(e: Event) => pick((e.target as HTMLSelectElement).value)}>
        ${options.map((o) => html`<option value=${o} ?selected=${o === st.state}>${this.fmt(st, o)}</option>`)}
      </select></label>`;
    }
    return html`
      <button class="select tinted" ?disabled=${locked} aria-haspopup="listbox" aria-expanded=${this._menu.key ? "true" : "false"} aria-label=${`${name}: ${this.fmt(st)}`}
        @click=${(e: MouseEvent) => this._menu.open(st.entity_id, e.currentTarget as HTMLElement, e.detail === 0)}>${head}</button>
      ${this._menu.render(
        options.map((o) => html`<button class="menu-option" role="option" aria-selected=${o === st.state ? "true" : "false"} @click=${() => pick(o)}>
          <ha-icon class="menu-check" icon="mdi:check"></ha-icon><span>${this.fmt(st, o)}</span>
        </button>`),
        "listbox",
        name,
      )}
    `;
  }

  static styles = [
    baseStyles,
    menuStyles,
    css`
      :host {
        --card-accent: var(--accent);
      }
      .select {
        position: relative;
        flex: 1;
        min-width: 0;
        height: 100%;
        display: flex;
        align-items: center;
        gap: 10px;
        padding: 0 8px 0 12px;
        border-radius: var(--radius);
        text-align: start;
        --mdc-icon-size: 20px;
      }
      .select ha-state-icon {
        flex: none;
        color: var(--accent);
      }
      .name {
        flex: 1;
        min-width: 0;
        font-size: var(--ha-font-size-s, 12px);
        color: var(--secondary-text-color);
        overflow: hidden;
        text-overflow: ellipsis;
        white-space: nowrap;
      }
      .value {
        flex: none;
        max-width: 55%;
        font-size: var(--ha-font-size-m, 14px);
        font-weight: var(--ha-font-weight-medium, 500);
        overflow: hidden;
        text-overflow: ellipsis;
        white-space: nowrap;
      }
      .chevron {
        flex: none;
        color: var(--secondary-text-color);
      }
      .select select {
        position: absolute;
        inset: 0;
        width: 100%;
        height: 100%;
        opacity: 0;
        font-size: 16px;
        cursor: pointer;
      }
    `,
  ];
}

/** The station's actions as a row of buttons. */
export class DreameStationFeature extends DreameFeature {
  static properties = { ...DreameFeature.properties, _pressed: { state: true } };
  declare _pressed?: string;
  private _timer?: number;

  static getStubConfig() {
    return { type: `custom:${FEATURE_STATION}` };
  }

  static getConfigElement() {
    return document.createElement(FEATURE_STATION_EDITOR);
  }

  /** Buttons to show: the configured ones, else the first four the robot has. */
  private get buttons(): HassEntity[] {
    const wanted = this._config?.actions?.length ? this._config.actions.map((a) => `button.${a}`) : STATION_ACTIONS;
    const found = wanted.map((k) => this.st(this.eid(k))).filter((st): st is HassEntity => !!st && st.state !== "unavailable");
    return this._config?.actions?.length ? found : found.slice(0, 4);
  }

  /** Presses a button and shows it pressed for a moment. */
  private press(st: HassEntity) {
    this.call("button", "press", { entity_id: st.entity_id });
    this._pressed = st.entity_id;
    window.clearTimeout(this._timer);
    this._timer = window.setTimeout(() => (this._pressed = undefined), 1500);
  }

  disconnectedCallback() {
    super.disconnectedCallback();
    window.clearTimeout(this._timer);
  }

  render() {
    const buttons = this.buttons;
    if (!buttons.length || !hasValue(this.st(this.res.vacuum))) return nothing;
    return html`${buttons.map((st) => {
      const name = entityLabel(st, this.res.deviceName);
      return html`<button class="action tinted ${this._pressed === st.entity_id ? "pressed" : ""}" aria-label=${name} title=${name} @click=${() => this.press(st)}>
        <ha-state-icon .hass=${this.hass} .stateObj=${st}></ha-state-icon>
      </button>`;
    })}`;
  }

  static styles = [
    baseStyles,
    css`
      .action {
        flex: 1 1 0;
        min-width: 0;
        height: 100%;
        display: flex;
        align-items: center;
        justify-content: center;
        border-radius: var(--radius);
        --mdc-icon-size: 22px;
      }
      .action.pressed {
        color: var(--text-primary-color, #fff);
      }
      .action.pressed::before {
        background: var(--accent);
        opacity: 1;
      }
    `,
  ];
}

/** Editor of the setting feature: which setting to show. */
export class DreameSettingFeatureEditor extends HTMLElement {
  private _config?: FeatureConfig;
  private _hass?: HomeAssistant;
  private _form?: HTMLElement & Record<string, any>;

  setConfig(config: FeatureConfig) {
    this._config = config;
    this.render();
  }

  set hass(hass: HomeAssistant) {
    this._hass = hass;
    this.render();
  }

  connectedCallback() {
    customElements.whenDefined("ha-form").then(() => this.render());
  }

  /** One select of the known settings, labelled from their keys. */
  private render() {
    if (!this._hass || !this._config || !customElements.get("ha-form")) return;
    if (!this._form) {
      this._form = document.createElement("ha-form") as HTMLElement & Record<string, any>;
      this._form.addEventListener("value-changed", (ev: Event) => {
        const config = { ...this._config, ...(ev as CustomEvent).detail.value };
        this.dispatchEvent(new CustomEvent("config-changed", { detail: { config }, bubbles: true, composed: true }));
      });
      this.appendChild(this._form);
    }
    this._form.hass = this._hass;
    this._form.data = { setting: "cleaning_mode", ...this._config };
    this._form.schema = [{ name: "setting", required: true, selector: { select: { mode: "dropdown", options: SETTING_KEYS.map((k) => ({ value: k, label: humanize(k) })) } } }];
    this._form.computeLabel = () => t(this._hass, "editor.setting");
  }
}

type Option = { value: string; label: string };

/** Editor of the station feature: which of the robot's station buttons to show. */
export class DreameStationFeatureEditor extends HTMLElement {
  private _config?: FeatureConfig;
  private _hass?: HomeAssistant;
  private _context?: { entity_id?: string };
  private _stateObj?: HassEntity;
  private _form?: HTMLElement & Record<string, any>;
  private _options?: Option[];
  private _optionsKey: unknown[] = [];

  setConfig(config: FeatureConfig) {
    this._config = config;
    this.render();
  }

  set hass(hass: HomeAssistant) {
    this._hass = hass;
    this.render();
  }

  /** The tile's entity in current Home Assistant... */
  set context(context: { entity_id?: string } | undefined) {
    this._context = context;
    this.render();
  }

  /** ...and in older releases. */
  set stateObj(stateObj: HassEntity | undefined) {
    this._stateObj = stateObj;
    this.render();
  }

  connectedCallback() {
    customElements.whenDefined("ha-form").then(() => this.render());
  }

  private get entityId(): string | undefined {
    return this._context?.entity_id ?? this._stateObj?.entity_id;
  }

  /**
   * The station buttons the robot has, in the station's order and with their names;
   * every station button by its key when the robot is unknown. Rebuilt only when the
   * registry, the tile's entity or the language changes.
   */
  private get stationOptions(): Option[] {
    const h = this._hass!;
    const key = [h.entities, h.devices, h.language, this.entityId];
    if (!this._options || key.some((k, i) => k !== this._optionsKey[i])) {
      const res = resolve(h, { type: "custom:dreame-card", entity: this.entityId });
      const found: Option[] = [];
      for (const k of STATION_ACTIONS) {
        const st = h.states[res.global.get(k) ?? ""];
        if (st) found.push({ value: k.slice("button.".length), label: entityLabel(st, res.deviceName) });
      }
      this._options = found.length ? found : STATION_ACTIONS.map((k) => ({ value: k.slice("button.".length), label: humanize(k.slice("button.".length)) }));
      this._optionsKey = key;
    }
    return this._options;
  }

  /** A checkbox per station button; nothing checked keeps the default of the first four. */
  private render() {
    if (!this._hass || !this._config || !customElements.get("ha-form")) return;
    if (!this._form) {
      this._form = document.createElement("ha-form") as HTMLElement & Record<string, any>;
      this._form.addEventListener("value-changed", (ev: Event) => this.changed((ev as CustomEvent).detail.value?.actions));
      this.appendChild(this._form);
    }
    const actions = this._config.actions ?? [];
    // Buttons set in YAML that the robot lacks stay listed, so they can be unchecked
    const options = [...this.stationOptions];
    for (const a of actions) if (!options.some((o) => o.value === a)) options.push({ value: a, label: humanize(a) });
    this._form.hass = this._hass;
    this._form.data = { actions };
    this._form.schema = [{ name: "actions", selector: { select: { multiple: true, mode: "list", options } } }];
    this._form.computeLabel = () => t(this._hass, "editor.station_actions");
    this._form.computeHelper = () => t(this._hass, "editor.station_actions_helper");
  }

  /** Saves the checked buttons in the order of the list, or drops `actions` when none is checked. */
  private changed(value: unknown) {
    const config: FeatureConfig = { ...this._config! };
    const picked = Array.isArray(value) ? value.map(String) : [];
    if (picked.length) {
      const order = [...this.stationOptions.map((o) => o.value), ...(this._config?.actions ?? [])];
      config.actions = picked.sort((a, b) => order.indexOf(a) - order.indexOf(b));
    } else {
      delete config.actions;
    }
    this.dispatchEvent(new CustomEvent("config-changed", { detail: { config }, bubbles: true, composed: true }));
  }
}

/** "self_clean" as "Self clean", for keys without an entity to name them. */
function humanize(key: string): string {
  return key.charAt(0).toUpperCase() + key.slice(1).replace(/_/g, " ");
}

/** True for the vacuum entities this card supports; works with both feature API signatures. */
export function supportsFeature(a: any, b?: any): boolean {
  const entityId: unknown = typeof a?.entity_id === "string" ? a.entity_id : b?.entity_id;
  if (typeof entityId !== "string" || !entityId.startsWith("vacuum.")) return false;
  // Newer Home Assistant passes hass first: check the integration when the registry is there
  const platform = a?.entities?.[entityId]?.platform;
  return platform === undefined || platform === DOMAIN;
}
