import { mkdirSync, writeFileSync } from "node:fs";

const line =
  "A Friday deploy is a piñata in a library: one brave swing, then everyone acts like the screaming was scheduled.";

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", line + "\n", "utf8");
