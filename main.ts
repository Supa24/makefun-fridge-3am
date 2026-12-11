// One Image: The Fridge at 3 A.M. — make.fun entry.
// Copies the bundled 1024x1024 PNG (inside of a fridge at 3 a.m., the food
// living its secret night life) to /output/entry.png.
import { copyFileSync, mkdirSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";

const here = dirname(fileURLToPath(import.meta.url));

mkdirSync("/output", { recursive: true });
copyFileSync(join(here, "fridge.png"), "/output/entry.png");
