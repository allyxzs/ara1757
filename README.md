# ARA 1757 — Ski and Snowboard Planner

[English](README.md) · [Português](README.pt-BR.md) · [Español](README.es.md)

![demo](assets/demo.gif)

<img src="assets/logo.svg" width="96" alt="ARA 1757 logo">

> Snow, wind and lifts turned into a day of runs.

## What it does

Plans a ski or snowboard day by level (1–5), hours on snow, fresh snow and wind. A fictional resort of 14 runs carries difficulty, vertical, length, lift time, exposure and grooming; the planner never sends you more than one difficulty step up, removes exposed lifts in wind-hold conditions, favours powder for advanced riders and groomed snow for beginners, then fills the day (minus a warm break) with lift-plus-descent cycles and reports runs, vertical, distance and lift time. The hero draws the day as piste-map slopes.

![print](assets/print.png)

![grafico](assets/grafico.svg)

## Demo (offline, deterministic)

```console
$ ./bin/ara1757 demo
ARA 1757 Ski and Snowboard Planner | runs=14 | vertical=6380 m | distance=44.1 km | lift_time=151 min
 1. run_powder_bowl              560 m · 3.4 km
 2. run_tree_line                460 m · 2.9 km
 3. run_mogul_field              340 m · 1.9 km
 4. run_couloir                  640 m · 2.6 km
 5. run_summit_link              700 m · 5.6 km
 6. run_icefall_edge             580 m · 3.0 km
 7. run_glacier_view             520 m · 4.2 km
 8. run_cruiser                  480 m · 5.0 km
 9. run_pine_ridge               420 m · 3.1 km
10. run_sunny_bowl               380 m · 2.4 km
11. run_wind_shelter             300 m · 2.2 km
12. run_forest_road              260 m · 2.8 km
13. run_meadow                   180 m · 1.6 km
14. run_powder_bowl              560 m · 3.4 km
note: note_helmet
note: note_patrol
```

## Run it

```console
./bin/ara1757 serve        # http://127.0.0.1:17570
./bin/ara1757 plan exemplo/snow.json
./bin/ara1757 grafico assets/grafico.svg
make check
```

Local only: the server binds to `127.0.0.1:17570`. No network calls, no telemetry, no dependencies — Node/TypeScript standard library only. The web UI is fully trilingual (EN/PT/ES selector, preference saved in your browser, English by default).

## API

`GET /api/health` → `{"ok":true,"agente":"ara1757","porta":17570}` · `GET /api/demo` · `POST /api/plan` with the example JSON.

## Tests

`make check` runs the test suite (including trilingual UI/README coverage), regenerates the chart and diffs it byte-for-byte, and runs the demo plus the main command on the bundled example.

## Privacy

Everything runs on your machine. Your data never leaves `127.0.0.1`; the only stored preference is the UI language in localStorage.

## Honest limits

The resort is fictional and conditions are the numbers you type — no forecast, no avalanche bulletin, no patrol data. Always follow official bulletins, signage and ski patrol, wear a helmet, and never duck ropes. This is a planning aid, not medical or safety advice.

## License

MIT © 2026 allyxzs. See [LICENSE](LICENSE).
