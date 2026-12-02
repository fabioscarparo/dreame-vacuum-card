// Debug info for bug reports: everything needed to reproduce a problem with
// the card, in one JSON file the user attaches to the issue form.
//
// It holds the versions (card, Home Assistant), the client (browser, viewport),
// the card's config, the robot (model, firmware, integration services), every
// entity of the robot as the card sees it (translation_key, state, options,
// units, attributes) and the state of the map (camera, decoding, rooms).
// Personal data is redacted before anything leaves the browser: tokens in URLs,
// IP and MAC addresses, emails, and values of keys such as serial numbers,
// SSIDs or passwords. Room names and room positions stay: they are needed to
// debug the map, and the issue form asks users to review the file.

import { DOMAIN, listRooms, type Resolved } from "./entities";
import { redact } from "./redact";
import { HAS_POPOVER } from "./popover";
import type { MapModel } from "./map/model";
import type { CardConfig, HomeAssistant } from "./types";

/** What the card knows about its map, for the debug info. */
export interface MapDebug {
  mapData?: string;
  mapCamera?: string;
  loaded: boolean;
  loading: boolean;
  error?: string;
  model?: MapModel;
  usesImage: boolean;
}

/** Version of the dreame-vacuum integration, when an update entity (HACS) reports it. */
function integrationVersion(hass: HomeAssistant): string | undefined {
  const update = Object.values(hass.states).find(
    (s) => s.entity_id.startsWith("update.") && /dreame.?vacuum/i.test(`${s.entity_id} ${s.attributes.title ?? ""} ${s.attributes.friendly_name ?? ""}`),
  );
  return update?.attributes.installed_version;
}

/** Everything a bug report needs, already redacted. */
export function buildDebugInfo(hass: HomeAssistant, config: CardConfig, res: Resolved, version: string, map: MapDebug, cardWidth: number) {
  const device = res.deviceId ? hass.devices?.[res.deviceId] : undefined;
  const entities = [...(res.vacuum && !res.all.includes(res.vacuum) ? [res.vacuum] : []), ...res.all].map((id) => {
    const st = hass.states[id];
    const entry = hass.entities?.[id];
    return {
      entity_id: id,
      translation_key: entry?.translation_key ?? null,
      entity_category: entry?.entity_category ?? null,
      hidden: entry?.hidden ?? false,
      state: st?.state ?? null,
      attributes: st ? redact(st.attributes) : null,
    };
  });
  const model = map.model;
  return {
    generated_at: new Date().toISOString(),
    card: { version, config: redact(config) },
    home_assistant: {
      version: hass.config?.version,
      language: hass.language,
      locale: hass.locale,
      dark_mode: hass.themes?.darkMode ?? null,
    },
    client: {
      user_agent: navigator.userAgent,
      viewport: [window.innerWidth, window.innerHeight],
      device_pixel_ratio: window.devicePixelRatio,
      card_width: Math.round(cardWidth),
      popover_api: HAS_POPOVER,
    },
    robot: {
      device_id: res.deviceId ?? null,
      manufacturer: device?.manufacturer ?? null,
      model: device?.model ?? null,
      vacuum: res.vacuum ?? null,
      integration: DOMAIN,
      integration_version: integrationVersion(hass) ?? null,
      services: Object.keys(hass.services?.[DOMAIN] ?? {}).sort(),
      entities_found: res.all.length,
      global_keys: [...res.global.keys()].sort(),
      rooms_with_entities: [...res.rooms.keys()].sort((a, b) => a - b),
    },
    rooms: listRooms(hass, res),
    map: {
      map_data_entity: map.mapData ?? null,
      map_data_state: map.mapData ? hass.states[map.mapData]?.state ?? null : null,
      map_camera_entity: map.mapCamera ?? null,
      loaded: map.loaded,
      loading: map.loading,
      error: map.error ?? null,
      uses_image_fallback: map.usesImage,
      model: model
        ? {
            kind: model.kind,
            rotation: model.rotation,
            bounds: model.bounds,
            rooms: model.kind === "vector" ? model.segments.map((s) => s.id) : model.rooms.map((r) => r.id),
            robot: model.kind === "vector" ? !!model.robot : null,
            charger: model.kind === "vector" ? !!model.charger : null,
            paths: model.kind === "vector" ? model.paths.length : null,
          }
        : null,
    },
    entities,
  };
}

/** Saves the debug info as a JSON file. */
export function downloadJson(data: unknown, name: string) {
  const a = document.createElement("a");
  a.href = URL.createObjectURL(new Blob([JSON.stringify(data, null, 2)], { type: "application/json" }));
  a.download = name;
  document.body.appendChild(a);
  a.click();
  window.setTimeout(() => {
    URL.revokeObjectURL(a.href);
    a.remove();
  }, 2000);
}
