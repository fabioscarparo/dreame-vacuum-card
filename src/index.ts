// Entry point: registers the card, its map element, its editor and the tile card
// features (rooms, setting, station) with their editors.
//
// Home Assistant swaps window.customElements for a polyfilled registry while it
// starts; elements defined before that are unknown to the dashboard. So the
// elements are defined only once <home-assistant> (or <hc-main> when casting)
// exists, with a 30 s safety net for pages without either (the dev page).

import { CARD_TYPE, DreameCard, EDITOR_TYPE, VERSION } from "./card";
import { DreameCardEditor } from "./editor";
import { DreameCardMap } from "./map/map-view";
import {
  DreameRoomsFeature,
  DreameSettingFeature,
  DreameSettingFeatureEditor,
  DreameStationFeature,
  DreameStationFeatureEditor,
  FEATURE_ROOMS,
  FEATURE_SETTING,
  FEATURE_SETTING_EDITOR,
  FEATURE_STATION,
  FEATURE_STATION_EDITOR,
  supportsFeature,
} from "./features";

const MAP_TYPE = "dreame-card-map";

/** Defines every element in the registry in use now, once. */
function define() {
  const registry = window.customElements;
  const elements: Array<[string, CustomElementConstructor]> = [
    [MAP_TYPE, DreameCardMap],
    [EDITOR_TYPE, DreameCardEditor],
    [FEATURE_ROOMS, DreameRoomsFeature],
    [FEATURE_SETTING, DreameSettingFeature],
    [FEATURE_SETTING_EDITOR, DreameSettingFeatureEditor],
    [FEATURE_STATION, DreameStationFeature],
    [FEATURE_STATION_EDITOR, DreameStationFeatureEditor],
    [CARD_TYPE, DreameCard],
  ];
  for (const [name, element] of elements) if (!registry.get(name)) registry.define(name, element);
}

if (window.customElements.get("home-assistant") || window.customElements.get("hc-main")) {
  define();
} else {
  Promise.race([
    window.customElements.whenDefined("home-assistant"),
    window.customElements.whenDefined("hc-main"),
    new Promise((resolve) => setTimeout(resolve, 30000)),
  ]).then(define);
}

const w = window as any;
w.customCards = w.customCards || [];
if (!w.customCards.some((c: { type: string }) => c.type === CARD_TYPE)) {
  w.customCards.push({
    type: CARD_TYPE,
    name: "Dreame Card",
    description: "Map, cleaning, station and maintenance of Dreame robots (dreame-vacuum integration).",
    preview: true,
    documentationURL: "https://github.com/fabioscarparo/dreame-vacuum-card",
  });
}

// Tile card features, offered for the robot's vacuum entity
w.customCardFeatures = w.customCardFeatures || [];
for (const feature of [
  { type: FEATURE_ROOMS, name: "Dreame Card rooms", configurable: false },
  { type: FEATURE_SETTING, name: "Dreame Card setting", configurable: true },
  { type: FEATURE_STATION, name: "Dreame Card station", configurable: true },
]) {
  if (!w.customCardFeatures.some((f: { type: string }) => f.type === feature.type)) w.customCardFeatures.push({ ...feature, supported: supportsFeature });
}

console.info(`%c DREAME-CARD %c ${VERSION} `, "color: #fff; background: #009688; font-weight: 500", "");
