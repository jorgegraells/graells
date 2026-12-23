// Decide qué páginas mira el bot de Google (scripts/index-bot.mjs) y en qué
// orden. No toca ni Chrome ni disco, para poder probarlo aparte.
//
// De cada página se guarda: indexedAt (última vez que el bot la vio en Google),
// requestedAt, changedAt (cambio aún sin pedir) y errorAt.

const DAY = 86_400_000;
const RECHECK_INDEXED = 7 * DAY;
const RECHECK_REQUESTED = 3 * DAY;
const RETRY_AFTER_ERROR = DAY / 4;

const isRecent = (iso, ms, now) => Boolean(iso) && now - Date.parse(iso) < ms;

export function skipReason(page = {}, now = Date.now()) {
  if (isRecent(page.errorAt, RETRY_AFTER_ERROR, now)) return "falló hace poco";
  if (page.indexedAt && page.changedAt) return null;
  if (isRecent(page.indexedAt, RECHECK_INDEXED, now)) return "indexada";
  // Si no está en Google no se vuelve a pedir aunque cambie: cuando entre leerá lo último
  if (isRecent(page.requestedAt, RECHECK_REQUESTED, now)) return "ya solicitada";
  return null;
}

// Una de las nuevas, una de las que más llevan esperando, y así: solo con las
// nuevas se va el cupo del día y las antiguas no llegarían nunca
function alternateEnds(urls) {
  const rest = [...urls];
  const out = [];
  while (rest.length) out.push(out.length % 2 ? rest.pop() : rest.shift());
  return out;
}

/**
 * Primero lo que Google no tiene, luego lo indexado que ha cambiado y al final
 * lo que toca volver a comprobar. `urls` llega con los artículos más nuevos delante.
 */
export function buildQueue(urls, state, now = Date.now()) {
  const pending = urls.filter((url) => !skipReason(state[url], now));
  const missing = pending.filter((url) => !state[url]?.indexedAt);
  const indexed = pending.filter((url) => state[url]?.indexedAt);
  return [
    ...alternateEnds(missing),
    ...indexed.filter((url) => state[url].changedAt),
    ...indexed.filter((url) => !state[url].changedAt),
  ];
}
