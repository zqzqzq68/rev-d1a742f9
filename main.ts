import { readdirSync, readFileSync, writeFileSync } from "node:fs";

const name = readdirSync("/input")[0];
const text = readFileSync("/input/" + name, "utf8");
const lines = text ? text.replace(/\n$/, "").split("\n") : [];
const answer = lines
  .map((line) => [...line].reverse().join(""))
  .join("\n");
writeFileSync(
  "/output/" + name.slice(0, -3) + ".out",
  lines.length ? answer + "\n" : "",
);
