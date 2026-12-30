// Dino Run: an endless runner. Used by the Play section and by 404.html.
// Runner(canvas, { calm, onScore, onState }) plays itself until start() is called.
function Runner(cv, { calm = false, onScore = () => {}, onState = () => {} } = {}) {
  const W = cv.width, H = cv.height, FLOOR = H - Math.round(H * .17), PX = 3, X = Math.round(W * .1);
  const JUMP = 800, FALL = 2500, ratio = Math.min(2, devicePixelRatio || 1), g = cv.getContext('2d');
  cv.width = W * ratio; cv.height = H * ratio; g.scale(ratio, ratio);

  const BODY = ['.........######.', '........########', '........##.#####', '........########', '........####....', '........#######.', '#......#####....', '#.....######....', '##...#########..', '###.########.#..', '############....', '.###########....', '..#########.....', '...#######......'];
  const LEGS = [['....##..##......', '....###.........'], ['....##..##......', '........###.....'], ['....##..##......', '....###.###.....']];
  const LOW = ['.............######.', '#...........########', '##.#########.##.####', '####################', '################....', '.###############.##.', '..##########.#......'];
  const LOWLEGS = [['...##....##.........', '...###..............'], ['...##....##.........', '.........###........']];
  const BIRD = [['....#.........', '....##........', '..#.###.......', '.##.####......', '#############.', '...########...', '....######....'], ['..............', '..............', '..#...........', '.##...........', '#############.', '...########...', '....######....', '....###.......', '....##........']];
  const CACTI = [
    ['...##...', '...##.#.', '#..##.#.', '#..##.#.', '#..####.', '####....', '...##...', '...##...', '...##...', '...##...'],
    ['....##....', '....##..#.', '.#..##.##.', '##..##.##.', '##..##.##.', '##..#####.', '######....', '.#####....', '....##....', '....##....', '....##....', '....##....', '....##....', '....##....'],
    ['..##.......##...', '..##.#...#.##...', '#.##.#...#.##.#.', '#.####...####.#.', '####.......####.', '..##.......##...', '..##.......##...', '..##.......##...', '..##.......##...', '..##.......##...'],
  ];
  const art = (rows, x, y, c) => { g.fillStyle = c; rows.forEach((r, j) => { for (let i = 0; i < r.length; i++) if (r[i] === '#') { let n = 1; while (r[i + n] === '#') n++; g.fillRect(x + i * PX, y + j * PX, n * PX + .4, PX + .4); i += n; } }); };
  const stars = Array.from({ length: 46 }, (_, i) => [Math.random() * W, Math.random() * FLOOR * .7, i % 5 ? 1.5 : 2.5]);

  let state = 'demo', seen = false, raf = 0, last = 0, left = 0, y, v, duck, held, things, gap, dist, speed, t, shown, overAt = 0;
  let best = 0; try { best = +localStorage.runBest || 0; } catch {}
  const set = s => { state = s; cv.classList.toggle('live', s === 'play'); onState(s); };
  const score = () => Math.floor(dist / 34);
  function reset() { y = v = dist = t = 0; duck = held = false; things = []; gap = W * .9; speed = 330; shown = 0; onScore(0, best); }
  function add() {
    const bird = score() > 200 && Math.random() < .3;
    if (bird) { const high = Math.random() < .5; things.push({ bird, high, x: W + 20, w: 14 * PX, h: 8 * PX, y: high ? 38 : 8 }); }
    else { const a = CACTI[Math.random() * (score() > 60 ? 3 : 2) | 0]; things.push({ a, x: W + 20, w: a[0].length * PX, h: a.length * PX, y: 0 }); }
    gap = speed * (1.05 + Math.random() * .95);      // always leaves room to land and jump again
  }
  const jump = () => { if (y === 0) { v = JUMP; y = .01; held = true; duck = false; } };
  function pilot() {
    const n = things.find(o => o.x + o.w > X - 6);
    if (!n) { duck = false; return; }
    const eta = (n.x + n.w / 2 - X - 24) / speed;
    if (n.high) duck = eta < .3; else { duck = false; if (eta < JUMP / FALL) { jump(); } }
  }
  function tick(d) {
    t += d; speed = Math.min(780, 330 + dist / 95); dist += speed * d;
    if (state === 'demo') pilot();
    if (y > 0) {
      v -= FALL * d * (duck ? 2.4 : !held && v > 260 ? 2 : 1);   // a short press gives a short jump
      y = Math.max(0, y + v * d); if (!y) v = 0;
    }
    if ((gap -= speed * d) < 0) add();
    for (const o of things) o.x -= (speed + (o.bird ? 40 : 0)) * d;
    things = things.filter(o => o.x + o.w > -10);
    const low = duck && !y, r = low ? [X + 6, 48, 0, 24] : [X + 12, 26, y, 44];
    if (things.some(o => o.x + 5 < r[0] + r[1] && o.x + o.w - 5 > r[0] && o.y + 3 < r[2] + r[3] && o.y + o.h - 4 > r[2])) {
      if (state === 'demo') return reset();
      if (score() > best) { best = score(); try { localStorage.runBest = best; } catch {} }
      onScore(score(), best); overAt = performance.now(); set('over'); return;
    }
    if (score() !== shown) onScore(shown = score(), best);
  }
  const hill = (k, base, amp, c) => { g.fillStyle = c; g.beginPath(); g.moveTo(0, FLOOR); for (let x = 0; x <= W; x += 8) { const u = (x + dist * k) / 90; g.lineTo(x, FLOOR - base - amp * (Math.sin(u) + .6 * Math.sin(u * 1.7 + 2) + .3 * Math.sin(u * 3.1))); } g.lineTo(W, FLOOR); g.fill(); };
  function draw() {
    const dawn = (1 - Math.cos(Math.min(1, Math.max(0, (score() % 1000 - 420) / 80)) * Math.PI)) / 2 * (1 - Math.min(1, Math.max(0, (score() % 1000 - 920) / 80)));
    const sky = g.createLinearGradient(0, 0, 0, FLOOR); sky.addColorStop(0, '#0a1222'); sky.addColorStop(1, '#17315c'); g.fillStyle = sky; g.fillRect(0, 0, W, H);
    if (dawn) { const s = g.createLinearGradient(0, 0, 0, FLOOR); s.addColorStop(0, '#1b3f7d'); s.addColorStop(1, '#e58f63'); g.globalAlpha = dawn; g.fillStyle = s; g.fillRect(0, 0, W, H); }
    g.globalAlpha = 1 - dawn * .8; g.fillStyle = '#dbe6ff'; for (const [x, b, s] of stars) g.fillRect(((x - dist * .012) % W + W) % W, b, s, s);
    g.globalAlpha = 1; g.fillStyle = dawn > .5 ? '#ffd9a0' : '#e8f0ff'; g.beginPath(); g.arc(W * .8, H * .22, 24, 0, 7); g.fill();
    hill(.08, 50, 20, '#152a50'); hill(.2, 20, 12, '#10203f');
    g.fillStyle = '#0a1120'; g.fillRect(0, FLOOR, W, H - FLOOR); g.fillStyle = '#7cc4ff'; g.fillRect(0, FLOOR, W, 2);
    g.fillStyle = '#2b4675'; for (let i = 0; i < 26; i++) { const x = ((i * 83.7 - dist) % (W + 40) + W + 40) % (W + 40) - 20; g.fillRect(x, FLOOR + 14 + (i * 29) % (H - FLOOR - 24), 6 + i % 4 * 5, 2); }
    for (const o of things) o.bird ? art(BIRD[t * 6 & 1], o.x, FLOOR - o.y - o.h, '#ffb454') : art(o.a, o.x, FLOOR - o.h + 1, '#4f9dff');
    const f = t * 12 & 1, low = duck && !y;
    if (low) art([...LOW, ...LOWLEGS[f]], X, FLOOR - 9 * PX + 1, '#5fe6cf');
    else art([...BODY, ...(y || state === 'over' ? LEGS[2] : LEGS[f])], X, FLOOR - 16 * PX + 1 - y, '#5fe6cf');
    if (state === 'over') {
      g.fillStyle = '#070c18b8'; g.fillRect(0, 0, W, H); g.fillStyle = '#fff'; g.textAlign = 'center';
      g.font = '700 44px Geist, sans-serif'; g.fillText(`You scored ${score()}`, W / 2, H / 2 - 6); g.font = '500 20px Geist, sans-serif'; g.fillText('Press space or tap to run again', W / 2, H / 2 + 32);
    }
  }
  function loop(now) {
    raf = 0; left += Math.min(.1, (now - last) / 1000); last = now;
    while (left >= 1 / 120) { left -= 1 / 120; if (state !== 'over') tick(1 / 120); }
    draw(); wake();
  }
  const wake = () => { if (!raf && seen && state !== 'over' && (state === 'play' || !calm)) { raf = requestAnimationFrame(loop); } };
  const look = () => { const r = cv.getBoundingClientRect(), now = r.top < innerHeight && r.bottom > 0; if (now !== seen) { seen = now; last = performance.now(); wake(); } };
  const start = () => { reset(); left = 0; last = performance.now(); set('play'); cv.focus({ preventScroll: true }); cv.scrollIntoView({ block: 'nearest' }); look(); draw(); wake(); };
  const again = () => state === 'over' && performance.now() - overAt > 450;

  const UP = ['Space', 'ArrowUp', 'KeyW'], DOWN = ['ArrowDown', 'KeyS'];
  addEventListener('keydown', e => {
    if (!seen || e.ctrlKey || e.metaKey || e.altKey || document.querySelector('dialog[open]') || e.target.closest?.('a,button,textarea,input')) return;
    const up = UP.includes(e.code), down = DOWN.includes(e.code);
    if (!up && !down) return;
    if (state === 'play') { e.preventDefault(); if (up) { if (!e.repeat) jump(); } else duck = true; }
    else if (e.target === cv && up) { e.preventDefault(); if (!e.repeat && (state === 'demo' || again())) start(); }
  });
  addEventListener('keyup', e => { if (state !== 'play') return; if (UP.includes(e.code)) held = false; if (DOWN.includes(e.code)) duck = false; });
  let from = null;
  cv.addEventListener('pointerdown', e => { if (state === 'play') { from = e.clientY; jump(); } });
  cv.addEventListener('pointermove', e => { if (from !== null && state === 'play' && e.clientY - from > 24) duck = true; });
  for (const n of ['pointerup', 'pointercancel']) addEventListener(n, () => { if (from !== null) { from = null; held = duck = false; } });
  cv.addEventListener('click', () => { if (state === 'demo' || again()) start(); });
  addEventListener('blur', () => { if (state === 'play') held = duck = false; });
  addEventListener('scroll', look, { passive: true }); addEventListener('resize', look);
  reset(); draw(); look();
  return { start, look, demo() { reset(); set('demo'); draw(); look(); wake(); }, get state() { return state; }, get best() { return best; }, tick, draw, get score() { return score(); } };
}
