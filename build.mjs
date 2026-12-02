import { cpSync, existsSync, mkdirSync, rmSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";

const root = dirname(fileURLToPath(import.meta.url));
const dist = join(root, "dist");

const online = [
  "index.html",
  "projet.html",
  "projets.html",
  "favicon.ico",
  "assets",
  "adopt-app",
  "mockup-creator",
  "myhouzly-app",
  "pinday-app",
  "vaudsentiers-app",
];

const missing = online.filter((name) => !existsSync(join(root, name)));
if (missing.length) {
  console.error("Fichiers manquants : " + missing.join(", "));
  process.exit(1);
}

rmSync(dist, { recursive: true, force: true, maxRetries: 5, retryDelay: 200 });
mkdirSync(dist, { recursive: true });
for (const name of online) cpSync(join(root, name), join(dist, name), { recursive: true });

console.log("Terminé. Envoie le contenu du dossier dist dans public_html sur Virtualmin.");
