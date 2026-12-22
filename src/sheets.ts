// Content of the card's sheets (dialogs): Cleaning, Rooms, Station,
// Maintenance, Settings and History.
//
// Each sheet lists entities by "domain.translation_key", grouped like the
// Dreame app. Groups whose entities don't exist on the robot, or aren't in use
// with the current settings, disappear. Anything the robot exposes that no
// group mentions lands in Settings > Other (controls) or Settings >
// Diagnostics (sensors), so every feature is reachable even on models the
// lists don't know.

import { html, nothing, type TemplateResult } from "lit";
import { anyRow, onKey, row, rows, type Host } from "./controls";
import { CONSUMABLES, maintenancePart, partText, uniqueParts } from "./consumables";
import { hasValue } from "./entities";
import { roomColor, type RoomInfo } from "./map/map-view";
import type { HassEntity } from "./types";
import { inSentence, type StringKey } from "./localize";
import type { RemoteDir } from "./remote";

export type { RemoteDir };

export type SheetName = "cleaning" | "rooms" | "station" | "maintenance" | "settings" | "history" | "remote";

export const SHEETS: Array<{ name: SheetName; icon: string }> = [
  { name: "cleaning", icon: "mdi:tune-variant" },
  { name: "rooms", icon: "mdi:floor-plan" },
  { name: "station", icon: "mdi:home-lightning-bolt-outline" },
  { name: "maintenance", icon: "mdi:wrench-outline" },
  { name: "settings", icon: "mdi:cog-outline" },
  { name: "history", icon: "mdi:history" },
];

/** What the sheets need from the card, on top of the row host. */
export interface SheetHost extends Host {
  vacuum?: HassEntity;
  mapCamera?: HassEntity;
  rooms: RoomInfo[];
  /** Entity id of a per-room entity. */
  roomEntity(roomId: number, key: string): string | undefined;
  /** Opened state of expandable items, by key. */
  expanded: Set<string>;
  toggleExpanded(key: string): void;
  startShortcut(id: number): void;
  formatDate(ts: number): string;
  /** Remote control: the direction held now, and whether it goes fast. */
  remoteDir?: RemoteDir;
  remoteFast: boolean;
  remoteStart(dir: RemoteDir): void;
  remoteStop(): void;
  setRemoteFast(fast: boolean): void;
  dock(): void;
  /** About: card version, debug info for bug reports, issue form. */
  version: string;
  issueUrl: string;
  canCopy: boolean;
  downloadDebug(): void;
  copyDebug(): void;
}

type Group = [StringKey, string[]];

// ------------------------------------------------------------ entity lists

/** Settings shown on the card itself, in this order. */
export const QUICK = [
  "select.cleangenius",
  "select.cleaning_mode",
  "select.cleangenius_mode",
  "select.suction_level",
  "number.wetness_level",
  "select.water_volume",
  "select.mop_pad_humidity",
  "select.mop_pressure",
  "select.cleaning_route",
];

const CLEANING_GROUPS: Group[] = [
  ["group.mode", ["select.cleangenius", "select.cleangenius_mode", "select.cleaning_mode", "switch.customized_cleaning"]],
  ["group.suction", ["select.suction_level", "switch.max_suction_power", "switch.large_particles_boost"]],
  ["group.mopping", ["number.wetness_level", "select.water_volume", "select.mop_pad_humidity", "select.mop_pressure", "switch.mopping_with_detergent", "switch.mop_extend", "select.mop_extend_frequency", "switch.side_reach", "switch.floor_direction_cleaning"]],
  ["group.route", ["select.cleaning_route", "select.auto_recleaning", "select.low_lying_area_frequency", "switch.dynamic_obstacle_cleaning"]],
  ["group.carpets", ["select.carpet_cleaning", "switch.carpet_boost", "switch.intensive_carpet_cleaning", "switch.clean_carpets_first", "switch.lift_chassis_on_carpet", "switch.side_brush_carpet_rotate"]],
];

const STATION_STATUS = [
  "sensor.self_wash_base_status",
  "sensor.auto_empty_status",
  "sensor.drainage_status",
  "sensor.station_drainage_status",
  "sensor.dust_bag_drying_status",
  "sensor.dust_bag_drying_left",
  "sensor.clean_water_tank_status",
  "sensor.dirty_water_tank_status",
  "sensor.dust_bag_status",
  "sensor.detergent_status",
  "sensor.hot_water_status",
  "sensor.mop_pad",
  "sensor.dust_collection",
  "sensor.low_water_warning",
];

export const STATION_ACTIONS = [
  "button.self_clean",
  "button.manual_drying",
  "button.start_auto_empty",
  "button.manual_dust_bag_drying",
  "button.base_station_cleaning",
  "button.empty_water_tank",
  "button.water_tank_draining",
  "button.base_station_self_repair",
];

const STATION_GROUPS: Group[] = [
  ["group.mop_washing", ["switch.self_clean", "select.self_clean_frequency", "number.self_clean_area", "number.self_clean_time", "select.washing_mode", "select.water_temperature", "switch.smart_mop_washing", "switch.mop_washing_with_detergent", "select.auto_rewashing"]],
  ["group.drying", ["switch.auto_drying", "select.drying_time", "switch.silent_drying"]],
  ["group.emptying", ["select.auto_empty_mode", "switch.dust_bag_drying", "switch.auto_water_refilling"]],
];

const SETTINGS_GROUPS: Group[] = [
  ["group.obstacles", [
    "switch.obstacle_avoidance", "switch.ai_obstacle_detection", "switch.ai_furniture_detection", "switch.ai_pet_detection",
    "switch.ai_fluid_detection", "switch.fuzzy_obstacle_detection", "switch.collision_avoidance", "switch.stain_avoidance",
    "select.stain_recognition", "switch.active_light_enhanced_detection",
    "switch.pet_focused_detection", "switch.intelligent_recognition", "switch.ai_obstacle_picture", "switch.ai_obstacle_image_upload",
    "switch.pet_picture", "switch.obstacle_crossing", "select.obstacle_crossing", "switch.clearance_leg_obstacle_crossing",
    "switch.active_suspension_crossing", "select.auto_lds_coverage",
    "switch.fill_light", "switch.camera_light_brightness_auto", "number.camera_light_brightness",
  ]],
  ["group.charging", ["select.battery_charge_level", "switch.power_saving", "switch.resume_cleaning", "switch.off_peak_charging", "time.off_peak_charging_start", "time.off_peak_charging_end"]],
  ["group.dnd", ["switch.dnd", "time.dnd_start", "time.dnd_end", "switch.dnd_disable_auto_empty", "switch.dnd_disable_resume_cleaning", "switch.dnd_reduce_volume"]],
  ["group.voice", [
    "number.volume", "switch.voice_assistant", "switch.disable_voice_wake_up", "select.voice_assistant_language",
    "switch.streaming_voice_prompt", "select.streaming_voice_prompt", "switch.minimal_voice_prompts", "switch.ring_light_always_on",
  ]],
  ["group.map", ["select.selected_map", "select.map_rotation", "switch.multi_floor_map", "button.start_fast_mapping", "button.start_mapping", "button.backup_saved_map", "button.reload_shortcuts"]],
  ["group.system", ["switch.child_lock", "switch.human_follow", "switch.lds_state", "button.clear_warning"]],
];

const TOTALS = ["sensor.total_cleaned_area", "sensor.total_cleaning_time", "sensor.cleaning_count", "sensor.first_cleaning_date", "sensor.cleaning_history", "sensor.cruising_history"];

/** Per-room entities always shown, and the ones that need per-room settings turned on. */
const ROOM_ALWAYS = ["select.order", "select.name", "select.visibility", "select.floor_material", "select.floor_material_direction"];
const ROOM_CUSTOM = ["select.cleaning_mode", "select.suction_level", "number.wetness_level", "select.water_volume", "select.mop_pad_humidity", "select.mop_pressure", "select.cleaning_times", "select.cleaning_route"];

/** Keys shown by the card outside the sheets (header, chips, alerts). */
export const CARD_KEYS = [
  "sensor.status", "sensor.state", "sensor.task_status", "sensor.battery_level", "sensor.charging_status",
  "binary_sensor.charging_state", "sensor.error", "binary_sensor.problem", "binary_sensor.maintenance",
  "sensor.cleaned_area", "sensor.cleaning_time", "sensor.cleaning_progress", "sensor.current_room",
  "sensor.drying_progress", "sensor.drying_left",
];

/** Every key a sheet or the card shows on purpose; the rest goes to Other or Diagnostics. */
function knownKeys(): Set<string> {
  const keys = new Set<string>([...QUICK, ...STATION_STATUS, ...STATION_ACTIONS, ...TOTALS]);
  for (const [, list] of [...CLEANING_GROUPS, ...STATION_GROUPS, ...SETTINGS_GROUPS]) list.forEach((k) => keys.add(k));
  for (const c of CONSUMABLES) {
    keys.add(c.reset);
    keys.add(`sensor.${c.key}_left`);
    keys.add(`sensor.${c.key}_time_left`);
  }
  return keys;
}
const KNOWN = knownKeys();

// ------------------------------------------------------------ helpers

/** A titled group of rows, or nothing when none of its rows would render. */
function group(host: Host, title: StringKey, keys: string[]): TemplateResult | typeof nothing {
  if (!anyRow(host, keys)) return nothing;
  return html`<section class="group">
    <h3 class="group-title">${host.t(title)}</h3>
    <div class="group-rows">${rows(host, keys)}</div>
  </section>`;
}

/** A progress bar 0-100, tinted by how much is left. */
function bar(percent: number) {
  const p = Math.max(0, Math.min(100, percent));
  const tone = p <= 10 ? "error" : p <= 25 ? "warning" : "";
  return html`<div class="bar ${tone}" role="progressbar" aria-valuemin="0" aria-valuemax="100" aria-valuenow=${p}>
    <div class="bar-fill" style="width:${p}%"></div>
  </div>`;
}

// ------------------------------------------------------------ sheets

/** All cleaning settings, plus shortcuts if the robot has any. */
export function cleaningSheet(host: SheetHost) {
  const shortcuts = Object.values((host.vacuum?.attributes.shortcuts ?? {}) as Record<string, { id: number; name: string; running?: boolean }>);
  return html`
    ${shortcuts.length
      ? html`<section class="group">
          <h3 class="group-title">${host.t("group.shortcuts")}</h3>
          <div class="chips">
            ${shortcuts.map((s) => html`<button class="chip ${s.running ? "active" : ""}" @click=${() => host.startShortcut(s.id)}>
              <ha-icon icon="mdi:play-circle-outline"></ha-icon><span>${s.name}</span>
            </button>`)}
          </div>
        </section>`
      : nothing}
    ${CLEANING_GROUPS.map(([title, keys]) => group(host, title, keys))}
  `;
}

/** Rooms in cleaning order, each with its own settings. */
export function roomsSheet(host: SheetHost) {
  const customized = host.value(host.eid("switch.customized_cleaning") ?? "") === "on";
  const order = (r: RoomInfo) => Number(host.value(host.roomEntity(r.id, "select.order") ?? "") ?? NaN);
  const rooms = [...host.rooms].sort((a, b) => (order(a) || 99) - (order(b) || 99) || a.id - b.id);
  if (!rooms.length) return html`<p class="empty">${host.t("rooms.none")}</p>`;
  return html`
    <div class="group-rows">${row(host, host.eid("switch.customized_cleaning"))}</div>
    ${customized ? nothing : html`<p class="note">${host.t("rooms.customize_off")}</p>`}
    <div class="room-list">
      ${rooms.map((room) => {
        const keys = customized ? [...ROOM_ALWAYS, ...ROOM_CUSTOM] : ROOM_ALWAYS;
        const key = `room-${room.id}`;
        const open = host.expanded.has(key);
        const n = order(room);
        return html`<div class="room-card ${open ? "open" : ""}">
          <div class="room-head" role="button" tabindex="0" aria-expanded=${open ? "true" : "false"}
            @click=${() => host.toggleExpanded(key)} @keydown=${onKey(() => host.toggleExpanded(key))}>
            <span class="room-dot" style="--room-color:${roomColor(room.id)}"><ha-icon icon=${room.icon || "mdi:home-outline"}></ha-icon></span>
            <span class="room-name">${room.name}${room.hidden ? html` <span class="muted">(${host.t("rooms.hidden")})</span>` : nothing}</span>
            ${Number.isFinite(n) ? html`<span class="order-badge" title=${host.t("rooms.order")}>${n}</span>` : nothing}
            <ha-icon class="chevron" icon="mdi:chevron-down"></ha-icon>
          </div>
          ${open
            ? html`<div class="group-rows">${keys.map((k) => row(host, host.roomEntity(room.id, k), { roomName: room.name }))}</div>`
            : nothing}
        </div>`;
      })}
    </div>
  `;
}

/** Station status, actions and settings. */
export function stationSheet(host: SheetHost) {
  const drying = host.st(host.eid("sensor.drying_progress"));
  const dryingLeft = host.st(host.eid("sensor.drying_left"));
  const actions = STATION_ACTIONS.map((k) => host.eid(k)).filter((id): id is string => !!id && host.st(id)?.state !== "unavailable");
  return html`
    ${hasValue(drying) && Number(drying.state) > 0
      ? html`<section class="group">
          <h3 class="group-title">${host.t("status.drying")}</h3>
          <div class="progress-row">
            ${bar(Number(drying.state))}
            <span class="muted">${host.fmt(drying)}${hasValue(dryingLeft) ? html` · ${host.fmt(dryingLeft)}` : nothing}</span>
          </div>
        </section>`
      : nothing}
    ${actions.length
      ? html`<section class="group">
          <h3 class="group-title">${host.t("group.station_actions")}</h3>
          <div class="action-grid">
            ${actions.map((id) => {
              const st = host.st(id)!;
              return html`<button class="action-tile" @click=${() => host.press(id)}>
                <ha-state-icon .hass=${host.hass} .stateObj=${st}></ha-state-icon>
                <span>${host.label(id)}</span>
              </button>`;
            })}
          </div>
        </section>`
      : nothing}
    ${group(host, "group.station_status", STATION_STATUS)}
    ${STATION_GROUPS.map(([title, keys]) => group(host, title, keys))}
  `;
}

/** How urgent a consumable is: replace (10 % or less), soon (25 % or less), fine. */
type Tone = "error" | "warning" | "ok";
const toneOf = (pct: number): Tone => (pct <= 10 ? "error" : pct <= 25 ? "warning" : "ok");

/**
 * A ring gauge: the part of the circle that is left, in the colour of its tone, around
 * `inner` (an icon or the percentage). Plain SVG, so it follows the theme and prints.
 */
function ring(pct: number, size: number, stroke: number, tone: Tone, inner: unknown, label: string) {
  const r = (size - stroke) / 2;
  const c = 2 * Math.PI * r;
  const value = Math.max(0, Math.min(100, pct));
  return html`<div class="ring ${tone}" style="width:${size}px;height:${size}px" role="img" aria-label=${label}>
    <svg viewBox="0 0 ${size} ${size}" aria-hidden="true">
      <circle class="ring-track" cx=${size / 2} cy=${size / 2} r=${r} stroke-width=${stroke}></circle>
      <circle class="ring-value" cx=${size / 2} cy=${size / 2} r=${r} stroke-width=${stroke}
        stroke-dasharray="${(c * value) / 100} ${c}" transform="rotate(-90 ${size / 2} ${size / 2})"></circle>
    </svg>
    <div class="ring-inner">${inner}</div>
  </div>`;
}

/**
 * Time left of a consumable in one style for every part: hours up to two days, then
 * whole days ("10 h", "about 9 days"), whatever unit the sensor reports (h, d, min).
 */
function timeLeft(host: Host, st?: HassEntity): string {
  if (!hasValue(st)) return "";
  const value = Number(st.state);
  const unit = st.attributes.unit_of_measurement;
  const hours = unit === "d" ? value * 24 : unit === "min" ? value / 60 : unit === "h" ? value : NaN;
  if (!Number.isFinite(hours)) return host.t("consumable.left", { h: host.fmt(st) });
  const text = hours < 48 ? host.t("maint.hours", { n: Math.round(hours) }) : host.t("maint.days", { n: Math.round(hours / 24) });
  return host.t("consumable.left", { h: text });
}

/**
 * Maintenance: a summary of the part that needs care first, then every consumable as a
 * tile (ring, icon, percentage, hours left, reset), the most worn first. On top, the
 * parts of the integration's maintenance notice that have no tile.
 */
export function maintenanceSheet(host: SheetHost) {
  const items = CONSUMABLES.map((c) => {
    const left = host.st(host.eid(`sensor.${c.key}_left`));
    return { ...c, left, time: host.st(host.eid(`sensor.${c.key}_time_left`)), resetId: host.eid(c.reset), pct: Number(left?.state) };
  })
    .filter((c) => hasValue(c.left) && Number.isFinite(c.pct))
    .sort((a, b) => a.pct - b.pct);
  const tiles = new Set(items.map((c) => c.left!.entity_id));
  const notices = uniqueParts(
    ((host.st(host.eid("binary_sensor.maintenance"))?.attributes.items ?? []) as string[]).map((item) => maintenancePart(host, item)),
  ).filter((p) => !p.left || !tiles.has(p.left.entity_id));
  const nameOf = (key: string) => host.t(`consumable.${key}` as StringKey);
  const timeOf = (c: (typeof items)[number]) => timeLeft(host, c.time);
  const due = items.filter((c) => c.pct <= 25);
  const first = items[0];
  return html`
    ${notices.length
      ? html`<div class="alert info"><ha-icon icon="mdi:wrench-clock"></ha-icon><div class="alert-text">${notices.map((p) => html`<div>${partText(host, p)}</div>`)}</div></div>`
      : nothing}
    ${first
      ? html`<div class="mt-summary ${toneOf(first.pct)}">
          ${ring(first.pct, 72, 7, toneOf(first.pct), html`<span class="mt-summary-pct">${Math.round(first.pct)}<small>%</small></span>`, `${nameOf(first.key)} ${host.fmt(first.left!)}`)}
          <div class="mt-summary-text">
            <span class="mt-summary-title">${due.length === 0 ? host.t("maint.all_good") : due.length === 1 ? host.t("maint.replace_one", { name: nameOf(first.key) }) : host.t("maint.due_many", { n: due.length })}</span>
            <span class="muted">${[
              due.length === 1 ? "" : host.t("maint.next", { name: nameOf(first.key) }),
              host.fmt(first.left!),
              timeOf(first),
            ].filter(Boolean).join(" · ")}</span>
          </div>
        </div>`
      : nothing}
    <section class="group">
      <h3 class="group-title">${host.t("group.consumables")}</h3>
      <div class="mt-grid">
        ${items.map((c) => {
          const name = nameOf(c.key);
          const tone = toneOf(c.pct);
          const open = () => host.moreInfo(c.left!.entity_id);
          return html`<div class="mt-tile ${tone}">
            <div class="mt-tile-head" role="button" tabindex="0" aria-label=${`${name}: ${host.t("common.more_info")}`} @click=${open} @keydown=${onKey(open)}>
              ${ring(c.pct, 48, 4, tone, html`<ha-state-icon .hass=${host.hass} .stateObj=${c.left}></ha-state-icon>`, host.fmt(c.left!))}
              <div class="mt-tile-text">
                <span class="mt-name">${name}</span>
                <span class="mt-meta">
                  <span class="mt-pct">${host.fmt(c.left!)}</span>
                  ${timeOf(c) ? html`<span class="mt-time muted">${timeOf(c)}</span>` : nothing}
                </span>
              </div>
            </div>
            ${c.resetId
              ? host.confirming === c.resetId
                ? html`<div class="mt-confirm">
                    <span>${host.t("consumable.confirm", { name: inSentence(host.hass, name) })}</span>
                    <div class="confirm">
                      <button class="text-button" @click=${() => host.confirm(undefined)}>${host.t("common.cancel")}</button>
                      <button class="text-button strong" @click=${() => { host.confirm(undefined); host.press(c.resetId!); }}>${host.t("consumable.reset")}</button>
                    </div>
                  </div>`
                : html`<button class="text-button mt-reset" aria-label=${host.t("consumable.reset_name", { name: inSentence(host.hass, name) })} @click=${() => host.confirm(c.resetId)}>
                    <ha-icon icon="mdi:restore"></ha-icon><span class="mt-reset-label">${host.t("consumable.reset")}</span>
                  </button>`
              : nothing}
          </div>`;
        })}
      </div>
    </section>
  `;
}

/** Robot settings by topic, then everything else the robot exposes. */
export function settingsSheet(host: SheetHost) {
  const extraControls: string[] = [];
  const extraSensors: string[] = [];
  for (const [key, id] of host.res.global) {
    if (KNOWN.has(key)) continue;
    const domain = key.split(".")[0];
    if (domain === "camera") continue;
    if (domain === "sensor" || domain === "binary_sensor") {
      if (!CARD_KEYS.includes(key)) extraSensors.push(id);
    } else extraControls.push(id);
  }
  const schedule = (host.vacuum?.attributes.schedule ?? []) as Array<{ id: number; enabled: boolean; time: string; repeats: string }>;
  return html`
    ${SETTINGS_GROUPS.map(([title, keys]) => group(host, title, keys))}
    ${schedule.length
      ? html`<section class="group">
          <h3 class="group-title">${host.t("group.schedule")} <span class="muted">· ${host.t("common.read_only")}</span></h3>
          <div class="group-rows">
            ${schedule.map((s) => html`<div class="row">
              <div class="row-head"><ha-icon class="row-icon" icon=${s.enabled ? "mdi:calendar-clock" : "mdi:calendar-remove-outline"}></ha-icon><span class="row-name">${s.time}</span></div>
              <span class="row-value">${weekdays(host, s.repeats)}</span>
            </div>`)}
          </div>
        </section>`
      : nothing}
    ${extraControls.some((id) => row(host, id) !== nothing)
      ? html`<section class="group"><h3 class="group-title">${host.t("group.other")}</h3><div class="group-rows">${extraControls.map((id) => row(host, id))}</div></section>`
      : nothing}
    ${extraSensors.length
      ? html`<section class="group"><h3 class="group-title">${host.t("group.diagnostics")}</h3><div class="group-rows">${extraSensors.map((id) => row(host, id))}</div></section>`
      : nothing}
    ${aboutGroup(host)}
  `;
}

/** About: the card's version, the debug info to attach to a bug report, and the report form. */
function aboutGroup(host: SheetHost) {
  return html`<section class="group">
    <h3 class="group-title">${host.t("group.about")}</h3>
    <div class="group-rows">
      <div class="row">
        <div class="row-head"><ha-icon class="row-icon" icon="mdi:information-outline"></ha-icon><span class="row-name">${host.t("about.version")}</span></div>
        <span class="row-value">${host.version}</span>
      </div>
      <div class="row">
        <div class="row-head"><ha-icon class="row-icon" icon="mdi:bug-outline"></ha-icon><span class="row-name">${host.t("about.debug")}</span></div>
        <div class="confirm">
          ${host.canCopy
            ? html`<button class="text-button" @click=${() => host.copyDebug()}><ha-icon icon="mdi:content-copy"></ha-icon>${host.t("about.copy")}</button>`
            : nothing}
          <button class="text-button strong" @click=${() => host.downloadDebug()}><ha-icon icon="mdi:download"></ha-icon>${host.t("about.download")}</button>
        </div>
      </div>
      <div class="row">
        <div class="row-head"><ha-icon class="row-icon" icon="mdi:github"></ha-icon><span class="row-name">${host.t("about.report")}</span></div>
        <a class="text-button" href=${host.issueUrl} target="_blank" rel="noopener noreferrer" aria-label=${host.t("about.report")}><ha-icon icon="mdi:open-in-new"></ha-icon></a>
      </div>
    </div>
    <p class="note">${host.t("about.debug_note")}</p>
  </section>`;
}

/** Weekday names of a schedule's "0111110" mask (Sunday first, as the integration sends it). */
function weekdays(host: Host, mask: string): string {
  if (!/^[01]{7}$/.test(mask ?? "")) return String(mask ?? "");
  const fmt = new Intl.DateTimeFormat(host.hass.locale?.language || "en", { weekday: "short" });
  // 2023-01-01 was a Sunday
  return [...mask].map((c, i) => (c === "1" ? fmt.format(new Date(2023, 0, 1 + i)) : "")).filter(Boolean).join(", ");
}

export type HistoryRun = Record<string, any> & { key: string };

/** Valid cleaning history runs from `sensor.cleaning_history` attributes (skips empty keys or invalid timestamps). */
export function historyRunsFromAttributes(attributes: Record<string, unknown>): HistoryRun[] {
  return Object.entries(attributes)
    .filter(([key, v]) => {
      if (!key.trim() || !v || typeof v !== "object") return false;
      const ts = Number((v as Record<string, unknown>).timestamp);
      return Number.isFinite(ts) && ts > 0;
    })
    .map(([key, v]) => ({ key, ...(v as Record<string, any>) }) as HistoryRun);
}

/**
 * Map picture of a cleaning run, from the map camera's `cleaning_history_picture` (label ->
 * URL). Matched by the run's start time, which the URL carries as `v`, not by position: runs
 * started in the same minute share one entry in the history sensor but keep one picture each.
 */
export function runPicture(pictures: Record<string, string>, timestamp: unknown): string | undefined {
  const start = Math.trunc(Number(timestamp));
  return Object.values(pictures).find((url) => Number(/[?&]v=(\d+)/.exec(url)?.[1]) === start);
}

/** Totals, recent cleanings with their maps, and obstacle photos. */
export function historySheet(host: SheetHost) {
  const hist = host.st(host.eid("sensor.cleaning_history"));
  const runs = hist ? historyRunsFromAttributes(hist.attributes) : [];
  const pictures = (host.mapCamera?.attributes.cleaning_history_picture ?? {}) as Record<string, string>;
  const obstacles = Object.entries((host.mapCamera?.attributes.obstacles ?? {}) as Record<string, any>);
  const obstaclePics = Object.entries((host.mapCamera?.attributes.obstacle_picture ?? {}) as Record<string, string>);
  const picFor = (id: string) => obstaclePics.find(([label]) => label.split(":")[0] === id)?.[1];
  return html`
    ${group(host, "group.totals", TOTALS.slice(0, 4))}
    <section class="group">
      <h3 class="group-title">${host.t("group.runs")}</h3>
      ${runs.length
        ? html`<div class="runs">
            ${runs.map((r) => {
              const key = `run-${r.key}`;
              const open = host.expanded.has(key);
              const pic = runPicture(pictures, r.timestamp);
              return html`<div class="run">
                <div class="run-head">
                  <ha-icon class="run-icon ${r.completed ? "ok" : "ko"}" icon=${r.completed ? "mdi:check-circle-outline" : "mdi:alert-circle-outline"}
                    title=${host.t(r.completed ? "history.completed" : "history.interrupted")}></ha-icon>
                  <div class="run-text">
                    <span class="run-date">${host.formatDate(Number(r.timestamp))}</span>
                    <span class="muted">${[r.cleaned_area, r.cleaning_time, r.status].filter(Boolean).join(" · ")}</span>
                  </div>
                  ${pic
                    ? html`<button class="text-button" aria-expanded=${open ? "true" : "false"} @click=${() => host.toggleExpanded(key)}>
                        <ha-icon icon=${open ? "mdi:map-minus" : "mdi:map-search-outline"}></ha-icon>
                        <span class="sr-only">${host.t(open ? "history.hide_map" : "history.show_map")}</span>
                      </button>`
                    : nothing}
                </div>
                ${open && pic ? html`<img class="run-map" src=${pic} alt="" loading="lazy" />` : nothing}
              </div>`;
            })}
          </div>`
        : html`<p class="empty">${host.t("history.empty")}</p>`}
    </section>
    ${obstacles.length
      ? html`<section class="group">
          <h3 class="group-title">${host.t("group.obstacle_photos")}</h3>
          <div class="obstacles">
            ${obstacles.map(([id, o]) => {
              const pic = picFor(id);
              return html`<figure class="obstacle">
                ${pic ? html`<img src=${pic} alt=${o.type ?? ""} loading="lazy" />` : html`<div class="obstacle-ph"><ha-icon icon="mdi:image-off-outline"></ha-icon></div>`}
                <figcaption><strong>${o.type ?? ""}</strong><span class="muted">${[o.room, o.possibility ? `${o.possibility}%` : ""].filter(Boolean).join(" · ")}</span></figcaption>
              </figure>`;
            })}
          </div>
        </section>`
      : nothing}
  `;
}

/**
 * Remote control: a pad with four directions and stop. Holding a direction (finger,
 * mouse, Space or Enter on it, or the arrow keys on the pad) repeats the move;
 * letting go stops the robot.
 */
export function remoteSheet(host: SheetHost) {
  const KEYS: Record<string, RemoteDir> = { ArrowUp: "forward", ArrowDown: "back", ArrowLeft: "left", ArrowRight: "right" };
  const press = (dir: RemoteDir) => (e: PointerEvent) => {
    e.preventDefault();
    (e.currentTarget as Element).setPointerCapture?.(e.pointerId);
    host.remoteStart(dir);
  };
  const release = () => host.remoteStop();
  const button = (dir: RemoteDir, icon: string, label: StringKey) => html`<button
    class="dpad-btn ${dir} ${host.remoteDir === dir ? "active" : ""}"
    aria-label=${host.t(label)}
    title=${host.t(label)}
    @pointerdown=${press(dir)}
    @pointerup=${release}
    @pointercancel=${release}
    @lostpointercapture=${release}
    @keydown=${(e: KeyboardEvent) => (e.key === " " || e.key === "Enter") && !e.repeat && (e.preventDefault(), host.remoteStart(dir))}
    @keyup=${(e: KeyboardEvent) => (e.key === " " || e.key === "Enter") && host.remoteStop()}
    @contextmenu=${(e: Event) => e.preventDefault()}
  ><ha-icon icon=${icon}></ha-icon></button>`;
  return html`
    <p class="note">${host.t("remote.hint")}</p>
    <div
      class="dpad"
      role="group"
      tabindex="0"
      aria-label=${host.t("sheet.remote")}
      @keydown=${(e: KeyboardEvent) => KEYS[e.key] && (e.preventDefault(), !e.repeat && host.remoteStart(KEYS[e.key]))}
      @keyup=${(e: KeyboardEvent) => KEYS[e.key] && host.remoteStop()}
    >
      ${button("forward", "mdi:arrow-up-bold", "remote.forward")}
      ${button("left", "mdi:rotate-left", "remote.left")}
      <button class="dpad-stop" aria-label=${host.t("remote.stop")} title=${host.t("remote.stop")} @click=${release}><ha-icon icon="mdi:stop"></ha-icon></button>
      ${button("right", "mdi:rotate-right", "remote.right")}
      ${button("back", "mdi:arrow-down-bold", "remote.back")}
    </div>
    <div class="remote-row">
      <button class="chip" aria-pressed=${host.remoteFast ? "true" : "false"} @click=${() => host.setRemoteFast(!host.remoteFast)}>
        <ha-icon icon=${host.remoteFast ? "mdi:speedometer" : "mdi:speedometer-slow"}></ha-icon><span>${host.t("remote.fast")}</span>
      </button>
      <button class="chip" @click=${() => host.dock()}><ha-icon icon="mdi:home-import-outline"></ha-icon><span>${host.t("action.dock")}</span></button>
    </div>
  `;
}
