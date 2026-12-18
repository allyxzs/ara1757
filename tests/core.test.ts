import { test } from "node:test";
import assert from "node:assert/strict";
import { analyze, demoInput, extremeInput } from "../src/core.ts";
import { graficoSvg } from "../src/grafico.ts";
import { createAppServer } from "../src/servidor.ts";

test("demo is deterministic and well-shaped", () => {
  const a = analyze(demoInput());
  const b = analyze(demoInput());
  assert.deepEqual(a, b);
  assert.equal(a.metrics.length, 4);
  assert.ok(a.rows.length > 0);
  assert.equal(a.hero.values.length, a.rows.length);
  assert.ok(a.notes.length > 0);
});

test("extreme input is clamped", () => {
  const r = analyze(extremeInput());
  assert.ok(r.rows.length > 0);
  assert.ok(r.hero.values.every((v) => v >= 0));
});

test("grafico is deterministic and carries the palette", () => {
  assert.equal(graficoSvg(), graficoSvg());
  assert.ok(graficoSvg().includes("#f87171"));
});

test("server health, demo and post", async () => {
  const server = createAppServer();
  await new Promise<void>((resolve) => server.listen(0, "127.0.0.1", resolve));
  try {
    const addr = server.address() as { port: number };
    const base = `http://127.0.0.1:${addr.port}`;
    const health = await (await fetch(`${base}/api/health`)).json() as { agente: string; porta: number };
    assert.equal(health.agente, "ara1757");
    assert.equal(health.porta, 17570);
    const demo = await (await fetch(`${base}/api/demo`)).json() as { metrics: unknown[] };
    assert.equal(demo.metrics.length, 4);
    const posted = await (await fetch(`${base}/api/plan`, {
      method: "POST", headers: { "content-type": "application/json" },
      body: JSON.stringify({"level": 3, "hours": 5, "fresh_snow_cm": 18, "wind_kmh": 25}),
    })).json() as { rows: unknown[] };
    assert.ok(posted.rows.length > 0);
  } finally {
    server.close();
  }
});

test("wind hold removes exposed runs and level caps difficulty", () => {
  const storm = analyze({ level: 5, hours: 6, fresh_snow_cm: 5, wind_kmh: 80 });
  assert.ok(storm.notes.includes("note_wind_hold"));
  assert.ok(!storm.rows.some((r) => r.k === "run_north_face"));
  const beginner = analyze({ level: 1, hours: 4, fresh_snow_cm: 30, wind_kmh: 5 });
  assert.ok(!beginner.rows.some((r) => ["run_couloir", "run_north_face"].includes(r.k)));
});

