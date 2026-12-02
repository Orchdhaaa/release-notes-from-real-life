import { mkdirSync, writeFileSync } from "node:fs";

const ENTRY =
  "v2.4.1 - Fixed: the snooze button no longer grants a full REM cycle; the 07:00 alarm now rings once, and the user is filed under Known Issues.";

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(`${outDir}/entry.txt`, ENTRY, "utf8");
