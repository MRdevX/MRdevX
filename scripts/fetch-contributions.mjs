import { writeFileSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";

const USER = "MRdevX";
const target = join(dirname(fileURLToPath(import.meta.url)), "data/contributions.json");

const response = await fetch(`https://github.com/users/${USER}/contributions`, {
  headers: { "user-agent": "profile-readme-skyline" },
});
if (!response.ok) {
  throw new Error(`contributions page answered ${response.status}`);
}
const html = await response.text();

const dateById = new Map();
for (const [, date, id] of html.matchAll(/data-date="(\d{4}-\d{2}-\d{2})"[^>]*?id="(contribution-day-component-[\d-]+)"/g)) {
  dateById.set(id, date);
}
const days = [];
for (const [, id, tip] of html.matchAll(/<tool-tip[^>]*?for="(contribution-day-component-[\d-]+)"[^>]*>([^<]*)/g)) {
  const date = dateById.get(id);
  if (date) {
    days.push({ date, count: Number.parseInt(tip.trim(), 10) || 0 });
  }
}
if (days.length < 360) {
  throw new Error(`expected a year of days, parsed ${days.length}`);
}
days.sort((a, b) => a.date.localeCompare(b.date));
writeFileSync(target, `${JSON.stringify(days)}\n`);
console.log(`${days.length} days, ${days.reduce((sum, day) => sum + day.count, 0)} contributions`);
