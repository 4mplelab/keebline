# ZMK keycode constants

`keycodes.json` contains numeric constants generated from the ZMK headers, copyright ZMK Contributors, MIT license (see `vendor/zmk-keycodes-LICENSE`). Source: https://github.com/cormoran/zmk at e5c9b6915b56801193e359dd9bad4a167ce0d1b8, `app/include/dt-bindings/zmk/{keys,pointing,outputs,ext_power}.h` and their included HID definitions.

The table is used only when a user imports an explicit keymap-drawer display configuration. It does not enable automatic punctuation substitution. `&msc SCRL_*` / `&mmv MOVE_*` rules match direction, since the firmware can configure a different movement magnitude.

To regenerate from a trusted ZMK checkout:

```sh
python3 scripts/generate-zmk-keycodes.py --zmk /path/to/zmk --zephyr /path/to/zephyr
```
