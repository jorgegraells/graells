// Decide si Vercel debe saltarse el despliegue de un commit (vercel.json → ignoreCommand).
// Salida 0 = no desplegar; salida 1 = desplegar. Ante cualquier duda, despliega.
//
// Se salta cuando el cambio no altera nada de la web pública:
//  - solo toca docs/ o scripts/, o
//  - solo toca artículos que son borrador antes y después (el panel /admin los
//    lee de GitHub, no del despliegue, así que no necesitan build).
import { execFileSync } from "node:child_process";

const ARTICLES = "src/content/articles/";
const git = (...args) => execFileSync("git", args, { encoding: "utf8", stdio: ["ignore", "pipe", "ignore"] });
const build = (why) => {
  console.log(`Desplegar: ${why}`);
  process.exit(1);
};

/** El JSON del artículo en esa revisión, o null si allí no existe. */
function articleAt(rev, file) {
  let raw;
  try {
    raw = git("show", `${rev}:${file}`);
  } catch {
    return null;
  }
  return JSON.parse(raw);
}

try {
  // Desde el último despliegue correcto si Vercel lo da y está en el clon (que es
  // superficial); si no, desde el commit anterior.
  let base = process.env.VERCEL_GIT_PREVIOUS_SHA || "";
  try {
    if (base) git("cat-file", "-e", `${base}^{commit}`);
  } catch {
    base = "";
  }
  if (!base) {
    git("cat-file", "-e", "HEAD^");
    base = "HEAD^";
  }

  const files = git("diff", "--name-only", base, "HEAD").split("\n").filter(Boolean);
  if (files.length === 0) build("sin lista de cambios");

  for (const file of files) {
    if (file.startsWith("docs/") || file.startsWith("scripts/")) continue;
    if (!file.startsWith(ARTICLES) || !file.endsWith(".json")) build(`cambia ${file}`);
    const before = articleAt(base, file);
    const after = articleAt("HEAD", file);
    if ((before && before.draft !== true) || (after && after.draft !== true)) build(`artículo publicado: ${file}`);
  }
  console.log(`Sin despliegue: ${files.length} archivo(s), solo borradores, docs o scripts.`);
  process.exit(0);
} catch (e) {
  build(`no se pudo comprobar (${e.message.split("\n")[0]})`);
}
