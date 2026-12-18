// Deterministic chart of the demo plan (piste map slopes).
import { analyze, demoInput } from "./core.ts";

export function graficoSvg(): string {
  const r = analyze(demoInput());
  const vals = r.hero.values;
  const mx = Math.max(...vals, 1);
  const sub = r.metrics.map((m) => `${m.k} ${m.v}`).join(" · ");
  let s = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 760 420"><rect width="760" height="420" rx="24" fill="#150a0a"/>` +
    `<text x="36" y="52" font-family="sans-serif" font-size="26" font-weight="700" fill="#fff5f5">ARA 1757 — Ski and Snowboard Planner</text>` +
    `<text x="36" y="90" font-family="sans-serif" font-size="16" fill="#e0b3ab">${sub}</text>`;
  // Piste slopes: one descending line per planned run, length ~ vertical.
  vals.forEach((v, i) => {
    const x = 70 + i * (620 / Math.max(1, vals.length - 1));
    const drop = 60 + 170 * (v / mx);
    s += `<path d="M${x.toFixed(0)} 130 Q ${(x + 26).toFixed(0)} ${(130 + drop * 0.55).toFixed(0)} ${(x + 8).toFixed(0)} ${(130 + drop).toFixed(0)}" fill="none" stroke="#f87171" stroke-width="5" stroke-linecap="round" opacity="${0.45 + 0.55 * (i + 1) / vals.length}"/>`;
    s += `<circle cx="${x.toFixed(0)}" cy="130" r="7" fill="#fff5f5"/>`;
    s += `<text x="${(x + 8).toFixed(0)}" y="${(152 + drop).toFixed(0)}" font-family="sans-serif" font-size="13" fill="#e0b3ab" text-anchor="middle">${v}m</text>`;
  });
  s += `<text x="36" y="392" font-family="sans-serif" font-size="15" fill="#e0b3ab">line drop = vertical metres per run · check the official bulletin</text></svg>\n`;
  return s;
}
