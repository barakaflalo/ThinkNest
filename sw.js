/* ── AppNest · Cloudflare Pages fix (Oct 2026) ──
   Cloudflare redirects *.html to clean URLs (/index.html -> /). Chrome refuses a
   "redirected" response that a Service Worker hands to a page load (ERR_FAILED).
   This strips the redirect flag from every response the SW fetches or reads from cache. */
(function(){
  var NB={101:1,204:1,205:1,304:1};
  function clean(r){
    if(!r||!r.redirected||NB[r.status])return r;
    return r.blob().then(function(b){return new Response(b,{status:r.status,statusText:r.statusText,headers:r.headers});});
  }
  var _fetch=self.fetch.bind(self);
  self.fetch=function(input,init){
    if(input&&typeof input==='object'&&input.mode==='navigate')input=input.url;
    return _fetch(input,init).then(clean);
  };
  var cm=Cache.prototype.match;
  Cache.prototype.match=function(){return cm.apply(this,arguments).then(clean);};
  var sm=CacheStorage.prototype.match;
  CacheStorage.prototype.match=function(){return sm.apply(this,arguments).then(clean);};
})();

/* ThinkNest service worker — network-first for pages (never a bare error), cache-first for files */
const VERSION = 'thinknest-v29';
const CORE = ['./', 'manifest.json', 'icon-192.png', 'icon-512.png', 'privacy_policy.html'];
const ART = ["art/ants-ant.webp","art/ants-button.webp","art/ants-floor.webp","art/ants-gate.webp","art/ants-goal.webp","art/ants-ice.webp","art/ants-pit.webp","art/ants-stone.webp","art/ants-wall.webp","art/arty-shell.webp","art/arty-t1.webp","art/arty-t2.webp","art/bg-ants.webp","art/bg-arty.webp","art/bg-bridge.webp","art/bg-cata.webp","art/bg-chain.webp","art/bg-eggs.webp","art/bg-hide.webp","art/bg-jump.webp","art/bg-match.webp","art/bg-merge.webp","art/bg-ray.webp","art/bg-rope.webp","art/bg-sand.webp","art/bg-screws.webp","art/bg-td.webp","art/bg-tetris.webp","art/bg-tower.webp","art/bg-war.webp","art/bridge-a1.webp","art/bridge-a2.webp","art/bridge-a3.webp","art/bridge-a4.webp","art/bridge-a5.webp","art/bridge-a6.webp","art/bridge-a7.webp","art/bridge-a8.webp","art/cata-acorn.webp","art/cata-blk-glass.webp","art/cata-blk-stone.webp","art/cata-blk-wood.webp","art/cata-bug.webp","art/cata-bug2.webp","art/cata-seed.webp","art/cata-sling.webp","art/cata-stone.webp","art/chain-0.webp","art/chain-1.webp","art/chain-2.webp","art/chain-3.webp","art/chain-4.webp","art/chain-bird.webp","art/chain-hole.webp","art/chain-lane.webp","art/eggs-1.webp","art/eggs-2.webp","art/eggs-board.webp","art/eggs-bomb.webp","art/eggs-stone.webp","art/hide-egg.webp","art/hide-leaf.webp","art/hide-owl.webp","art/hide-soil.webp","art/jump-acorn.webp","art/jump-branch.webp","art/jump-hero.webp","art/jump-hero2.webp","art/jump-lane.webp","art/jump-leaf.webp","art/jump-nest.webp","art/jump-spring.webp","art/match-0.webp","art/match-1.webp","art/match-2.webp","art/match-3.webp","art/match-4.webp","art/match-5.webp","art/match-dirt.webp","art/match-sp1.webp","art/match-sp2.webp","art/match-sp3.webp","art/match-sp4.webp","art/merge-1.webp","art/merge-10.webp","art/merge-11.webp","art/merge-2.webp","art/merge-3.webp","art/merge-4.webp","art/merge-5.webp","art/merge-6.webp","art/merge-7.webp","art/merge-8.webp","art/merge-9.webp","art2/ray-f1.webp","art2/ray-f2.webp","art2/ray-f3.webp","art2/ray-f4.webp","art2/ray-f5.webp","art2/ray-f6.webp","art2/ray-f7.webp","art2/ray-half.webp","art2/ray-mirror.webp","art2/ray-owl.webp","art2/ray-owl2.webp","art2/ray-prism.webp","art2/ray-rock.webp","art2/ray-sun.webp","art2/rope-basket.webp","art2/rope-berry.webp","art2/rope-bubble.webp","art2/rope-chick1.webp","art2/rope-chick2.webp","art2/rope-fan.webp","art2/rope-mush.webp","art2/rope-peg.webp","art2/rope-ring.webp","art2/rope-scene.webp","art2/rope-spike.webp","art2/rope-star.webp","art2/sand-gem0.webp","art2/sand-gem1.webp","art2/sand-gem2.webp","art2/sand-mound.webp","art2/sand-open.webp","art2/screws-plank-1.webp","art2/screws-plank-2.webp","art2/screws-plank-3.webp","art2/td-ant.webp","art2/td-bug.webp","art2/td-cannon.webp","art2/td-frost.webp","art2/td-king.webp","art2/td-nest.webp","art2/td-peck.webp","art2/td-shell.webp","art2/td-snail.webp","art2/tetris-b1.webp","art2/tetris-b2.webp","art2/tetris-b3.webp","art2/tetris-b4.webp","art2/tetris-b5.webp","art2/tetris-b6.webp","art2/tetris-b7.webp","art2/tetris-b8.webp","art2/tile-ants.webp","art2/tile-arty.webp","art2/tile-bridge.webp","art2/tile-cata.webp","art2/tile-chain.webp","art2/tile-eggs.webp","art2/tile-hide.webp","art2/tile-jump.webp","art2/tile-match.webp","art2/tile-merge.webp","art2/tile-next1.webp","art2/tile-next2.webp","art2/tile-ray.webp","art2/tile-rope.webp","art2/tile-sand.webp","art2/tile-screws.webp","art2/tile-td.webp","art2/tile-tetris.webp","art2/tile-tower.webp","art2/tile-war.webp","art2/tower-b2.webp","art2/tower-b3.webp","art2/tower-b4.webp","art2/tower-b5.webp","art2/tower-b6.webp","art2/tower-b7.webp","art2/tower-b8.webp","art2/tower-bird1.webp","art2/tower-bird2.webp","art2/tower-heavy.webp","art2/tower-nest.webp","art2/war-a1.webp","art2/war-a2.webp","art2/war-a3.webp","art2/war-a4.webp","art2/war-b.webp","art2/war-g.webp","art2/war-ground.webp","art2/war-n1.webp","art2/war-n2.webp","art2/war-n3.webp","art2/war-t.webp"];
const ROOT = new URL('./', self.registration.scope).pathname;
self.addEventListener('install', e => { e.waitUntil(caches.open(VERSION).then(c => Promise.allSettled(CORE.concat(ART).map(u => c.add(u)))).then(() => self.skipWaiting())); });
self.addEventListener('activate', e => { e.waitUntil(caches.keys().then(ks => Promise.all(ks.filter(k => k !== VERSION).map(k => caches.delete(k)))).then(() => self.clients.claim())); });
function offlinePage() {
  const html = '<!doctype html><html lang="he" dir="rtl"><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><title>ThinkNest</title><body style="margin:0;min-height:100vh;display:grid;place-items:center;background:#0b0b0d;color:#f4efe3;font:18px system-ui,sans-serif;text-align:center"><div><div style="font-size:64px">🪺</div><h1 style="color:#e8b84a;font-size:26px">אין חיבור לאינטרנט</h1><p>ThinkNest ייפתח ברגע שהחיבור יחזור.<br><span style="opacity:.7">No internet connection right now.</span></p><button onclick="location.reload()" style="font:inherit;padding:12px 26px;border-radius:12px;border:0;background:#e8b84a;color:#1a1405;font-weight:700">נסה שוב · Retry</button></div></body></html>';
  return Promise.resolve(new Response(html, { status: 200, headers: { 'Content-Type': 'text/html; charset=utf-8' } }));
}
function timeout(ms) { return new Promise((_, rej) => setTimeout(() => rej(new Error('timeout')), ms)); }
self.addEventListener('fetch', e => {
  const req = e.request; if (req.method !== 'GET') return;
  const url = new URL(req.url);
  if (req.mode === 'navigate') {
    const isRoot = url.origin === location.origin && (url.pathname === ROOT || url.pathname === ROOT + 'index.html');
    e.respondWith(Promise.race([fetch(req), timeout(4000)]).then(res => { if (res && res.ok && isRoot) { const copy = res.clone(); caches.open(VERSION).then(c => c.put('./', copy)).catch(() => {}); } return res; })
      .catch(() => caches.open(VERSION).then(c => isRoot ? c.match('./') : c.match(req, { ignoreSearch: true })).then(hit => hit || offlinePage())));
    return;
  }
  if (url.origin === location.origin) {
    e.respondWith(caches.open(VERSION).then(c => c.match(req, { ignoreSearch: true }).then(hit => hit || fetch(req).then(res => { if (res && res.ok) c.put(req, res.clone()).catch(() => {}); return res; }))).catch(() => fetch(req)));
    return;
  }
  // PeerJS (CDN): keep a copy so the online room can start next time
  if (/cdn\.jsdelivr\.net|unpkg\.com|cdnjs\.cloudflare\.com/.test(url.hostname)) {
    e.respondWith(fetch(req).then(res => { if (res && (res.ok || res.type === 'opaque')) { const copy = res.clone(); caches.open(VERSION).then(c => c.put(req, copy)).catch(() => {}); } return res; }).catch(() => caches.match(req).then(hit => hit || Promise.reject(new Error('offline')))));
  }
});
