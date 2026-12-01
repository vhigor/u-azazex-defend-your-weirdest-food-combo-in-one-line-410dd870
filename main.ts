import { mkdirSync, writeFileSync } from "node:fs";

const line = "Miso in hot chocolate works: its salty depth darkens the cocoa, like dessert in a leather jacket.";

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", line + "\n", "utf8");
