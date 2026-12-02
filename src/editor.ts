// <dreame-vacuum-card-editor>: the card's visual editor.
//
// Built on Home Assistant's own <ha-form>, so it looks and behaves like the
// editors of the core cards. The robot is picked with a device selector
// filtered to the dreame_vacuum integration: no entity ids to type. Options
// equal to their default are left out of the YAML to keep it short.

import { DOMAIN } from "./entities";
import { t } from "./localize";
import { ALL_MODES, type CardConfig, type HomeAssistant, type Section } from "./types";

const SECTIONS: Section[] = ["header", "alerts", "status", "map", "modes", "quick", "actions", "menu"];

const DEFAULTS: Partial<CardConfig> = { show_path: true, show_restrictions: true, show_room_labels: true, show_furniture: true, show_obstacles: true, rotate: 0, map_height: 0 };

/** ha-form is defined only after a core card editor has loaded: load one. */
async function loadHaForm() {
  if (customElements.get("ha-form")) return;
  const helpers = await (window as any).loadCardHelpers?.();
  const card = await helpers?.createCardElement({ type: "entities", entities: [] });
  await card?.constructor?.getConfigElement?.();
}

/** The form schema, with option labels in the user's language. */
function schema(hass: HomeAssistant) {
  const modeOptions = ALL_MODES.map((m) => ({ value: m, label: t(hass, `mode.${m}`) }));
  return [
    { name: "device_id", required: true, selector: { device: { filter: { integration: DOMAIN } } } },
    {
      type: "grid",
      name: "",
      schema: [
        { name: "name", selector: { text: {} } },
        { name: "icon", selector: { icon: {} } },
      ],
    },
    { name: "color", selector: { ui_color: { include_none: false, include_state: false } } },
    { name: "modes", selector: { select: { multiple: true, mode: "list", options: modeOptions } } },
    { name: "default_mode", selector: { select: { mode: "dropdown", options: modeOptions } } },
    {
      type: "expandable",
      name: "",
      flatten: true,
      title: t(hass, "editor.map_options"),
      icon: "mdi:map-outline",
      schema: [
        { name: "show_room_labels", selector: { boolean: {} } },
        { name: "show_path", selector: { boolean: {} } },
        { name: "show_restrictions", selector: { boolean: {} } },
        { name: "show_furniture", selector: { boolean: {} } },
        { name: "show_obstacles", selector: { boolean: {} } },
        { name: "rotate", selector: { select: { mode: "dropdown", options: ["0", "90", "180", "270"].map((v) => ({ value: v, label: `${v}°` })) } } },
        { name: "map_height", selector: { number: { min: 0, max: 1200, step: 10, mode: "box", unit_of_measurement: "px" } } },
      ],
    },
    {
      name: "hide",
      selector: { select: { multiple: true, mode: "list", options: SECTIONS.map((s) => ({ value: s, label: t(hass, `editor.section.${s}` as any) })) } },
    },
  ];
}

export class DreameCardEditor extends HTMLElement {
  private _config?: CardConfig;
  private _hass?: HomeAssistant;
  private _form?: HTMLElement & Record<string, any>;

  /** Called by the dashboard with the current config. */
  setConfig(config: CardConfig) {
    this._config = config;
    this._render();
  }

  set hass(hass: HomeAssistant) {
    this._hass = hass;
    this._render();
  }

  connectedCallback() {
    loadHaForm()
      .then(() => customElements.whenDefined("ha-form"))
      .then(() => this._render());
  }

  /** Creates the form once, then only updates its data, schema and hass. */
  private _render() {
    if (!this._hass || !this._config || !customElements.get("ha-form")) return;
    if (!this._form) {
      this._form = document.createElement("ha-form") as HTMLElement & Record<string, any>;
      this._form.addEventListener("value-changed", (ev: Event) => this._changed((ev as CustomEvent).detail.value));
      this.appendChild(this._form);
    }
    const hass = this._hass;
    this._form.hass = hass;
    this._form.data = { ...DEFAULTS, modes: ALL_MODES, ...this._config, rotate: String(this._config.rotate ?? 0) };
    this._form.schema = schema(hass);
    this._form.computeLabel = (s: { name: string }) => t(hass, `editor.${s.name}` as any);
  }

  /** Cleans the form value (types, defaults, empty values) and sends it to the dashboard. */
  private _changed(value: Record<string, any>) {
    const config: Record<string, any> = { ...value };
    if (config.rotate !== undefined) config.rotate = Number(config.rotate) || 0;
    if (config.map_height !== undefined) config.map_height = Number(config.map_height) || 0;
    if (Array.isArray(config.modes) && ALL_MODES.every((m) => config.modes.includes(m)) && config.modes.length === ALL_MODES.length) delete config.modes;
    for (const [key, def] of Object.entries(DEFAULTS)) if (config[key] === def) delete config[key];
    for (const key of Object.keys(config)) {
      const v = config[key];
      if (v === "" || v === undefined || v === null || (Array.isArray(v) && !v.length)) delete config[key];
    }
    this.dispatchEvent(new CustomEvent("config-changed", { detail: { config }, bubbles: true, composed: true }));
  }
}
