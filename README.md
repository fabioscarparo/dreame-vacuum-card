<p align="center">
  <img src="https://raw.githubusercontent.com/fabioscarparo/dreame-vacuum-card/main/images/icon.svg" alt="" width="80">
</p>

<p align="center">
  <picture>
    <source media="(prefers-color-scheme: dark)" srcset="https://raw.githubusercontent.com/fabioscarparo/dreame-vacuum-card/main/images/header-dark.svg">
    <img src="https://raw.githubusercontent.com/fabioscarparo/dreame-vacuum-card/main/images/header.svg" alt="Dreame Vacuum Card Home Assistant" width="560">
  </picture>
</p>

<p align="center">
  <strong>Dashboard card for Dreame robot vacuums with interactive map,<br>
  cleaning, station, and maintenance controls.</strong>
</p>

<p align="center">
  <a href="https://github.com/fabioscarparo/dreame-vacuum-card/releases/latest"><img alt="Latest release" src="https://img.shields.io/github/v/release/fabioscarparo/dreame-vacuum-card?label=Release&color=009688"></a>
  <a href="https://www.home-assistant.io/integrations/marketplace/"><img alt="HACS Default" src="https://img.shields.io/badge/HACS-Default-41BDF5?logo=homeassistantcommunitystore&logoColor=fff"></a>
  <a href="https://www.home-assistant.io/"><img alt="Home Assistant 2025.1+" src="https://img.shields.io/badge/Home_Assistant-2025.1%2B-18BCF2?logo=homeassistant&logoColor=fff"></a>
  <a href="https://www.typescriptlang.org/"><img alt="TypeScript" src="https://img.shields.io/badge/TypeScript-3178C6?logo=typescript&logoColor=fff"></a>
  <a href="LICENSE"><img alt="MIT License" src="https://img.shields.io/badge/License-MIT-333"></a>
</p>

A native-feeling [Home Assistant](https://www.home-assistant.io/) dashboard card for Dreame robot vacuums powered by the [Tasshack/dreame-vacuum](https://github.com/Tasshack/dreame-vacuum) integration. Designed to look and behave like a built-in card, it discovers your robot's capabilities automatically from the device registry, so features your model supports appear naturally and anything it lacks stays out of the way. Developed and tested on a **Dreame Aqua10 Ultra Roller**.

<picture>
  <source media="(prefers-color-scheme: dark)" srcset="https://raw.githubusercontent.com/fabioscarparo/dreame-vacuum-card/main/images/wall-dark.svg">
  <img alt="Dreame Vacuum Card on a Home Assistant dashboard with demo data: docked with cleaning order, active cleaning progress, error alerts, zone editing, ordered room selection, station mop drying, and the Station, Maintenance, and Cleaning sheets" src="https://raw.githubusercontent.com/fabioscarparo/dreame-vacuum-card/main/images/wall-light.svg">
</picture>

## Highlights

### Interactive Map & Navigation
- **Vector map** decoded directly from `camera.<name>_map_data` into interactive SVG, rendering colored rooms with labels, walls, no-go and no-mop zones, virtual walls, live cleaning path, robot pose, and dock. If that camera is unavailable, the card falls back to the integration's rendered map image with calibration points.
- **Smooth pan & zoom** up to 8× via pinch, `Ctrl` + wheel, double-click, or on-map buttons.
- **Live cleaning order** pinned along the bottom of the map in whole-home mode, highlighting the active room and checking off completed ones as the run progresses.
- **Recognised furniture, carpets, and obstacles** overlaid on the map. Tap any obstacle marker to inspect its photo, detected class, room, and confidence score.
- **Floor switcher** on the map for robots with multi-floor maps: a chip shows the current floor and lists the others. It is locked during a run, and a change of floor, from the card or by the robot itself, clears picked rooms, zones, and points, since room numbers repeat on every floor.
- **Scrollable chip strips** for rooms and the cleaning order: swipe with a finger, drag with the mouse, or use the mouse wheel; a fade marks the side with more chips.

### Cleaning Control & Quick Settings
- **All cleaning modes** in one place: whole home, ordered room selection (tap rooms in the sequence you want), custom zones (draw up to 5 rectangles; drag to move, resize via corner handle or arrow keys in 100 mm steps, or delete), spot cleaning, and go-to, with **1 to 3 passes**.
- **Context-aware quick settings** right on the card (CleanGenius, cleaning mode, suction, wetness/humidity, mop pressure, route). Only settings active in the current mode are shown, updating dynamically as the robot switches state.
- **Hold-to-drive remote control** supporting touch, mouse, and keyboard arrow keys at normal or fast speed. Release to stop immediately.
- **Actionable alerts** surfacing robot errors (with one-tap *Clear warning*), low water, tank and dust-bag states, maintenance reminders, depleting consumables, and offline status.

### Deep Control Sheets
Every control and diagnostic the robot exposes is organized into dialogs on desktop and bottom sheets on mobile:

| Sheet | What's inside |
| :--- | :--- |
| **Cleaning** | Saved shortcuts plus full mode, suction, mopping, route, and carpet configuration. |
| **Rooms** | Cleaning order, room names, visibility, floor material and direction, plus per-room mode, suction, wetness, route, and passes when customized cleaning is enabled. |
| **Station** | Live station and tank telemetry, one-tap actions (wash, dry, empty, dust-bag dry, drain, base clean, self-repair), and mop-washing, drying, and auto-empty settings. |
| **Maintenance** | Remaining life for every consumable (brushes, filter, mop pad, sensors, wheels, water filters, onboard tank) with confirmation-guarded resets. |
| **Settings** | Obstacles & AI, charging, Do Not Disturb, voice & lights, map management, system controls, and read-only schedules. Any ungrouped entities exposed by your model automatically surface under **Other** (controls) and **Diagnostics** (sensors). |
| **History** | Lifetime totals, recent cleaning runs with expandable map snapshots, and a gallery of captured obstacle photos. |

<table>
  <tr>
    <td align="center" width="33%">
      <picture>
        <source media="(prefers-color-scheme: dark)" srcset="https://raw.githubusercontent.com/fabioscarparo/dreame-vacuum-card/main/images/cards/sheet_rooms-dark.svg">
        <img alt="Rooms sheet with per-room order, floor material, and customized cleaning settings" src="https://raw.githubusercontent.com/fabioscarparo/dreame-vacuum-card/main/images/cards/sheet_rooms-light.svg">
      </picture>
      <br><sub><strong>Rooms</strong></sub>
    </td>
    <td align="center" width="33%">
      <picture>
        <source media="(prefers-color-scheme: dark)" srcset="https://raw.githubusercontent.com/fabioscarparo/dreame-vacuum-card/main/images/cards/sheet_settings-dark.svg">
        <img alt="Settings sheet with AI obstacles, charging, DND, voice, map, system, and debug export" src="https://raw.githubusercontent.com/fabioscarparo/dreame-vacuum-card/main/images/cards/sheet_settings-light.svg">
      </picture>
      <br><sub><strong>Settings</strong></sub>
    </td>
    <td align="center" width="33%">
      <picture>
        <source media="(prefers-color-scheme: dark)" srcset="https://raw.githubusercontent.com/fabioscarparo/dreame-vacuum-card/main/images/cards/sheet_history-dark.svg">
        <img alt="History sheet with totals, recent runs, expandable maps, and obstacle photos" src="https://raw.githubusercontent.com/fabioscarparo/dreame-vacuum-card/main/images/cards/sheet_history-light.svg">
      </picture>
      <br><sub><strong>History</strong></sub>
    </td>
  </tr>
</table>

<details>
  <summary><strong>More views: Spot &amp; Go-to, Quick settings menu, Remote control, Offline state, Floor switcher, and Tablet view (cleaning)</strong></summary>
  <br>
  <table>
    <tr>
      <td align="center" valign="top" width="50%">
        <picture>
          <source media="(prefers-color-scheme: dark)" srcset="https://raw.githubusercontent.com/fabioscarparo/dreame-vacuum-card/main/images/cards/spot-dark.svg">
          <img alt="Spot and Go-to pin placement on the interactive map" src="https://raw.githubusercontent.com/fabioscarparo/dreame-vacuum-card/main/images/cards/spot-light.svg" width="360">
        </picture>
        <br><sub><strong>Spot &amp; Go-to</strong></sub>
      </td>
      <td align="center" valign="top" width="50%">
        <picture>
          <source media="(prefers-color-scheme: dark)" srcset="https://raw.githubusercontent.com/fabioscarparo/dreame-vacuum-card/main/images/cards/menu-dark.svg">
          <img alt="Popover API quick settings option menu open on the card" src="https://raw.githubusercontent.com/fabioscarparo/dreame-vacuum-card/main/images/cards/menu-light.svg" width="360">
        </picture>
        <br><sub><strong>Quick settings menu</strong></sub>
      </td>
    </tr>
    <tr>
      <td align="center" valign="top" width="50%">
        <picture>
          <source media="(prefers-color-scheme: dark)" srcset="https://raw.githubusercontent.com/fabioscarparo/dreame-vacuum-card/main/images/cards/remote-dark.svg">
          <img alt="Hold-to-drive D-pad remote control sheet" src="https://raw.githubusercontent.com/fabioscarparo/dreame-vacuum-card/main/images/cards/remote-light.svg" width="360">
        </picture>
        <br><sub><strong>Remote control</strong></sub>
      </td>
      <td align="center" valign="top" width="50%">
        <picture>
          <source media="(prefers-color-scheme: dark)" srcset="https://raw.githubusercontent.com/fabioscarparo/dreame-vacuum-card/main/images/cards/offline-dark.svg">
          <img alt="Robot offline alert state" src="https://raw.githubusercontent.com/fabioscarparo/dreame-vacuum-card/main/images/cards/offline-light.svg" width="360">
        </picture>
        <br><sub><strong>Offline state</strong></sub>
      </td>
    </tr>
    <tr>
      <td align="center" valign="top" colspan="2">
        <picture>
          <source media="(prefers-color-scheme: dark)" srcset="https://raw.githubusercontent.com/fabioscarparo/dreame-vacuum-card/main/images/cards/floor-dark.svg">
          <img alt="Floor switcher menu open on the map of a robot with two floors" src="https://raw.githubusercontent.com/fabioscarparo/dreame-vacuum-card/main/images/cards/floor-light.svg" width="360">
        </picture>
        <br><sub><strong>Floor switcher</strong></sub>
      </td>
    </tr>
    <tr>
      <td align="center" valign="top" colspan="2">
        <picture>
          <source media="(prefers-color-scheme: dark)" srcset="https://raw.githubusercontent.com/fabioscarparo/dreame-vacuum-card/main/images/cards/kiosk_cleaning-dark.svg">
          <img alt="The card full screen on a landscape tablet while the robot cleans" src="https://raw.githubusercontent.com/fabioscarparo/dreame-vacuum-card/main/images/cards/kiosk_cleaning-light.svg" width="760">
        </picture>
        <br><sub><strong>Tablet view (cleaning)</strong></sub>
      </td>
    </tr>
  </table>
</details>

### Tablets, Wide Dashboards & Kiosk
- **Wide layout**: starting at 900 px, the card places the header, status, and menu in a single top row, keeps the map at full width, and aligns modes next to the action buttons above one row of quick settings so everything fits on screen without scrolling. Narrower cards keep the vertical column layout.
- **Full-screen panel view**: when placed as the sole card of a *Panel (single card)* view on wide screens, it fills the viewport height and gives the map all remaining vertical space. Because the card measures the available height dynamically, it also adapts cleanly when kiosk mode hides Home Assistant's header, with no extra configuration required.

<picture>
  <source media="(prefers-color-scheme: dark)" srcset="https://raw.githubusercontent.com/fabioscarparo/dreame-vacuum-card/main/images/cards/kiosk-dark.svg">
  <img alt="The card full screen on a landscape tablet: header, status, and menu in one row, the map at full width, and modes, actions, and quick settings below it" src="https://raw.githubusercontent.com/fabioscarparo/dreame-vacuum-card/main/images/cards/kiosk-light.svg">
</picture>

### Built for Home Assistant
- **Native design language**: inherits Home Assistant light, dark, and custom themes, uses `<ha-form>` for the visual editor, and adapts cleanly from narrow mobile columns to wide desktop dashboards.
- **Instant feedback**: state changes apply optimistically and reconcile automatically, rolling back after 5 s if the robot does not confirm.
- **Accessible & localized**: full keyboard navigation, screen-reader semantics, Popover API menus, and **English**, **Italian**, **German**, **French**, **Spanish**, and **Dutch** localization.

## Requirements

1. **Home Assistant 2025.1** or newer.
2. The **[Tasshack/dreame-vacuum](https://github.com/Tasshack/dreame-vacuum)** integration configured with your robot.
3. *(Recommended)* Enable the **Current map data** entity (`camera.<name>_map_data`) for the full interactive vector map.

> [!TIP]
> The integration creates `camera.<name>_map_data` disabled by default. To enable it, go to **Settings → Devices & services → Dreame Vacuum → your robot → Entities**, reveal disabled entities, open **Current map data**, and toggle **Enabled** on.

## Installation

### Marketplace or HACS (Recommended)

[![Open your Home Assistant instance and open this repository in the Marketplace.](https://my.home-assistant.io/badges/marketplace_repository.svg)](https://my.home-assistant.io/redirect/marketplace_repository/?owner=fabioscarparo&repository=dreame-vacuum-card&category=plugin)

Dreame Vacuum Card is in the default catalog, so there is no repository to add.

1. Press the button above, or search for **Dreame Vacuum Card** in **Settings → Marketplace**. Before Home Assistant 2026.11, search for it in **HACS**.
2. Select **Install** (**Download** in HACS), then reload your browser. The dashboard resource is added by itself.

If you added this repository as a custom repository before, you can keep it: the Marketplace now treats it as a catalog repository.

### Manual

1. Copy [`dist/dreame-vacuum-card.js`](https://github.com/fabioscarparo/dreame-vacuum-card/blob/main/dist/dreame-vacuum-card.js) to `/config/www/dreame-vacuum-card.js`.
2. Go to **Settings → Dashboards → ⋮ → Resources → Add resource**:
   - **URL**: `/local/dreame-vacuum-card.js?v=0.1.12`
   - **Resource type**: **JavaScript module**
3. Increment `?v=` after each update to bust browser caches.

## Configuration

Add **Dreame Card** from the visual card picker and select your robot, with no entity IDs to type. The card resolves every entity belonging to the selected device automatically.

### Minimal YAML

```yaml
type: custom:dreame-card
device_id: 0123456789abcdef0123456789abcdef  # Selected automatically in the visual editor
# entity: vacuum.my_robot                   # Alternative to device_id
```

### Full YAML Example

```yaml
type: custom:dreame-card
device_id: 0123456789abcdef0123456789abcdef
name: Robot
icon: mdi:robot-vacuum
color: teal
modes: [all, rooms, zone, spot, goto]
default_mode: all
show_room_labels: true
show_path: true
show_restrictions: true
show_furniture: true
show_obstacles: true
rotate: 0
map_height: 0
hide: []
```

### Options Reference

| Option | Type | Default | Description |
| :--- | :--- | :--- | :--- |
| `device_id` | `string` | *none* | Home Assistant device ID of the robot (picked automatically in the visual editor). |
| `entity` | `string` | *none* | Alternative to `device_id`: the robot's `vacuum.*` entity ID. |
| `name` | `string` | Device name | Custom display name shown in the card header. |
| `icon` | `string` | `mdi:robot-vacuum` | Header icon (switches to `mdi:robot-vacuum-alert` on active errors if unset). |
| `color` | `string` | Theme default | Accent color: any Home Assistant color name (e.g. `teal`, `indigo`, `amber`) or valid CSS color. |
| `modes` | `string[]` | `[all, rooms, zone, spot, goto]` | Enabled cleaning modes and their display order. |
| `default_mode` | `string` | First item in `modes` | Mode selected when the card loads. |
| `show_room_labels` | `boolean` | `true` | Render room names on the map. |
| `show_path` | `boolean` | `true` | Render the robot's cleaning path. |
| `show_restrictions` | `boolean` | `true` | Render no-go zones, no-mop zones, and virtual walls. |
| `show_furniture` | `boolean` | `true` | Render recognised furniture and carpets on vector maps. |
| `show_obstacles` | `boolean` | `true` | Render interactive obstacle markers with photo popovers. |
| `rotate` | `0`, `90`, `180`, `270` | `0` | Additional clockwise map rotation (in degrees) on top of the robot's map rotation. |
| `map_height` | `number` | `0` | Fixed map height in pixels (the visual editor offers `0` to `1200`). `0` adapts automatically to the map's aspect ratio. |
| `hide` | `string[]` | `[]` | Sections to hide: `header`, `alerts`, `status`, `map`, `modes`, `quick`, `actions`, `menu`. |

## Tile Card Features

For compact dashboards, the bundle also registers three native-style feature rows for Home Assistant's built-in **Tile** card (*Edit card → Features → Add feature*). Each row follows Home Assistant's native 42 px feature geometry, border radius, and accent color.

<picture>
  <source media="(prefers-color-scheme: dark)" srcset="https://raw.githubusercontent.com/fabioscarparo/dreame-vacuum-card/main/images/cards/tile-dark.svg">
  <img alt="Home Assistant Tile card with Dreame rooms, Dreame setting, and Dreame station features" src="https://raw.githubusercontent.com/fabioscarparo/dreame-vacuum-card/main/images/cards/tile-light.svg" width="440">
</picture>

- **`custom:dreame-card-rooms-feature`** (*Dreame Card rooms*): horizontally scrollable room chips. Tap rooms in the desired sequence, then press play.
- **`custom:dreame-card-setting-feature`** (*Dreame Card setting*): a single select row (with visual picker) supporting `cleaning_mode`, `suction_level`, `cleangenius`, `cleaning_route`, `water_volume`, `mop_pad_humidity`, `mop_pressure`, `water_temperature`, `washing_mode`, `drying_time`, `auto_empty_mode`, `self_clean_frequency`, `carpet_cleaning`, and `selected_map` (the floor, on multi-floor robots; locked during a run).
- **`custom:dreame-card-station-feature`** (*Dreame Card station*): quick buttons for base-station actions. By default it shows the first four your robot has; pick the ones you want in the visual editor, which lists only your robot's station buttons, or via `actions` in YAML (in the order to show them): `self_clean`, `manual_drying`, `start_auto_empty`, `manual_dust_bag_drying`, `base_station_cleaning`, `empty_water_tank`, `water_tank_draining`, `base_station_self_repair`.

```yaml
type: tile
entity: vacuum.my_robot
features:
  - type: custom:dreame-card-rooms-feature
  - type: custom:dreame-card-setting-feature
    setting: suction_level          # Defaults to cleaning_mode
  - type: custom:dreame-card-station-feature
    actions: [self_clean, base_station_cleaning, base_station_self_repair]  # Defaults to the first four available
```

## Technical Details

### Entity Discovery
Rather than binding to fragile entity IDs, the card inspects Home Assistant's entity registry for the configured `device_id` (or the device owning `entity`) and indexes entities by `domain.translation_key`. Per-room entities are matched via `_room_<id>_` in the entity ID.

This architecture survives renamed entities, Home Assistant's `_2` collision suffixes, and UI language changes. When duplicate keys exist, entities reporting a live state take precedence over `restored` or `unavailable` ones. Select entities whose only option is `unavailable` are automatically treated as inactive for the current mode and hidden until relevant.

### Map Pipeline
- **Vector mode (`camera.<name>_map_data`)**: extracts the `ValetudoMap` PNG `zTXt` chunk, decompresses the zlib JSON payload client-side, and renders geometry in SVG with exact coordinate projection between robot millimetres and the Valetudo centimetre grid (`vcm`). Fetches are serialized and throttled to a 2.5 s minimum interval; transient fetch or decode errors preserve the last valid frame.
- **Image fallback (`camera.<name>_map`)**: when vector map data is unavailable, displays the integration's rendered PNG and solves an affine transform from `calibration_points` so room taps, zone bounds, spot points, and go-to coordinates still convert accurately to robot millimetres.

### Performance & Rendering
The main card (in its `hass` setter) and the tile features (in `shouldUpdate`) filter `hass` updates, re-rendering only when one of the robot's entities, the entity/device registry, the active language, or the theme actually changes. Custom element registration defers until `<home-assistant>` (or `<hc-main>` for Cast) is defined to stay compatible with Home Assistant's custom element registry polyfill.

### Services Used
The card invokes only standard, documented Home Assistant and `dreame_vacuum` services:

| Domain | Services |
| :--- | :--- |
| `vacuum` | `start`, `pause`, `stop`, `return_to_base`, `locate` |
| Standard controls | `select.select_option`, `switch.turn_on`, `switch.turn_off`, `number.set_value`, `button.press`, `time.set_value` |
| `dreame_vacuum` | `vacuum_clean_segment`, `vacuum_clean_zone`, `vacuum_clean_spot`, `vacuum_goto`, `vacuum_start_shortcut`, `vacuum_remote_control_move_step` |

## Troubleshooting & Bug Reports

If something in the card behaves unexpectedly, open the card's **Settings** sheet, scroll to **About**, and press **Download** (or **Copy**) next to *Debug info for a bug report*. Then open the [bug report form](https://github.com/fabioscarparo/dreame-vacuum-card/issues/new?template=bug_report.yml) and attach the file: the form also asks for the robot model and firmware, the dreame-vacuum version and the card configuration.

The exported JSON captures card, Home Assistant, and integration versions, viewport info, card configuration, discovered entities, and map decode state. Sensitive data (URL tokens, IP and MAC addresses, emails, serial numbers, SSIDs, passwords, and account/cloud fields) is **redacted locally in your browser** before anything leaves your device. Room names and their positions on the map stay, because they are needed to debug the map: look the file over before you attach it.

> [!NOTE]
> Issues that also occur outside the card (such as missing entities, inaccurate sensor states, or services failing from *Developer tools → Actions*) belong to the underlying integration and should be reported at [Tasshack/dreame-vacuum](https://github.com/Tasshack/dreame-vacuum/issues).

## Development

Built with TypeScript, Lit 3, and esbuild into a single self-contained ESM bundle (`dist/dreame-vacuum-card.js`).

```bash
npm install
npm run build    # Production bundle -> dist/dreame-vacuum-card.js
npm run check    # Typecheck (tsc), unit tests (node --test), and production build
```

### Architecture

| File | Responsibility |
| :--- | :--- |
| `src/index.ts` | Deferred custom element registration, card picker entry, and tile feature registration. |
| `src/card.ts` | Main `<dreame-card>` component: header, alerts, status chips, map container, modes, quick settings, actions, menu, dialogs, and optimistic state. |
| `src/sheets.ts` | Sheet layouts (`Cleaning`, `Rooms`, `Station`, `Maintenance`, `Settings`, `History`, `Remote`) and grouped `translation_key` definitions. |
| `src/consumables.ts` | Consumables shown as tiles, and the names of the parts in the integration's maintenance notice. |
| `src/controls.ts` | Reusable native-styled entity rows (`select`, `switch`, `number`, `button`, `time`, `sensor`). |
| `src/entities.ts` | Device-scoped entity discovery via `domain.translation_key` and room entity resolution. |
| `src/map/model.ts` | PNG `zTXt` (`ValetudoMap`) decoding, affine image calibration, and coordinate projection. |
| `src/map/viewport.ts` | Pan, zoom, rotation, and viewport clamping math. |
| `src/map/map-view.ts` | `<dreame-card-map>` interactive SVG renderer, HTML overlays, and pointer/keyboard gestures. |
| `src/map/loader.ts` | Serialized, throttled map fetcher with last-good-frame retention. |
| `src/popover.ts` | Popover API option menus and obstacle detail panels. |
| `src/remote.ts` | Serialized hold-to-drive remote-control controller preventing overlapping or dropped stop commands. |
| `src/scroll.ts` | Horizontal chip strips with edge fades, drag-scroll, and wheel-to-horizontal support; page scroll lock while a sheet is open. |
| `src/features.ts` | Tile card features (`rooms`, `setting`, `station`) and the editors of the setting and station features. |
| `src/editor.ts` | Visual card editor built on Home Assistant's `<ha-form>`. |
| `src/debug.ts`, `src/redact.ts` | Diagnostic snapshot builder and client-side PII/secret redaction. |
| `src/localize.ts` | English, Italian, German, French, Spanish, and Dutch UI strings. |
| `src/styles.ts`, `src/types.ts` | Shared Lit stylesheets and local Home Assistant / geometry type definitions. |

*All preview graphics in `images/` depict an anonymous robot in a synthetic floor plan, never a real home. Released under the MIT License. Not affiliated with Dreame or the `dreame-vacuum` integration.*
