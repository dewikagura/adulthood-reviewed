import { mkdirSync, writeFileSync } from "node:fs";

// One line below: a one-star review of a paycheck that barely survives the weekend.
const ENTRY =
  "One star: my paycheck arrives Friday, rent takes it Monday, and nobody even says thank you.";

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", ENTRY, "utf8");
