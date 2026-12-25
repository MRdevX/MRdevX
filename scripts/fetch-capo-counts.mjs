import { writeFileSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";

const target = join(dirname(fileURLToPath(import.meta.url)), "data/capo.json");
const headers = { "user-agent": "profile-readme", accept: "application/vnd.github+json" };
if (process.env.GITHUB_TOKEN) {
  headers.authorization = `Bearer ${process.env.GITHUB_TOKEN}`;
}

async function list(path) {
  const response = await fetch(`https://api.github.com/repos/MRdevX/capo/contents/${path}`, { headers });
  if (!response.ok) {
    throw new Error(`capo ${path} answered ${response.status}`);
  }
  return response.json();
}

const skills = (await list("skills")).filter((entry) => entry.type === "dir").length;
const agents = (await list("agents")).filter((entry) => entry.name.endsWith(".md")).length;
if (skills === 0 || agents === 0) {
  throw new Error(`capo counts look wrong: ${skills} skills, ${agents} agents`);
}
writeFileSync(target, `${JSON.stringify({ skills, agents })}\n`);
console.log(`${skills} skills, ${agents} agents`);
