# Changelog

Every release of Dreame Card, newest first. Each one is also published as a [GitHub release](https://github.com/fabioscarparo/dreame-vacuum-card/releases) with the bundle attached.

## [0.1.13] - 2026-12-26

### Features
- **Dutch**: the card is now available in Dutch. Thanks to @stego020472 (#3).

### Fixes
- **Zone hint**: in Italian, German, French, and Spanish the hint shown while editing a zone was cut off on phones. It is now shorter.

## [0.1.12] - 2026-12-24

### Features
- **Wide layout**: on landscape tablets and wide dashboards (900 px and above), the entire card fits on one screen. Header, status, and menu share the top row, the map spans the full width, modes sit alongside the action buttons, and quick settings line up in one row instead of pushing the start button below the fold. Phones and standard columns keep the vertical layout.
- **Full-screen panel view**: when used as the only card in a panel view on wide screens, the card fills the available height and gives the map the remaining space, even when kiosk mode hides Home Assistant's header.

### Fixes
- **Map after resize**: when the card changed size, such as rotating a tablet, the map could remain clipped at the top. It now refits automatically unless you are zoomed in.
- **Double tap on the map**: double-tapping zoomed in, but also registered as two room taps. In "Whole home" mode this left the card in "Rooms" with nothing selected and Start disabled. Double-tapping now only zooms, leaving the mode, room selection, and point untouched.
- **Page scroll behind a sheet**: scrolling with the wheel over a sheet's header or backdrop could scroll the dashboard behind it. The page now stays locked like Home Assistant's own dialogs, and any open sheet closes when the card leaves the page.
- **Detected carpets**: the map previously showed only manually added carpets. It now also displays carpets detected by the robot, excluding those marked as ignored.

## [0.1.11] - 2026-12-22

### Features
- **Water volume**: robots without a self-wash base, such as the D9 Max, now have their water volume in the quick settings, the Cleaning sheet, the room settings and the setting tile feature. Thanks to @grkpi (#2).

## [0.1.10] - 2026-12-22

### Fixes
- **Remote control stop**: letting go of an arrow while the last move was still being sent could drop the stop command, a regression of 0.1.9. The stop now always follows the last move.
- **Zone being moved**: putting a second finger on the map while moving or resizing a zone left it drawn in the new place while the robot got the old one. The zone now goes back to where it was.
- **Untranslated states**: when Home Assistant loaded its translations after the card, states could stay as raw values, such as `charging_completed`, until the robot changed. The card and the tile features now redraw as soon as the translations arrive.
- **Maps in the cleaning history**: two cleanings started in the same minute, or a skipped row, shifted the maps of the ones after them. Each cleaning now shows its own map.
- **Switching robot in the editor**: the map of the previous robot stayed on the card when the new one could not be downloaded.
- **Obstacle panel**: opening a sheet with the panel of an obstacle open made the panel appear again when the sheet was closed.

### Performance
- The map is no longer downloaded twice when Home Assistant updates the card during the download.
- A card hidden by a visibility condition no longer downloads the map.

## [0.1.9] - 2026-12-21

### Fixes
- **Duplicate entity resolution**: when a robot had both a live entity and an orphaned `restored` copy for the same key, the restored one could win over the live entity. Live entities now always take priority.
- **Remote control ordering**: move steps are now serialised one at a time, so a slow response cannot arrive after the stop command when you let go.
- **Switching robot in the editor**: changing `device_id` or `entity` now clears selections, timers, cached images and open panels from the previous robot.
- **Popover repositioning**: tapping a second obstacle or option pill while a popover is already open now moves the panel to the new anchor instead of keeping the old position.
- **Cleaning history and inputs**: invalid or empty cleaning history rows are skipped, numeric controls clamp out-of-range attributes safely, and clearing a time field restores the previous value instead of sending an empty time.
- **Touch hover states and disconnect cleanup**: hover highlights apply only on pointer devices with hover support, and disconnecting the card cancels pending timers, map fetches and active map gestures cleanly.

## [0.1.8] - 2026-12-17

### Fixes
- **Settings from dreame-vacuum 2.0.4**: the new obstacle crossing, stain recognition, voice and power saving settings showed up under *Other*. They now sit in the *Obstacles and AI*, *Voice and lights* and *Charging* groups, next to the settings they replace on newer robots.

### Documentation
- The bug report form says that *Current map data* is a camera entity, not a switch, to enable in Home Assistant's entity settings.

## [0.1.7] - 2026-12-11

### Fixes
- **Integration version in the debug info**: the version of the dreame-vacuum integration could be read from the update entity of this card, or of another repository with "dreame vacuum" in its name. It now comes only from the integration's own update entity.

### Documentation
- Dreame Vacuum Card is in the default HACS catalog, which is the Marketplace since Home Assistant 2026.11. The installation steps no longer ask to add a custom repository, and the bug report form points to the Marketplace.

## [0.1.6] - 2026-12-09

### Fixes
- **Maintenance notice names**: parts due for care showed the integration's internal keys, such as `sensor` or `water_outlet_filter`, and on the card each one appeared twice. They now use the same names as the maintenance tiles, each part once with its remaining life.
- **Maintenance sheet spacing**: the notice at the top of the sheet no longer touches the tabs, and it lists only the parts that have no tile.

### Documentation
- Add a preview of the floor switcher to the README.

## [0.1.5] - 2026-12-08

### Features
- **Floor switcher**: on robots with multi-floor maps, a chip over the map shows the current floor and lists the others, so the floor no longer has to be changed from the Settings sheet. It is locked during a run.
- **Floor on the tile**: the *Dreame Card setting* tile feature can show `selected_map`, to change floor from a Tile card.

### Fixes
- **Selections across floors**: picked rooms, zones and points are cleared when the robot changes floor, from the card or by itself. Room numbers repeat on every floor, so a pick made on one floor could clean rooms of another.

### Documentation
- Describe the floor switcher and the new tile setting in the README.

## [0.1.4] - 2026-12-04

### Features
- **Choose the station buttons on the tile**: the *Dreame Card station* tile feature now has a visual editor. It lists the station buttons your robot has, such as base station cleaning and self-repair, and shows the ones you check. With none checked it shows the first four, as before.

### Documentation
- List the valid `actions` keys of the station feature in the README.
- Add this changelog.

## [0.1.3] - 2026-12-02

### Features
- **German, French and Spanish**: the card's own strings (modes, actions, sheets, maintenance, editor) are now translated, using the same terms as the `dreame-vacuum` integration's translations. Regional variants such as `de-CH` or `fr-CA` use their base language; other languages still fall back to English. Corrections from native speakers are welcome.

### Fixes
- **Part names in German**: the reset confirmation keeps nouns capitalized, and the reset button's screen-reader label is a complete translated phrase instead of a word order built in code.

### Maintenance
- Map loader tests wait for finished downloads instead of a fixed time, so they no longer fail on busy CI runners.

### Documentation
- Add previews of the remaining sheets and card states to the README, and list the new languages.

## [0.1.2] - 2026-12-02

### Fixes
- **Avoid collision with Tasshack/dreame-vacuum v2.0+ embedded card**: rename custom elements from `dreame-vacuum-card` to `dreame-card` (Card Picker name: **Dreame Card**), along with `dreame-card-editor`, `dreame-card-map`, and the tile features (`custom:dreame-card-rooms-feature`, `custom:dreame-card-setting-feature`, `custom:dreame-card-station-feature`).

### Migration
- Update existing YAML cards from `type: custom:dreame-vacuum-card` to `type: custom:dreame-card` (and tile features from `custom:dreame-vacuum-*-feature` to `custom:dreame-card-*-feature`).
- The repository name and bundle filename (`dreame-vacuum-card.js`) are unchanged, so HACS updates in place.

## [0.1.1] - 2026-12-02

### Fixes
- **Cleaning path freezing mid-run**: filter empty and single-point `path` segments emitted by `dreame-vacuum` (e.g. across room, carpet, or mop-wash transitions) so invalid SVG `ML` commands no longer abort rendering of subsequent path segments, and deduplicate repeated consecutive vertices.
- **Map loader stalls**: add a 15 s request timeout (`AbortController`), `cache: "no-store"`, error retry backoff without locking on failed URLs, and proper resume when reconnecting the card or returning to the tab.
- **Live path reliability**: track `camera.*_map` `frame_id` alongside `entity_picture` for same-second updates, and keep the active cleaning path on same-floor frames where `dreame-vacuum` omits `path` entities while path length is unchanged.

### Documentation
- Add card icon, light/dark header wordmark, and status badges to the README.

## [0.1.0] - 2026-12-02

First release of **Dreame Vacuum Card**, a native-style Home Assistant dashboard card for Dreame robot vacuums using the [Tasshack/dreame-vacuum](https://github.com/Tasshack/dreame-vacuum) integration.

### Highlights
- **Interactive vector map**: client-side SVG rendering from `camera.<name>_map_data` with rooms, labels, walls, no-go/no-mop zones, virtual walls, live path, furniture, carpets, clickable obstacle photos, pan/zoom up to 8×, and live cleaning order strip. Automatic fallback to `camera.<name>_map` with calibration points.
- **Cleaning modes & quick settings**: whole home, ordered room selection, up to 5 movable/resizable zones, spot, and go-to (1 to 3 passes), plus context-aware quick settings and hold-to-drive remote control.
- **Control sheets**: Cleaning (with shortcuts), Rooms (with per-room overrides), Station, Maintenance (consumables with resets), Settings (with automatic Other/Diagnostics fallback and redacted debug export), and History.
- **Tile card features**: `dreame-vacuum-rooms-feature`, `dreame-vacuum-setting-feature`, and `dreame-vacuum-station-feature` for compact dashboards.
- **Native Home Assistant experience**: automatic entity discovery by `domain.translation_key`, `<ha-form>` visual editor, light/dark and custom themes, English and Italian UI, keyboard and screen-reader support.

### Requirements
- Home Assistant 2025.1 or newer
- `Tasshack/dreame-vacuum` integration
- Enable `camera.<name>_map_data` (*Current map data*) for the interactive vector map

[0.1.13]: https://github.com/fabioscarparo/dreame-vacuum-card/releases/tag/v0.1.13
[0.1.12]: https://github.com/fabioscarparo/dreame-vacuum-card/releases/tag/v0.1.12
[0.1.11]: https://github.com/fabioscarparo/dreame-vacuum-card/releases/tag/v0.1.11
[0.1.10]: https://github.com/fabioscarparo/dreame-vacuum-card/releases/tag/v0.1.10
[0.1.9]: https://github.com/fabioscarparo/dreame-vacuum-card/releases/tag/v0.1.9
[0.1.8]: https://github.com/fabioscarparo/dreame-vacuum-card/releases/tag/v0.1.8
[0.1.7]: https://github.com/fabioscarparo/dreame-vacuum-card/releases/tag/v0.1.7
[0.1.6]: https://github.com/fabioscarparo/dreame-vacuum-card/releases/tag/v0.1.6
[0.1.5]: https://github.com/fabioscarparo/dreame-vacuum-card/releases/tag/v0.1.5
[0.1.4]: https://github.com/fabioscarparo/dreame-vacuum-card/releases/tag/v0.1.4
[0.1.3]: https://github.com/fabioscarparo/dreame-vacuum-card/releases/tag/v0.1.3
[0.1.2]: https://github.com/fabioscarparo/dreame-vacuum-card/releases/tag/v0.1.2
[0.1.1]: https://github.com/fabioscarparo/dreame-vacuum-card/releases/tag/v0.1.1
[0.1.0]: https://github.com/fabioscarparo/dreame-vacuum-card/releases/tag/v0.1.0
