// Ski & snowboard planner core: run selection by level, fresh snow and wind,
// with lift/descent timing, vertical and distance totals. Zero dependencies.
export interface Input {
  level: number;
  hours: number;
  fresh_snow_cm: number;
  wind_kmh: number;
}
export interface KV { k: string; v: string }
export interface Report {
  metrics: KV[];
  rows: KV[];
  notes: string[];
  hero: { values: number[]; labels: string[] };
}

interface Run {
  key: string;
  diff: number; // 1 green .. 5 double black
  vertical: number; // metres
  lengthKm: number;
  liftMin: number;
  exposed: boolean;
  groomed: boolean;
}

const RUNS: Run[] = [
  { key: "run_meadow", diff: 1, vertical: 180, lengthKm: 1.6, liftMin: 6, exposed: false, groomed: true },
  { key: "run_forest_road", diff: 1, vertical: 260, lengthKm: 2.8, liftMin: 8, exposed: false, groomed: true },
  { key: "run_sunny_bowl", diff: 2, vertical: 380, lengthKm: 2.4, liftMin: 9, exposed: true, groomed: true },
  { key: "run_pine_ridge", diff: 2, vertical: 420, lengthKm: 3.1, liftMin: 10, exposed: false, groomed: true },
  { key: "run_glacier_view", diff: 2, vertical: 520, lengthKm: 4.2, liftMin: 12, exposed: true, groomed: true },
  { key: "run_mogul_field", diff: 3, vertical: 340, lengthKm: 1.9, liftMin: 8, exposed: false, groomed: false },
  { key: "run_powder_bowl", diff: 3, vertical: 560, lengthKm: 3.4, liftMin: 13, exposed: true, groomed: false },
  { key: "run_tree_line", diff: 3, vertical: 460, lengthKm: 2.9, liftMin: 11, exposed: false, groomed: false },
  { key: "run_couloir", diff: 4, vertical: 640, lengthKm: 2.6, liftMin: 14, exposed: true, groomed: false },
  { key: "run_icefall_edge", diff: 4, vertical: 580, lengthKm: 3.0, liftMin: 12, exposed: true, groomed: true },
  { key: "run_north_face", diff: 5, vertical: 820, lengthKm: 3.8, liftMin: 16, exposed: true, groomed: false },
  { key: "run_wind_shelter", diff: 2, vertical: 300, lengthKm: 2.2, liftMin: 7, exposed: false, groomed: true },
  { key: "run_cruiser", diff: 2, vertical: 480, lengthKm: 5.0, liftMin: 13, exposed: false, groomed: true },
  { key: "run_summit_link", diff: 3, vertical: 700, lengthKm: 5.6, liftMin: 15, exposed: true, groomed: true },
];

const clamp = (v: number, lo: number, hi: number) =>
  Math.min(hi, Math.max(lo, Number.isFinite(v) ? v : lo));

export function demoInput(): Input {
  return { level: 3, hours: 5, fresh_snow_cm: 18, wind_kmh: 25 };
}
export function extremeInput(): Input {
  return { level: 99, hours: 99, fresh_snow_cm: 999, wind_kmh: 999 };
}

export function analyze(raw: Input): Report {
  const input = (raw ?? {}) as Partial<Input>;
  const level = Math.round(clamp(Number(input.level ?? 2), 1, 5));
  const hours = clamp(Number(input.hours ?? 4), 1, 8);
  const snow = clamp(Number(input.fresh_snow_cm ?? 0), 0, 80);
  const wind = clamp(Number(input.wind_kmh ?? 0), 0, 100);

  const eligible = RUNS.filter((r) => {
    if (r.diff > level + 1) return false; // one step up at most
    if (level <= 2 && r.diff >= 4) return false;
    if (wind > 55 && r.exposed) return false; // exposed lifts on wind hold
    return true;
  }).map((r) => {
    let score = 30 - Math.abs(r.diff - level) * 9 + r.vertical / 60;
    if (snow >= 15) score += r.groomed ? (level <= 2 ? 10 : -4) : level >= 3 ? 14 : -12;
    if (wind > 35) score += r.exposed ? -16 : 10;
    return { r, score };
  }).sort((a, b) => b.score - a.score || a.r.key.localeCompare(b.r.key));

  const speedKmh = 9 + level * 5; // average descent speed incl. stops
  let budget = Math.round(hours * 60) - 30; // one warm break
  const plan: Run[] = [];
  const repeats = new Map<string, number>();
  let progressed = true;
  while (progressed && plan.length < 24) {
    progressed = false;
    for (const { r } of eligible) {
      const cycle = r.liftMin + (r.lengthKm / speedKmh) * 60;
      if ((repeats.get(r.key) ?? 0) >= 3 || cycle > budget) continue;
      plan.push(r);
      repeats.set(r.key, (repeats.get(r.key) ?? 0) + 1);
      budget -= cycle;
      progressed = true;
      if (plan.length >= 24) break;
    }
  }
  if (plan.length === 0 && eligible.length > 0) plan.push(eligible[0].r);

  const vertical = plan.reduce((s, r) => s + r.vertical, 0);
  const distance = plan.reduce((s, r) => s + r.lengthKm, 0);
  const lift = plan.reduce((s, r) => s + r.liftMin, 0);
  const notes = ["note_helmet", "note_patrol"];
  if (wind > 55) notes.push("note_wind_hold");
  else if (wind > 35) notes.push("note_wind");
  if (snow >= 25) notes.push("note_avalanche");
  if (level <= 2) notes.push("note_lesson");

  return {
    metrics: [
      { k: "runs", v: String(plan.length) },
      { k: "vertical", v: `${vertical} m` },
      { k: "distance", v: `${distance.toFixed(1)} km` },
      { k: "lift_time", v: `${lift} min` },
    ],
    rows: plan.map((r) => ({ k: r.key, v: `${r.vertical} m · ${r.lengthKm.toFixed(1)} km` })),
    notes,
    hero: { values: plan.map((r) => r.vertical), labels: plan.map((r) => r.key) },
  };
}
