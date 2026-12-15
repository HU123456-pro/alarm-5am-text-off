// A smug appliance texts its owner at dawn.
import { mkdirSync, writeFileSync } from "node:fs";

const entry = "5:00 a.m. I have seen your calendar, and honestly, one of us had to be the adult.";

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", entry + "\n", "utf8");
console.log(entry);
