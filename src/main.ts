// CLI: demo | plan <file.json> | grafico [out.svg] | serve | --version
import { readFileSync, writeFileSync } from "node:fs";
import { pathToFileURL } from "node:url";
import { analyze, demoInput } from "./core.ts";
import type { Report } from "./core.ts";
import { graficoSvg } from "./grafico.ts";
import { serve, VERSION } from "./servidor.ts";

function printReport(r: Report): void {
  console.log(`ARA 1757 Ski and Snowboard Planner | ` + r.metrics.map((m) => `${m.k}=${m.v}`).join(" | "));
  r.rows.forEach((row, i) => console.log(`${String(i + 1).padStart(2)}. ${row.k.padEnd(28)} ${row.v}`));
  r.notes.forEach((note) => console.log(`note: ${note}`));
}

export function main(argv: string[]): number {
  const [cmd, arg] = argv;
  try {
    if (cmd === "--version" || cmd === "version") console.log(`ara1757 ${VERSION}`);
    else if (cmd === "demo") printReport(analyze(demoInput()));
    else if (cmd === "plan") {
      if (!arg) throw new Error("usage: ara1757 plan <file.json>");
      printReport(analyze(JSON.parse(readFileSync(arg, "utf-8"))));
    } else if (cmd === "grafico") {
      const svg = graficoSvg();
      if (arg) { writeFileSync(arg, svg); console.log(`wrote ${arg}`); }
      else process.stdout.write(svg);
    } else if (cmd === "serve") serve();
    else {
      console.error("usage: ara1757 <demo|plan <file.json>|grafico [out.svg]|serve|--version>");
      return 2;
    }
    return 0;
  } catch (e) {
    console.error(`error: ${e instanceof Error ? e.message : String(e)}`);
    return 1;
  }
}

if (process.argv[1] && import.meta.url === pathToFileURL(process.argv[1]).href) {
  process.exitCode = main(process.argv.slice(2));
}
