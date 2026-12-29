const id = "kob-clear-ring";
let active = null;
let failed = false;
let generation = 0;
const applied = new WeakMap();

Hooks.once("init", () => {
  game.settings.register(id, "transparent", {
    name: "Fond transparent après chargement",
    hint: "Essai local sur les anneaux dynamiques. Choisir Acier / Steel dans les réglages du cœur. Recharger après modification.",
    scope: "client", config: true, type: Boolean, default: true, requiresReload: true
  });
});

function apply(token) {
  if (!active || failed) return;
  try {
    if (!active.ready || token.destroyed || !token.document?.ring?.enabled) return;
    const ring = token.ring;
    const uv = ring?.bkgUVs;
    if (!uv || !(uv instanceof Float32Array) || uv.length !== 8) return;
    // Use a point just inside the transparent corner of this background tile.
    // Keep the original texture buffer untouched, even if shared by other tokens.
    let replacement = applied.get(ring);
    if (uv === replacement) return;
    const x = uv[0] + (uv[4]-uv[0])*0.03;
    const y = uv[1] + (uv[5]-uv[1])*0.03;
    if (!Number.isFinite(x+y)) return;
    replacement = new Float32Array([x,y,x,y,x,y,x,y]);
    ring.bkgUVs = replacement;
    applied.set(ring, replacement);
    return true;
  } catch (error) {
    failed = true;
    console.warn("KoB Clear Ring | Test suspendu", error);
  }
}
function stop() { active = null; generation++; }
Hooks.on("canvasInit", stop);
Hooks.on("canvasTearDown", stop);
Hooks.on("canvasReady", view => {
  stop();
  const ticket = generation;
  requestAnimationFrame(() => {
    if (ticket !== generation || failed || !view.ready || !game.settings.get(id,"transparent")) return;
    active = view;
    let count = 0;
    for (const token of view.tokens?.placeables ?? []) if (apply(token)) count++;
    console.info("KoB Clear Ring 0.2.0 | Scène prête, anneaux traités", count);
  });
});
Hooks.on("refreshToken", token => { apply(token); });
